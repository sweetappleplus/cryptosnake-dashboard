import React, { FC, ReactElement, useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { userLoginLoading } from 'store/auth/login/selectors'
import { localStorageService, redirect } from 'utils'
import { accountAsync } from 'store/auth/login/actions'
import Loader from 'components/common/Loader'
import { Box } from '@material-ui/core'
import { makeStyles } from '@material-ui/styles'
import clsx from 'clsx'

const useStyles = makeStyles(
    () => ({
        loading: {
            opacity: 0.75,
        },
    }),
    { name: 'loader' }
)

type PropsType = {
    children: ReactElement
}

const InitMainLayoutWrapper: FC<PropsType> = (props) => {
    const { children } = props
    const styles = useStyles()

    const dispatch = useDispatch()
    const loading = useSelector(userLoginLoading)

    const [token, setToken] = useState('')
    const [isAppLoader, setIsAppLoader] = useState(true)
    const isLoader = loading && isAppLoader

    useEffect(() => {
        let timer: NodeJS.Timeout | string | number | undefined
        setToken(localStorageService.getAccessToken() as string)
        console.log(token)
        if (token) {
            dispatch(accountAsync())
        } else {
            timer = setTimeout(() => {
                setIsAppLoader(false)
            }, 1000)
        }
        return () => {
            clearTimeout(timer)
        }
    }, [dispatch, token])

    return (
        <>
            <Box className={clsx(isLoader && styles.loading)}> {children}</Box>
            {isLoader && <Loader />}
        </>
    )
}

export default InitMainLayoutWrapper
