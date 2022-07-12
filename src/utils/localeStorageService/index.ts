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
}
