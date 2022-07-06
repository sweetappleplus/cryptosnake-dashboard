import { ActionType } from 'lib/createReduxApi'

export type InitialTypes<T> = {
    loading: boolean
    error: null | string
    data: T
}

export type ActionTypes<T> = {
    type: ActionType
    loading: boolean
    error: null | string
    data: T
}
