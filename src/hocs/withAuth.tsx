import React, { FC, ReactElement, useEffect } from 'react'
import { localStorageService, redirect } from 'utils'

type PropsType = {
    children: ReactElement
}

const withAuth = (Wrapped: FC<PropsType>) => {
    return function ({ children }: PropsType) {
        useEffect(() => {
            if (!localStorageService.getAccessToken()) {
                redirect('/connect')
            }
        }, [])

        return <Wrapped children={children} />
    }
}

export default withAuth
