import { put } from 'redux-saga/effects'
import { LoginResponseType } from 'store/auth/login/types'
import {
    requestLoginData,
    requestLoginError,
    requestLoginLoading,
} from 'store/auth/login/actions'
import { AnyAction } from 'redux'
import { DataPayloadType } from 'types/store/actionsType'
import { ErrorsType } from 'types/store/errorsType'
import { ERRORS_ACCOUNT_IS_NOT_FOUND } from '@constants/errors'
import { redirect } from 'utils'
import { postLoginAccount } from 'cruds/account/account.crud'

export function* login({ payload }: AnyAction) {
    yield put(requestLoginError(''))
    yield put(requestLoginLoading(false))
    try {
        yield put(requestLoginLoading(true))
        const response: DataPayloadType<LoginResponseType> =
            yield postLoginAccount(payload)
        yield put(requestLoginData(response?.data))
    } catch (error) {
        const errorMessage = (error as ErrorsType).response?.data?.message
        yield put(requestLoginError(errorMessage))

        switch (errorMessage) {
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
