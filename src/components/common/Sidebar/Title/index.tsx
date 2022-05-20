import { FC } from 'react'
import { Grid, makeStyles } from '@material-ui/core'

const useStyles = makeStyles((theme) => ({
    root: {
        padding: '40px 0px',
    },
    title: {
        color: theme.palette.primary.main,
        fontFamily: 'PressStart',
        fontSize: 45,
        [theme.breakpoints.down('lg')]: {
            fontSize: 35,
        },
        [theme.breakpoints.down('sm')]: {
            fontSize: 25,
        },
        [theme.breakpoints.down('xs')]: {
            fontSize: 18,
        },
    },
}))

const Title: FC = () => {
    const styles = useStyles()

    return (
        <Grid
            container
            direction="column"
            alignItems="center"
            className={styles.root}
        >
            <Grid item className={styles.title}>
                CRYPTO
            </Grid>
            <Grid item className={styles.title}>
                SNAKE
            </Grid>
        </Grid>
    )
}

export default Title
