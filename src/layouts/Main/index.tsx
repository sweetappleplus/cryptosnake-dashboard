import { Grid } from '@material-ui/core'
import { makeStyles } from '@material-ui/core'
import { Header, Main, Sidebar } from 'components/common'
import { FC, ReactElement } from 'react'
import InitMainLayoutWrapper from 'hocs/InitMainLayoutWrapper'
import withAuth from 'hocs/withAuth'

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

    return (
        <InitMainLayoutWrapper>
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
        </InitMainLayoutWrapper>
    )
}

export default withAuth(MainLayout)
