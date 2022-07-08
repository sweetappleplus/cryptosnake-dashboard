import { RootState } from 'store/index'

export const userLoginData = (state: RootState) => state.auth.login.data || {}
export const userLoginError = (state: RootState) => state.auth.login.error || ''
export const userLoginLoading = (state: RootState) =>
    state.auth.login.loading || false
