import axios from 'axios'
import { API_ACCOUNT } from 'cruds/account/constants'
import {
    PatchAccountType,
    PostRegistrationAccountType,
} from 'types/cruds/account'

export const getAccount = () => {
    return axios.get(API_ACCOUNT)
}

export const patchAccount = (data: PatchAccountType) => {
    return axios.patch(API_ACCOUNT, data)
}

export const postRegistrationAccount = (data: PostRegistrationAccountType) => {
    return axios.post(`${API_ACCOUNT}/registration`, data)
}

export const postNonceAccount = (walletAddress: string | undefined) => {
    return axios.post(`${API_ACCOUNT}/nonce`, { walletAddress })
}

export const postLoginAccount = (data: object) => {
    return axios.post(`${API_ACCOUNT}/login`, data)
}

export const postLogoutAccount = () => {
    return axios.post(`${API_ACCOUNT}/logout`)
}

export const postRefreshTokenAccount = (token: string | undefined) => {
    return axios.post(`${API_ACCOUNT}/refresh-token`, { token })
}
