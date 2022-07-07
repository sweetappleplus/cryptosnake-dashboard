import { combineReducers } from 'redux'
import { authRootReducer } from 'store/auth/auth.reducer'

export const rootReducer = combineReducers({
    auth: authRootReducer,
})
