import { FC } from 'react'
import AuthHeader from 'components/auth/Header'
import CenterLayout from 'components/common/layouts/CenterLayout'
import LoginForm from 'components/auth/login/LoginForm'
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
                <AuthHeader />
                <LoginForm />
            </CenterLayout>
        </Box>
    )
}

export default LoginPage
