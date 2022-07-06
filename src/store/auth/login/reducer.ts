import { ActionTypes, InitialTypes } from 'types/store/redusersType'
import { loginReduxApi } from 'store/auth/login/api'

type LoginDataType = {
    value: string
    title: string
}

const initialState = {
    loading: false,
    error: null,
    data: {
        value: '',
        title: '',
    },
}

export const reducer = (
    state: InitialTypes<LoginDataType> = initialState,
    action: ActionTypes<LoginDataType>
) => {
    switch (action.type) {
        case loginReduxApi.actionTypes.loading: {
            const { loading } = action
            return {
                ...state,
                loading,
            }
        }
        case loginReduxApi.actionTypes.error: {
            const { error } = action
            return {
                ...state,
                error,
            }
        }
        case loginReduxApi.actionTypes.setData: {
            const { data } = action
            return {
                ...state,
                data,
            }
        }
        default:
            return state
    }
}
