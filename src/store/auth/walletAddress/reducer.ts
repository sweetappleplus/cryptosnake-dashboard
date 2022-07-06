import { authReduxApi } from 'store/auth/walletAddress/api'
import { ActionTypes, InitialTypes } from 'types/store/redusersType'

type WalletAddressDataType = string[]

const initialState = {
    loading: false,
    error: null,
    data: [],
}

export const reducer = (
    state: InitialTypes<WalletAddressDataType> = initialState,
    action: ActionTypes<WalletAddressDataType>
) => {
    switch (action.type) {
        case authReduxApi.actionTypes.loading: {
            const { loading } = action
            return {
                ...state,
                loading,
            }
        }
        case authReduxApi.actionTypes.error: {
            const { error } = action
            return {
                ...state,
                error,
            }
        }
        case authReduxApi.actionTypes.setData: {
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
