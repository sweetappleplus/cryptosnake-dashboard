import { Grid } from '@material-ui/core'
import { makeStyles } from '@material-ui/core'
import { Header, Main, Sidebar } from 'components/common'
import { FC, ReactElement, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { userLoginData } from 'store/auth/login/selectors'
import { accountAsync } from 'store/auth/login/actions'

type PropsType = {
    children: ReactElement
}

const useStyles = makeStyles((theme) => ({
    root: {
        background: theme.palette.background.paper,
        minHeight: '100vh',
    },
}))

const MainLayout: FC<PropsType> = ({ children }) => {
    const styles = useStyles()
    const dispatch = useDispatch()
    const account = useSelector(userLoginData)

    console.log(account)

    useEffect(() => {
        dispatch(accountAsync())
    }, [dispatch])

    return (
        <Grid container direction="row" className={styles.root}>
            <Grid item xs={4}>
                <Sidebar />
            </Grid>
            <Grid item container direction="column" xs={8}>
                <Grid item>
                    <Header />
                </Grid>
                <Grid item>
                    <Main>{children}</Main>
                </Grid>
            </Grid>
        </Grid>
    )
}

export default MainLayout
