import {
    AuthActionTypes,
    LoginAsyncType,
    LoginDataType,
    LogoutAsyncType,
} from 'store/auth/login/types'
import {
    ActionWithoutPayloadType,
    ActionWithPayloadType,
    DataPayloadType,
    ErrorPayloadType,
    GetDataActionType,
    GetErrorActionType,
    GetLoadingActionType,
    LoadingPayloadType,
} from 'types/store/actionsType'
import { PostRegistrationAccountType } from 'types/cruds/account'

type GetLoginAsyncActionType = ActionWithPayloadType<
    AuthActionTypes.LOGIN_ASYNC,
    LoginAsyncType
>

type GetRegistrationAsyncActionType = ActionWithPayloadType<
    AuthActionTypes.LOGIN_REGISTRATION_ASYNC,
    PostRegistrationAccountType
>

type GetAccountAsyncActionType =
    ActionWithoutPayloadType<AuthActionTypes.ACCOUNT_ASYNC>

type LogoutAsyncActionType = ActionWithPayloadType<
    AuthActionTypes.LOGOUT_ASYNC,
    LogoutAsyncType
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

export const registrationAsync = (
    payload: PostRegistrationAccountType
): GetRegistrationAsyncActionType => {
    return { type: AuthActionTypes.LOGIN_REGISTRATION_ASYNC, payload }
}

export const accountAsync = (): GetAccountAsyncActionType => {
    return { type: AuthActionTypes.ACCOUNT_ASYNC }
}

export const logoutAsync = (
    payload: LogoutAsyncType
): LogoutAsyncActionType => {
    return { type: AuthActionTypes.LOGOUT_ASYNC, payload }
}
