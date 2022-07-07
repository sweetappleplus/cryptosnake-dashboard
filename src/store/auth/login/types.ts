export type LoginDataType = {}

export type LoginAsyncType = {
    walletAddress: string
    value: string
    signature: string
}

export type LoginResponseType = {
    payload: object
}

export enum AuthActionTypes {
    LOGIN_ASYNC = 'LOGIN_ASYNC',

    LOGIN_LOADING = 'LOGIN_LOADING',
    LOGIN_ERROR = 'LOGIN_ERROR',
    LOGIN_DATA = 'LOGIN_DATA',
}
