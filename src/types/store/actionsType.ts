import { AuthActionTypes, LoginDataType } from 'store/auth/login/types'

export type ActionWithoutPayloadType<T> = {
    type: T
}

export type ActionWithPayloadType<T, P> = {
    type: T
    payload?: P
    error?: P
    loading?: P
}

export type ErrorPayloadType = string

export type LoadingPayloadType = boolean

export type DataPayloadType<T> = {
    data: T
}

export type GetErrorActionType = ActionWithPayloadType<
    AuthActionTypes.LOGIN_ERROR,
    ErrorPayloadType
>

export type GetLoadingActionType = ActionWithPayloadType<
    AuthActionTypes.LOGIN_LOADING,
    LoadingPayloadType
>

export type GetDataActionType<T> = ActionWithPayloadType<
    AuthActionTypes.LOGIN_DATA,
    DataPayloadType<T>
>
