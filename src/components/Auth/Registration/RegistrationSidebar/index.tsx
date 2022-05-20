import { Grid, makeStyles } from '@material-ui/core'
import { FC } from 'react'

const useStyles = makeStyles((theme) => ({
    root: {
        padding: '0px 20px',
    },
    text: {
        color: theme.palette.text.primary,
        marginBottom: 25,
    },
    description: {
        margin: '20px 0px',
        color: theme.palette.text.secondary,
    },
    link: {
        color: theme.palette.primary.light,
    },
    number: {
        color: theme.palette.text.primary,
        fontSize: 40,
    },
    snk: {
        margin: '0px 10px',
        color: '#ffd700',
        fontSize: 20,
    },
}))

const RegistrationSidebar: FC = () => {
    const styles = useStyles()

    return (
        <Grid container className={styles.root}>
            <Grid item className={styles.text}>
                An average player earns
            </Grid>
            <Grid container direction="row">
                <Grid item className={styles.number}>
                    328
                </Grid>
                <Grid item className={styles.snk}>
                    SNK
                </Grid>
                <Grid item className={styles.text}>
                    / day
                </Grid>
            </Grid>
            <Grid item className={styles.description}>
                Lorem ipsum dolor sit amet, dipiscing elit. Eget orci, pulvinar
                lacus faucibus sed nulla lorem
            </Grid>
            <Grid item className={styles.link}>
                Learn more
            </Grid>
        </Grid>
    )
}

export default RegistrationSidebar
