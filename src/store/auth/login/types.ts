export type LoginDataType = {
    account: object
    accessToken?: string
    refreshToken?: string
}

export type LoginAsyncType = {
    walletAddress: string
    value: string
    signature: string
}

export type LogoutAsyncType = {
    redirectPath?: string
}

export type NonceResponseType = {
    data: {
        walletAddress: string
        value: string
    }
}

export enum AuthActionTypes {
    LOGIN_ASYNC = 'LOGIN_ASYNC',
    LOGIN_REGISTRATION_ASYNC = 'LOGIN_REGISTRATION_ASYNC',
    ACCOUNT_ASYNC = 'ACCOUNT_ASYNC',
    LOGOUT_ASYNC = 'LOGOUT_ASYNC',

    LOGIN_LOADING = 'LOGIN_LOADING',
    LOGIN_ERROR = 'LOGIN_ERROR',
    LOGIN_DATA = 'LOGIN_DATA',
}
