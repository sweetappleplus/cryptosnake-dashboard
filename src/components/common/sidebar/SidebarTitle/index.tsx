import { FC } from 'react'
import { Grid, makeStyles } from '@material-ui/core'

const useStyles = makeStyles((theme) => ({
    root: {
        padding: '40px 0px',
    },
    title: {
        fontFamily: 'PressStart',
        backgroundSize: '100%',
        background: 'linear-gradient(180deg, #2AF532 10.42%, #0483B0 108.33%)',
        WebkitTextFillColor: 'transparent',
        WebkitBackgroundClip: 'text',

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
