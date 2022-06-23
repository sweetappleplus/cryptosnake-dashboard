import React, { FC } from 'react'
import { Box, makeStyles } from '@material-ui/core'
import { useTranslation } from 'react-i18next'
import Properties from 'components/property/Properties'
import Typography from 'components/common/Typography'

const useStyles = makeStyles((theme) => ({
    title: {
        color: theme.palette.text.secondary,
        fontSize: 10,
        [theme.breakpoints.up('sm')]: {
            fontSize: 18,
        },
    },
    text: {
        fontSize: 10,
        [theme.breakpoints.up('sm')]: {
            fontSize: 18,
        },
        color: theme.palette.text.primary,
    },
}))

const Survey: FC = () => {
    const { t } = useTranslation()
    const styles = useStyles()

    return (
        <Box>
            <Box className={styles.title}>
                <Typography variant={'caption2'}>
                    {t('HEADER.PROPERTY')}{' '}
                </Typography>
            </Box>
            <Box className={styles.text}>
                <Properties />
                <Typography variant={'base1_bold'}>
                    {t('HEADER.SURVEY', { network: 'Telegram' })}
                </Typography>
            </Box>
        </Box>
    )
}

export default Survey
