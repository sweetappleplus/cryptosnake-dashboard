import {
    ErrorPayloadType,
    GetDataActionType,
    GetErrorActionType,
    GetLoadingActionType,
    LoadingPayloadType,
} from 'types/store/actionsType'

export type BaseNameType = 'ACTION_NAME' | 'LOGIN'

export type DataType = string | {} | []

export type ActionDefaultTypes = {
    setData?: `${BaseNameType}/SET_DATA`
    loading?: `${BaseNameType}/SET_LOADING`
    error?: `${BaseNameType}/SET_ERROR`
}

export type ActionDefaultCreatorsTypes = {
    setLoading: (
        loading: LoadingPayloadType
    ) => GetLoadingActionType<`${BaseNameType}/SET_LOADING`>

    setError: (
        error: ErrorPayloadType
    ) => GetErrorActionType<`${BaseNameType}/SET_ERROR`>

    setData: (
        data: DataType
    ) => GetDataActionType<`${BaseNameType}/SET_DATA`, DataType>
}

type ReduxApiType = ({ baseName }: { baseName: BaseNameType }) => {
    actionCreators: ActionDefaultCreatorsTypes
    actionTypes: ActionDefaultTypes
}

export const createDefaultReduxApi: ReduxApiType = ({
    baseName = 'ACTION_NAME',
}) => {
    const actionTypes: ActionDefaultTypes = {
        loading: `${baseName}/SET_LOADING`,
        error: `${baseName}/SET_ERROR`,
        setData: `${baseName}/SET_DATA`,
    }

    const actionCreators: ActionDefaultCreatorsTypes = {
        setLoading: (loading: LoadingPayloadType) => {
            return { type: `${baseName}/SET_LOADING`, loading }
        },

        setError: (error: ErrorPayloadType) => {
            return { type: `${baseName}/SET_ERROR`, error }
        },
        setData: (data: DataType) => {
            return { type: `${baseName}/SET_DATA`, data }
        },
    }

    return {
        actionTypes,
        actionCreators,
    }
}
