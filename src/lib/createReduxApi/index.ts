//todo create and transfer T

export type BaseNameType = 'ACTION_NAME' | 'LOGIN' | 'AUTH'

export type DataType = string | {} | []
export type SelectedType = string | {}

export type ActionType = {
    setData?: string
    setSelected?: string
    setOpenPopup?: string
    loading?: string
    error?: string
}

type ActionCreatorsType = {
    setLoading: (loading: boolean) => { type: string; loading: boolean }
    setData: (data: DataType) => {
        data: DataType
        type: string
    }
    setSelected: (selected: SelectedType) => {
        type: string
        selected: SelectedType
    }
    setError: (error: string) => { type: string; error: string }
    setOpenPopup: (isOpenPopup: boolean) => {
        isOpenPopup: boolean
        type: string
    }
}

export const createDefaultReduxApi: ({
    baseName,
}: {
    baseName: BaseNameType
}) => {
    actionCreators: ActionCreatorsType
    actionTypes: ActionType
} = ({ baseName = 'ACTION_NAME' }) => {
    const actionTypes = {
        loading: `${baseName}/SET_LOADING`,
        error: `${baseName}/SET_ERROR`,
        setData: `${baseName}/SET_DATA`,
        setOpenPopup: `${baseName}/SET_OPEN_POPUP`,
        setSelected: `${baseName}/SET_SELECTED`,
    }

    const actionCreators = {
        setLoading: (loading: boolean) => ({
            type: actionTypes.loading,
            loading,
        }),
        setError: (error: string) => ({
            type: actionTypes.error,
            error,
        }),
        setData: (data: DataType) => ({
            type: actionTypes.setData,
            data,
        }),
        setOpenPopup: (isOpenPopup: boolean) => ({
            type: actionTypes.setOpenPopup,
            isOpenPopup,
        }),
        setSelected: (selected: SelectedType) => ({
            type: actionTypes.setSelected,
            selected,
        }),
    }

    return {
        actionTypes,
        actionCreators,
    }
}
