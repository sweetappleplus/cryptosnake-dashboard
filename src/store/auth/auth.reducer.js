import { combineReducers } from 'redux'

import { reducer as walletAddressReducer } from 'store/auth/walletAddress/reducer'
import { reducer as loginReducer } from 'store/auth/login/reducer'

export const authRootReducer = combineReducers({
    walletAddress: walletAddressReducer,
    login: loginReducer,
})
