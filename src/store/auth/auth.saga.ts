import { all, takeLeading } from 'redux-saga/effects'
import { login } from 'store/auth/login/sagas'
import { AuthActionTypes } from 'store/auth/login/types'

function* watchLogin() {
    yield takeLeading(AuthActionTypes.LOGIN_ASYNC, login)
}

export function* authSaga() {
    yield all([watchLogin()])
}
