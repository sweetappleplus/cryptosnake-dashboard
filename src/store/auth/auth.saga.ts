import { all, takeLeading } from 'redux-saga/effects'
import { account, login, logout, registration } from 'store/auth/login/sagas'
import { AuthActionTypes } from 'store/auth/login/types'

function* watchLogin() {
    yield takeLeading(AuthActionTypes.LOGIN_ASYNC, login)
    yield takeLeading(AuthActionTypes.LOGIN_REGISTRATION_ASYNC, registration)
    yield takeLeading(AuthActionTypes.ACCOUNT_ASYNC, account)
    yield takeLeading(AuthActionTypes.LOGOUT_ASYNC, logout)
}

export function* authSaga() {
    yield all([watchLogin()])
}
