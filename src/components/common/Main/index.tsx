import { Grid, makeStyles } from '@material-ui/core'
import { FC, ReactElement } from 'react'
import Breadcrumb from 'components/common/Main/Breadcrumb'

type PropsType = {
    children: ReactElement
}

const useStyles = makeStyles((theme) => ({
    root: {
        width: '100%',
    },
    sidebar: {
        background: theme.palette.background.default,
    },
    breadcrumb: {
        padding: '40px 30px',
    },
    main: {
        padding: '0px 30px',
    },
}))

const Main: FC<PropsType> = ({ children }) => {
    const styles = useStyles()

    return (
        <Grid container direction="column">
            <Grid item className={styles.breadcrumb}>
                <Breadcrumb />
            </Grid>
            <Grid item container>
                <Grid item className={styles.main}>
                    {children}
                </Grid>
            </Grid>
        </Grid>
    )
}

export default Main
