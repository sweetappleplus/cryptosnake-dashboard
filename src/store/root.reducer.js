import { combineReducers } from 'redux'
import { all } from 'redux-saga/effects'
import { getWalletAddress } from 'store/auth/walletAddress/middleware'
import { authRootReducer } from 'store/auth/auth.reducer'
import { getNonceMiddleware } from 'store/auth/login/middleware'
import { call, spawn } from 'redux-saga/effects'

export const rootReducer = combineReducers({
    auth: authRootReducer,
})

export function* rootSaga() {
    const sagas = [getWalletAddress]

    yield all(
        sagas.map((saga) =>
            spawn(function* () {
                while (true) {
                    try {
                        yield call(saga)
                        break
                    } catch (e) {
                        console.log(e)
                    }
                }
            })
        )
    )
}
