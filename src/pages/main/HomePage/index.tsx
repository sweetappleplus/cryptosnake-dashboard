import { Grid, makeStyles, useTheme } from '@material-ui/core'
import { ContentLayout } from 'components/common'
import { ReferralLinks } from 'components/home'
import { FC } from 'react'
import PieChart from 'components/charts/PieChart'

const useStyles = makeStyles((theme) => ({
    root: {
        width: '100%',
        color: theme.palette.text.primary,
    },
}))

const HomePage: FC = () => {
    const styles = useStyles()
    const theme = useTheme()

    const mokPieChartData = [
        {
            value: 3.15,
            color: theme.palette.chart.blue,
            period: 'Mar 1 - Apr 3',
            legendTitle: 'Eggs minted',
        },
        { value: 20, color: theme.palette.chart.pink },
    ]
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
                <Grid container>
                    <PieChart
                        data={[
                            {
                                value: 3.15,
                                period: 'Mar 1 - Apr 3',
                                legendTitle: 'Eggs minted',
                            },
                            {
                                value: 5,
                                period: 'Mar 1 - Apr 3',
                                legendTitle: 'Eggs minted',
                            },
                            {
                                value: 30,
                                period: 'Mar 1 - Apr 3',
                                legendTitle: 'Eggs minted',
                            },
                        ]}
                        rotate={-30}
                    />
                </Grid>
            </Grid>
        </Grid>
    )
}

export default HomePage
