import React, { FC, ReactElement, useEffect } from 'react'
import { localStorageService, redirect } from 'utils'

type PropsType = {
    children: ReactElement
}

const withAuth = (Wrapped: FC<PropsType>) => {
    return function (props: PropsType) {
        useEffect(() => {
            if (!localStorageService.getAccessToken()) {
                redirect('/connect')
            }
        }, [])

        return <Wrapped {...props} children={props.children} />
    }
}

export default withAuth
