import { call, put, takeEvery } from 'redux-saga/effects'
import { fetchPostNonceAccount } from 'cruds/account/account.crud'
import { loginReduxApi } from 'store/auth/login/api'

export function* getLoginMiddleware(walletAddress = ''): any {
    try {
        const message = yield call(fetchPostNonceAccount, walletAddress)
        yield put(loginReduxApi.actionCreators.setData(message))
    } catch (error) {
        console.log(error)
    }
}
