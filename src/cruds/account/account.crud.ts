import axios from 'axios'
import { API_ACCOUNT } from 'cruds/account/constants'
import {
    PatchAccountType,
    PostLoginAccountType,
    PostRegistrationAccountType,
} from 'types/cruds/account'

export const fetchGetAccount = () => {
    return axios.get(API_ACCOUNT)
}

export const fetchPatchAccount = (data: PatchAccountType) => {
    return axios.patch(API_ACCOUNT, data)
}

export const fetchPostRegistrationAccount = (
    data: PostRegistrationAccountType
) => {
    return axios.post(`${API_ACCOUNT}/registration`, data)
}

export const fetchPostNonceAccount = (walletAddress: string | undefined) => {
    return axios.post(`${API_ACCOUNT}/nonce`, { walletAddress })
}

export const fetchPostLoginAccount = (data: {
    signature: string | undefined
    walletAddress: any
    value: string | undefined
}) => {
    return axios.post(`${API_ACCOUNT}/login`, data)
}

export const fetchPostLogoutAccount = () => {
    return axios.post(`${API_ACCOUNT}/logout`)
}

export const fetchPostRefreshTokenAccount = (token: string | undefined) => {
    return axios.post(`${API_ACCOUNT}/refresh-token`, { token })
}
