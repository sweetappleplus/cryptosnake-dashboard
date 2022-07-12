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

export type GetErrorActionType<T> = ActionWithPayloadType<T, ErrorPayloadType>

export type GetLoadingActionType<T> = ActionWithPayloadType<
    T,
    LoadingPayloadType
>

export type GetDataActionType<T, D> = ActionWithPayloadType<T, D>
