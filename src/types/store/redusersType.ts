export type InitialTypes<T> = {
    loading: boolean
    error: null | string
    data: T
}

export type ActionTypes<T, D> = {
    type: T
    loading: boolean
    error: null | string
    data: D
}
