import axios from 'axios'
import { API_ACCOUNT } from 'cruds/account/constants'
import {
    PatchAccountType,
    PostRegistrationAccountType,
} from 'types/cruds/account'
import { LoginAsyncType } from 'store/auth/login/types'

export const getAccount = () => {
    return axios.get(API_ACCOUNT)
}

export const patchAccount = (data: PatchAccountType) => {
    return axios.patch(API_ACCOUNT, data)
}

export const postRegistrationAccount = (data: PostRegistrationAccountType) => {
    return axios.post(`${API_ACCOUNT}/registration`, data)
}

export const postNonceAccount = (walletAddress: string) => {
    return axios.post(`${API_ACCOUNT}/nonce`, { walletAddress })
}

export const postLoginAccount = (data: LoginAsyncType) => {
    return axios.post(`${API_ACCOUNT}/login`, data)
}

export const postLogoutAccount = () => {
    return axios.post(`${API_ACCOUNT}/logout`)
}

export const postRefreshTokenAccount = (token: string) => {
    return axios.post(`${API_ACCOUNT}/refresh-token`, { token })
}
