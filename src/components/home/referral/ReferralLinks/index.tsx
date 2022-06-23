import { Grid, makeStyles } from '@material-ui/core'
import { ReferralLink } from 'components/home'
import { FC } from 'react'
import { useTranslation } from 'react-i18next'
import Typography from 'components/common/Typography'

const useStyles = makeStyles((theme) => ({
    root: {
        padding: 20,
    },
    title: {
        fontSize: 25,
        marginBottom: 10,
    },
}))

const ReferralLinks: FC = () => {
    const { t } = useTranslation()
    const styles = useStyles()

    return (
        <Grid container direction="column" className={styles.root}>
            <Grid item className={styles.title}>
                <Typography variant={'h5'}> {t('REFERRAL.LINKS')}</Typography>
            </Grid>
            <ReferralLink
                main
                name={t('NETWORK.CRYPTOSNAKE')}
                link="https://cryptosnake"
            />
            <ReferralLink name={t('NETWORK.DISCORD')} link="http://discord" />
            <ReferralLink
                name={t('NETWORK.TELEGRAM')}
                link="https://telegram"
            />
        </Grid>
    )
}

export default ReferralLinks
