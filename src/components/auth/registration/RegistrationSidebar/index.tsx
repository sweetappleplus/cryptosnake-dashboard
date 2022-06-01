import { Grid, makeStyles } from '@material-ui/core'
import { FC } from 'react'
import { useTranslation } from 'react-i18next'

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
        color: theme.palette.button.green,
    },
    number: {
        color: theme.palette.text.primary,
        fontSize: 40,
    },
    snk: {
        margin: '0px 10px',
        color: theme.palette.primary.light,
        fontSize: 20,
    },
}))

const RegistrationSidebar: FC = () => {
    const { t } = useTranslation()

    const styles = useStyles()

    return (
        <Grid container className={styles.root}>
            <Grid item className={styles.text}>
                {t('REGISTRATION.DESCRIPTION.EARN')}
            </Grid>
            <Grid container direction="row">
                <Grid item className={styles.number}>
                    328
                </Grid>
                <Grid item className={styles.snk}>
                    SNK
                </Grid>
                <Grid item className={styles.text}>
                    / {t('REGISTRATION.DESCRIPTION.DAY')}
                </Grid>
            </Grid>
            <Grid item className={styles.description}>
                Lorem ipsum dolor sit amet, dipiscing elit. Eget orci, pulvinar
                lacus faucibus sed nulla lorem
            </Grid>
            <Grid item className={styles.link}>
                {t('REGISTRATION.DESCRIPTION.LEARN')}
            </Grid>
        </Grid>
    )
}

export default RegistrationSidebar
