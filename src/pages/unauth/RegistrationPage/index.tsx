import { Box, Grid, makeStyles } from '@material-ui/core'
import { FC } from 'react'
import Header from 'components/Auth/Header'
import CenterLayout from 'components/Layouts/CenterLayout'
import RegistrationForm from 'components/Registration/RegistrationForm'
import RegistrationSidebar from 'components/Registration/RegistrationSidebar'

const useStyles = makeStyles((theme) => ({
    root: {
        background: theme.palette.background.paper,
    },
    sidebar: {
        background: theme.palette.background.default,
    },
}))

const RegistrationPage: FC = () => {
    const styles = useStyles()

    return (
        <Box className={styles.root}>
            <CenterLayout>
                <Header />
                <Grid item xs={4}>
                    <Box className={styles.sidebar}>
                        <CenterLayout>
                            <RegistrationSidebar />
                        </CenterLayout>
                    </Box>
                </Grid>
                <Grid item xs={8}>
                    <CenterLayout>
                        <RegistrationForm />
                    </CenterLayout>
                </Grid>
            </CenterLayout>
        </Box>
    )
}

export default RegistrationPage
