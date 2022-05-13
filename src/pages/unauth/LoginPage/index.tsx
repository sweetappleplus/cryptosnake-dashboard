import { FC } from 'react'
import Header from 'components/Auth/Header'
import CenterLayout from 'components/Layouts/CenterLayout'
import LoginForm from 'components/Login/LoginForm'
import { Box, makeStyles } from '@material-ui/core'

const useStyles = makeStyles((theme) => ({
    root: {
        background: theme.palette.background.default,
    },
}))

const LoginPage: FC = () => {
    const styles = useStyles()

    return (
        <Box className={styles.root}>
            <CenterLayout>
                <Header />
                <LoginForm />
            </CenterLayout>
        </Box>
    )
}

export default LoginPage
