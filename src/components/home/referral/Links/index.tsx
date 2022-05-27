import { Grid, makeStyles } from '@material-ui/core'
import ReferralLink from 'components/home/referral/Link'
import { FC } from 'react'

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
    const styles = useStyles()

    return (
        <Grid container direction="column" className={styles.root}>
            <Grid item className={styles.title}>
                Referral links
            </Grid>
            <ReferralLink main name="Cryptosnake" link="https://cryptosnake" />
            <ReferralLink name="Discord" link="https://discord" />
            <ReferralLink name="Telegram" link="https://telegram" />
        </Grid>
    )
}

export default ReferralLinks
