import React, { FC, useState } from 'react'
import { Box, makeStyles, useTheme } from '@material-ui/core'
import Typography from 'components/common/Typography'
import clsx from 'clsx'
import { ChartLegends } from 'components/common'
import { ColorType } from '@constants/types'

const RADIUS = 20

type DataType = {
    value: number
    period: string
    legendTitle: string
}

type PropsType = {
    data: DataType[]
    rotate: number
}

const useStyles = makeStyles(
    (theme) => ({
        root: {
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 32,
        },

        pieChart: {
            position: 'relative',
            width: 212,
            height: 212,
        },

        tooltip: {
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'center',
            flexDirection: 'column',
            gap: 8,
            padding: 8,
            width: '45%',
            zIndex: 1,
            borderRadius: 7,
            opacity: 0,
            visibility: 'hidden',
            transition: '0.55s opacity, 0.55s visibility',
            backgroundColor: theme.palette.common.white,
        },

        isShowTooltip: {
            opacity: 1,
            visibility: 'visible',
        },
        tooltipTitle: {
            color: theme.palette.neutral.neutral_6,
        },

        tooltipDetail: {
            color: theme.palette.neutral.neutral_8,
        },

        toolTipMarker: {
            display: 'flex',
            marginRight: 4,
            width: 12,
            height: 12,
            borderRadius: 3,
        },

        descriptionContainer: {
            display: 'flex',
            alignItems: 'flex-start',
        },

        chart: {
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
        },

        chartCircle: {
            animationName: '$render',
            animationDuration: '1.5s',
            transitionProperty: 'all',
            transitionDuration: '1.5s',
            '&:hover': {
                cursor: 'pointer',
            },
        },

        legends: {
            display: 'flex',
            flexWrap: 'wrap',
            gap: 22,
        },

        '@keyframes render': {
            '0%': {
                strokeDasharray: `0 ${2 * Math.PI * RADIUS}`,
            },
        },
    }),
    { name: 'pieChart' }
)

const PieChart: FC<PropsType> = (props) => {
    const theme = useTheme()
    const { data = [], rotate = 0 } = props
    const [tooltipData, setTooltipData] = useState({
        color: theme.palette.chart.pink,
        title: '',
        value: 0,
        isShow: false,
    })

    const styles = useStyles(props)

    const getFormattedData = (data: DataType[]) => {
        const totalValue = data.reduce((acc, item) => acc + item.value, 0)
        let currentOffset = 0

        const colors = Object.keys(theme.palette.chart)

        return data.map((item, i) => {
            const percent = (100 * item.value) / totalValue

            const res = {
                ...item,
                color: colors[i],
                percent,
                offset: currentOffset,
            }

            currentOffset += percent

            return res
        })
    }
    const formattedData = getFormattedData(data)

    return (
        <Box className={styles.root}>
            {/*Tooltip element*/}
            <Box className={styles.pieChart}>
                <Box
                    className={clsx(
                        styles.tooltip,
                        tooltipData.isShow && styles.isShowTooltip
                    )}
                >
                    <Typography
                        variant={'caption2_medium'}
                        className={styles.tooltipTitle}
                    >
                        {tooltipData?.title}
                    </Typography>
                    <Box className={styles.descriptionContainer}>
                        <span
                            className={styles.toolTipMarker}
                            style={{
                                backgroundColor:
                                    theme.palette.chart[
                                        tooltipData?.color as keyof ColorType
                                    ],
                            }}
                        />
                        <Typography
                            variant={'caption2_medium'}
                            className={styles.tooltipDetail}
                        >
                            {tooltipData?.value}
                        </Typography>
                    </Box>
                </Box>

                {/*Circle chart element*/}
                <svg
                    className={styles.chart}
                    viewBox="0 0 50 50"
                    style={{ transform: `rotate(${rotate}deg)` }}
                >
                    {formattedData.map((item, i) => {
                        return (
                            <circle
                                key={i}
                                className={styles.chartCircle}
                                strokeDasharray={`${
                                    (item.percent * 2 * Math.PI * RADIUS) / 100
                                } ${
                                    ((100 - item.percent) *
                                        2 *
                                        Math.PI *
                                        RADIUS) /
                                    100
                                }`}
                                stroke={
                                    theme.palette.chart[
                                        item.color as keyof ColorType
                                    ]
                                }
                                fill="none"
                                strokeWidth={5}
                                strokeDashoffset={
                                    i === 0
                                        ? 0
                                        : -(
                                              2 *
                                              Math.PI *
                                              RADIUS *
                                              item.offset
                                          ) / 100
                                }
                                r={RADIUS}
                                cx="50%"
                                cy="50%"
                                onMouseOver={() =>
                                    setTooltipData({
                                        color: item.color,
                                        title: item.period,
                                        value: item.value,
                                        isShow: true,
                                    })
                                }
                                onMouseLeave={() =>
                                    setTooltipData({
                                        ...tooltipData,
                                        isShow: false,
                                    })
                                }
                            />
                        )
                    })}
                </svg>
            </Box>
            {/*Legend elements*/}
            <Box className={styles.legends}>
                {formattedData.map((legend, i) => {
                    return (
                        <ChartLegends
                            key={`${legend.color}+${i}`}
                            title={legend.legendTitle}
                            percents={legend.percent}
                            color={legend.color as keyof ColorType}
                        />
                    )
                })}
            </Box>
        </Box>
    )
}

export default PieChart
