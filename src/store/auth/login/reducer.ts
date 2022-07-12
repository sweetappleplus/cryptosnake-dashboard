import { ActionTypes, InitialTypes } from 'types/store/redusersType'
import { LoginDataType } from 'store/auth/login/types'
import { loginReduxApi } from 'store/auth/login/api'
import { ActionDefaultTypes } from 'lib/createReduxApi'

const initialState = {
    loading: false,
    error: null,
    data: {},
}

export const reducer = (
    state: InitialTypes<LoginDataType> = initialState,
    action: ActionTypes<ActionDefaultTypes, LoginDataType>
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
