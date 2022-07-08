import { ActionTypes, InitialTypes } from 'types/store/redusersType'
import { AuthActionTypes, LoginDataType } from 'store/auth/login/types'

const initialState = {
    loading: false,
    error: null,
    data: {
        account: {},
    },
}

export const reducer = (
    state: InitialTypes<LoginDataType> = initialState,
    action: ActionTypes<AuthActionTypes, LoginDataType>
) => {
    switch (action.type) {
        case AuthActionTypes.LOGIN_LOADING: {
            const { loading } = action
            return {
                ...state,
                loading,
            }
        }
        case AuthActionTypes.LOGIN_ERROR: {
            const { error } = action
            return {
                ...state,
                error,
            }
        }
        case AuthActionTypes.LOGIN_DATA: {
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
