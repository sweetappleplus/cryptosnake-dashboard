import { Grid } from '@material-ui/core'
import { makeStyles } from '@material-ui/core'
import Header from 'components/common/header/Header'
import Main from 'components/common/Main'
import Sidebar from 'components/common/sidebar/Sidebar'
import { FC, ReactElement } from 'react'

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
