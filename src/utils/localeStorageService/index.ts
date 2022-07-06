type SetAuthTokensType = {
    accessToken: string
    refreshToken: string
}

export const localStorageService = {
    setAuthTokens: ({ accessToken, refreshToken }: SetAuthTokensType) => {
        localStorage.setItem('m_a_t', accessToken)
        localStorage.setItem('m_r_t', refreshToken)
    },
    getAccessToken: () => {
        return localStorage.getItem('m_a_t')
    },
    getRefreshToken: () => {
        return localStorage.getItem('m_r_t')
    },
    deleteAuthTokens: () => {
        localStorage.removeItem('m_a_t')
        localStorage.removeItem('m_r_t')
    },
}
