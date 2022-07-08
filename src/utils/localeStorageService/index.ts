type SetAuthTokensType = {
    accessToken: string
    refreshToken: string
}

export const localStorageService = {
    setAuthTokens: ({ accessToken, refreshToken }: SetAuthTokensType) => {
        localStorage.setItem('r_a_t', accessToken)
        localStorage.setItem('r_r_t', refreshToken)
    },
    getAccessToken: () => {
        return localStorage.getItem('r_a_t')
    },
    getRefreshToken: () => {
        return localStorage.getItem('r_r_t')
    },
    deleteAuthTokens: () => {
        localStorage.removeItem('r_a_t')
        localStorage.removeItem('r_r_t')
    },

    walletAddress: {
        set: (walletAddress: string) => {
            localStorage.setItem('w_a', walletAddress)
        },
        get: () => {
            return localStorage.getItem('w_a')
        },
        delete: () => {
            localStorage.removeItem('w_a')
        },
    },

    signature: {
        set: (signature: string) => {
            localStorage.setItem('l_s', signature)
        },
        get: () => {
            return localStorage.getItem('l_s')
        },
        delete: () => {
            localStorage.removeItem('l_s')
        },
    },
}
