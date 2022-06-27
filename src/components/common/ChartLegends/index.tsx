import React, { FC } from 'react'
import { Box, makeStyles, Theme, useTheme } from '@material-ui/core'
import Typography from 'components/common/Typography'
import roundPercents from 'helpers/roundPercents'
import { ColorType } from '@constants/types'

type PropsType = {
    title: string
    percents: number
    color: keyof ColorType
}

const useStyles = makeStyles<Theme, PropsType>(
    (theme) => ({
        legendMarker: {
            display: 'flex',
            width: 8,
            height: 16,
            borderRadius: 2,
        },

        legendDescription: {
            display: 'flex',
            alignItems: 'center',
            gap: 6,
        },

        legendTitle: {
            paddingLeft: 14,
            color: theme.palette.neutral.neutral_4,
        },
    }),
    { name: 'chartLegends' }
)

const ChartLegends: FC<PropsType> = (props) => {
    const theme = useTheme()
    const { title = '', color = theme.palette.chart.pink, percents = 0 } = props

    const styles = useStyles(props)

    return (
        <Box>
            <Box className={styles.legendDescription}>
                <span
                    className={styles.legendMarker}
                    style={{
                        backgroundColor:
                            theme.palette.chart[color as keyof ColorType],
                    }}
                />
                <Typography variant={'title1_bold'}>
                    {roundPercents(percents)}
                </Typography>
            </Box>

            <Typography variant={'caption1'} className={styles.legendTitle}>
                {title}
            </Typography>
        </Box>
    )
}

export default ChartLegends
