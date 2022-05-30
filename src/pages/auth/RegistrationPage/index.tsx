import {
    Box,
    Grid,
    makeStyles,
    useMediaQuery,
    useTheme,
} from '@material-ui/core'
import { FC } from 'react'
import {
    AuthHeader,
    RegistrationForm,
    RegistrationSidebar,
} from 'components/auth'
import { CenterLayout } from 'components/common'

const useStyles = makeStyles((theme) => ({
    root: {
        background: theme.palette.background.paper,
        [theme.breakpoints.down('xs')]: {
            background: theme.palette.background.default,
        },
    },
    sidebar: {
        background: theme.palette.background.default,
    },
}))

const RegistrationPage: FC = () => {
    const styles = useStyles()
    const theme = useTheme()
    const query = useMediaQuery(theme.breakpoints.up('sm'))

    return (
        <Box className={styles.root}>
            <CenterLayout>
                <AuthHeader />
                {query && (
                    <Grid item xs={4}>
                        <Box className={styles.sidebar}>
                            <CenterLayout>
                                <RegistrationSidebar />
                            </CenterLayout>
                        </Box>
                    </Grid>
                )}
                <Grid item xs={query && 8}>
                    <CenterLayout>
                        <RegistrationForm />
                    </CenterLayout>
                </Grid>
            </CenterLayout>
        </Box>
    )
}

export default RegistrationPage
