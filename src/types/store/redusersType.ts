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

export type ErrorTypes =
    | {
          message: string
          error: string
          statusCode: string
      }
    | string
