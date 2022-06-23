import { Grid, makeStyles } from '@material-ui/core'
import { FC } from 'react'
import { useTranslation } from 'react-i18next'
import Typography from 'components/common/Typography'

const useStyles = makeStyles((theme) => ({
    root: {
        padding: '0px 20px',
    },
    text: {
        color: theme.palette.text.primary,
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
        margin: '0px 5px 0 10px',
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
                <Typography variant={'body2_semibold'}>
                    {t('REGISTRATION.DESCRIPTION.EARN')}
                </Typography>
            </Grid>
            <Grid container direction="row" alignItems={'flex-end'}>
                <Grid item className={styles.number}>
                    <Typography variant={'h2'}> 328</Typography>
                </Grid>
                <Grid item className={styles.snk}>
                    <Typography variant={'h5'}> SNK</Typography>
                </Grid>
                <Grid item className={styles.text}>
                    <Typography variant={'body1_semibold'}>
                        / {t('REGISTRATION.DESCRIPTION.DAY')}
                    </Typography>
                </Grid>
            </Grid>
            <Grid item className={styles.description}>
                <Typography variant={'base2'}>
                    Lorem ipsum dolor sit amet, dipiscing elit. Eget orci,
                    pulvinar lacus faucibus sed nulla lorem
                </Typography>
            </Grid>
            <Grid item className={styles.link}>
                <Typography variant={'caption1'}>
                    {t('REGISTRATION.DESCRIPTION.LEARN')}{' '}
                </Typography>
            </Grid>
        </Grid>
    )
}

export default RegistrationSidebar
