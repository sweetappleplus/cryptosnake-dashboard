import {
    AuthActionTypes,
    LoginAsyncType,
    LoginDataType,
} from 'store/auth/login/types'
import {
    ActionWithPayloadType,
    DataPayloadType,
    ErrorPayloadType,
    GetDataActionType,
    GetErrorActionType,
    GetLoadingActionType,
    LoadingPayloadType,
} from 'types/store/actionsType'

type GetLoginAsyncActionType = ActionWithPayloadType<
    AuthActionTypes.LOGIN_ASYNC,
    LoginAsyncType
>

export const requestLoginLoading = (
    loading: LoadingPayloadType
): GetLoadingActionType => {
    return { type: AuthActionTypes.LOGIN_LOADING, loading }
}

export const requestLoginError = (
    error: ErrorPayloadType
): GetErrorActionType => {
    return { type: AuthActionTypes.LOGIN_ERROR, error }
}

export const requestLoginData = (
    payload: DataPayloadType<LoginDataType>
): GetDataActionType<LoginDataType> => {
    return { type: AuthActionTypes.LOGIN_DATA, payload }
}

export const loginAsync = (
    payload: LoginAsyncType
): GetLoginAsyncActionType => {
    return { type: AuthActionTypes.LOGIN_ASYNC, payload }
}
