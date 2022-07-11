import { put } from 'redux-saga/effects'
import { NonceResponseType } from 'store/auth/login/types'
import {
    loginAsync,
    requestLoginData,
    requestLoginError,
    requestLoginLoading,
} from 'store/auth/login/actions'
import { AnyAction } from 'redux'
import { ErrorsType } from 'types/store/errorsType'
import {
    ERRORS_ACCOUNT_IS_NOT_FOUND,
    ERRORS_ACCOUNT_WITH_WALLETADDRESS,
    ERRORS_ALREADY_EXISTS,
    ERRORS_NONCE_IS_NOT_VALID,
    ERRORS_SIGNATURE_IS_NOT_VALID,
} from '@constants/errors'
import { isEmpty, localStorageService, redirect } from 'utils'
import {
    getAccount,
    postLoginAccount,
    postLogoutAccount,
    postNonceAccount,
    postRegistrationAccount,
} from 'cruds/account/account.crud'
import { PostRegistrationAccountType } from 'types/cruds/account'

export function* account() {
    yield put(requestLoginError(''))
    yield put(requestLoginLoading(false))
    try {
        yield put(requestLoginLoading(true))
        const { data } = yield getAccount()
        yield put(requestLoginData(data))
    } catch (error) {
        const errorMessage = (error as ErrorsType).response?.data?.message
        yield put(requestLoginError(errorMessage))
    } finally {
        yield put(requestLoginLoading(false))
    }
}

export function* login({ payload }: AnyAction) {
    yield put(requestLoginError(''))
    yield put(requestLoginLoading(false))
    try {
        yield put(requestLoginLoading(true))
        const { data } = yield postLoginAccount(payload)
        yield put(requestLoginData(data))

        localStorageService.setAuthTokens({
            accessToken: data?.accessToken,
            refreshToken: data?.refreshToken,
        })

        // redirect('/home')
    } catch (error) {
        const errorMessage = (error as ErrorsType).response?.data?.message
        yield put(requestLoginError(errorMessage))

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
        yield put(requestLoginLoading(false))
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

function* postNonce({ payload }: AnyAction) {
    yield postNonceAccount(payload.walletAddress)
}

function* postRegistration(payload: PostRegistrationAccountType) {
    yield postRegistrationAccount(payload)
}

export function* registration({ payload }: AnyAction) {
    try {
        const signature = localStorageService.signature.get()

        !signature && redirect('/connect')

        const registrationData: {} = yield postRegistration(payload)
        console.log('registrationData', registrationData)
        console.log('signature', signature)

        if (!isEmpty(registrationData) && signature) {
            console.log('true')
            const nonceData: NonceResponseType = yield postNonce(
                payload.walletAddress
            )
            const { walletAddress, value } = nonceData?.data

            yield loginAsync({
                value: value,
                walletAddress: walletAddress,
                signature,
            })
        } else redirect('/connect')
    } catch (error) {
        const errorMessage = (error as ErrorsType).response?.data?.message
        yield put(requestLoginError(errorMessage))

        const isAccountExist =
            errorMessage.includes(ERRORS_ACCOUNT_WITH_WALLETADDRESS) &&
            errorMessage.includes(ERRORS_ALREADY_EXISTS)

        isAccountExist && redirect('/connect')
    }
}
