// import { logoutAction } from 'store/auth/middleware'
import { AxiosStatic } from 'axios'
import { Store, EmptyObject, AnyAction } from 'redux'
import { localStorageService } from 'utils'

let isRefreshing = false
let failedQueue: {
    resolve: (value: unknown) => void
    reject: (reason?: any) => void
}[] = []

const processQueue = (error: null | string, token = null) => {
    failedQueue.forEach((prom) => {
        if (error) {
            prom.reject(error)
        } else {
            prom.resolve(token)
        }
    })

    failedQueue = []
}

export function setupAxios(
    axios: AxiosStatic,
    store: Store<EmptyObject, AnyAction> & { dispatch: unknown },
    language: string
) {
    axios.interceptors.request.use(
        (config) => {
            const token = localStorageService.getAccessToken()
            console.log('asdf', token)

            if (token) {
                config.headers = {
                    ...config.headers,
                    Authorization: `Bearer ${token}`,
                }
            }
            config.headers = {
                ...config.headers,
                'X-Language': language,
                'Content-Type': 'application/json',
            }

            return config
        },
        (error) => {
            Promise.reject(error)
        }
    )
    axios.interceptors.response.use(
        (response) => {
            return response
        },
        async (error) => {
            const originalRequest = error.config

            //todo to check status number
            if (error.response?.status === 401 && !originalRequest._retry) {
                if (isRefreshing) {
                    return new Promise(function (resolve, reject) {
                        failedQueue.push({ resolve, reject })
                    })
                        .then((token) => {
                            originalRequest.headers.Authorization = `Bearer ${token}`
                            return axios(originalRequest)
                        })
                        .catch((err) => {
                            return Promise.reject(err)
                        })
                }

                originalRequest._retry = true
                isRefreshing = true

                const refreshToken = localStorageService.getRefreshToken()

                return new Promise(function (resolve, reject) {
                    axios
                        .post(
                            `${process.env.REACT_APP_PUBLIC_API_REFERRAL_BASE}/api/1.0/account/refresh-token`,
                            {
                                token: refreshToken,
                            }
                        )
                        .then(({ data }) => {
                            localStorageService.setAuthTokens(data)
                            axios.defaults.headers.common.Authorization = `Bearer ${data.token}`
                            originalRequest.headers.Authorization = `Bearer ${data.token}`
                            processQueue(null, data.accessToken)
                            resolve(axios(originalRequest))
                        })
                        .catch((err) => {
                            processQueue(err, null)
                            reject(err)
                            // store.dispatch(logoutAction({ redirectPath: '/' }))
                        })
                        .finally(() => {
                            isRefreshing = false
                        })
                })
            }
            return Promise.reject(error)
        }
    )
}
