import { Grid, makeStyles } from '@material-ui/core'
import ContentLayout from 'components/common/layouts/ContentLayout'
import ReferralLinks from 'components/home/referral/ReferralLinks'
import { FC } from 'react'

const useStyles = makeStyles((theme) => ({
    root: {
        width: '100%',
        color: theme.palette.text.primary,
    },
}))

const HomePage: FC = () => {
    const styles = useStyles()

    return (
        <Grid className={styles.root} container direction="column">
            <Grid item container direction="row" spacing={1}>
                <Grid item xs={8}>
                    <ContentLayout>
                        <ReferralLinks />
                    </ContentLayout>
                </Grid>
                <Grid item xs={4}>
                    <ContentLayout>
                        <ReferralLinks />
                    </ContentLayout>
                </Grid>
            </Grid>
        </Grid>
    )
}

export default HomePage
