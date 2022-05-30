import { FC } from 'react'
import { AuthHeader, LoginForm } from 'components/auth'
import { CenterLayout } from 'components/common'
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
