import { combineReducers } from 'redux'

import { reducer as loginReducer } from 'store/auth/login/reducer'

export const authRootReducer = combineReducers({
    login: loginReducer,
})
