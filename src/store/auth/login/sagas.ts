import { put } from 'redux-saga/effects'
import { AnyAction } from 'redux'
import { ErrorsType } from 'types/store/errorsType'
import {
    ERRORS_ACCOUNT_IS_NOT_FOUND,
    ERRORS_ACCOUNT_WITH_WALLETADDRESS,
    ERRORS_ALREADY_EXISTS,
    ERRORS_NONCE_IS_NOT_VALID,
    ERRORS_SIGNATURE_IS_NOT_VALID,
} from '@constants/errors'
import { localStorageService, redirect } from 'utils'
import {
    getAccount,
    postLoginAccount,
    postLogoutAccount,
    postRegistrationAccount,
} from 'cruds/account/account.crud'
import { PostRegistrationAccountType } from 'types/cruds/account'
import { loginReduxApi } from 'store/auth/login/api'

export function* account() {
    yield put(loginReduxApi.actionCreators.setError(''))
    yield put(loginReduxApi.actionCreators.setLoading(false))

    try {
        yield put(loginReduxApi.actionCreators.setLoading(true))

        const { data } = yield getAccount()

        console.log(data)
        yield put(loginReduxApi.actionCreators.setData(data))
    } catch (error) {
        const errorMessage = (error as ErrorsType).response?.data?.message
        yield put(loginReduxApi.actionCreators.setError(errorMessage))
    } finally {
        yield put(loginReduxApi.actionCreators.setLoading(false))
    }
}

export function* login({ payload }: AnyAction) {
    yield put(loginReduxApi.actionCreators.setError(''))
    yield put(loginReduxApi.actionCreators.setLoading(false))
    try {
        yield put(loginReduxApi.actionCreators.setLoading(true))

        const { data } = yield postLoginAccount(payload)
        yield put(loginReduxApi.actionCreators.setData(data))

        localStorageService.setAuthTokens({
            accessToken: data?.accessToken,
            refreshToken: data?.refreshToken,
        })

        redirect('/home')
    } catch (error) {
        const errorMessage = (error as ErrorsType).response?.data?.message
        yield put(loginReduxApi?.actionCreators?.setError(errorMessage))

        switch (errorMessage) {
            case ERRORS_NONCE_IS_NOT_VALID:
            case ERRORS_SIGNATURE_IS_NOT_VALID:
                redirect('/connect')
                break

            case ERRORS_ACCOUNT_IS_NOT_FOUND:
                redirect('/registration')
                break

            default:
                return
        }
    } finally {
        yield put(loginReduxApi.actionCreators.setLoading(false))
    }
}

export function* logout({ payload }: AnyAction) {
    const { redirectPath = null } = payload

    const authToken = localStorageService.getAccessToken()
    if (!authToken) return

    yield postLogoutAccount()
    localStorageService.deleteAuthTokens()

    if (redirectPath) {
        redirect(redirectPath)
    }
}

function* postRegistration(payload: PostRegistrationAccountType) {
    yield postRegistrationAccount(payload)
}

export function* registration({ payload }: AnyAction) {
    try {
        yield postRegistration(payload)

        redirect('/connect')
    } catch (error) {
        const errorMessage = (error as ErrorsType).response?.data?.message
        yield put(loginReduxApi.actionCreators.setError(errorMessage))

        const isAccountExist =
            errorMessage.includes(ERRORS_ACCOUNT_WITH_WALLETADDRESS) &&
            errorMessage.includes(ERRORS_ALREADY_EXISTS)
        isAccountExist && redirect('/connect')
    }
}
