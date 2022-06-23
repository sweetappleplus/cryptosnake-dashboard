import React, { FC } from 'react'
import { Box, Grid, makeStyles } from '@material-ui/core'
import { MetaMaskButton } from 'components/common'
import { useTranslation } from 'react-i18next'
import clsx from 'clsx'
import Typography from 'components/common/Typography'

const useStyles = makeStyles((theme) => ({
    root: {
        backgroundColor: theme.palette.background.default,
        minHeight: '100vh',
    },
    title: {
        fontSize: 40,
        [theme.breakpoints.up('sm')]: {
            fontSize: 55,
        },
        [theme.breakpoints.up('lg')]: {
            fontSize: 70,
        },
    },
    family: {
        fontFamily: 'PressStart',
        backgroundSize: '100%',
        background: 'linear-gradient(180deg, #2AF532 10.42%, #0483B0 108.33%)',
        WebkitTextFillColor: 'transparent',
        WebkitBackgroundClip: 'text',
    },
    text: {
        margin: '50px 0px',
        fontSize: 10,
        [theme.breakpoints.up('sm')]: {
            fontSize: 15,
        },
        [theme.breakpoints.up('lg')]: {
            fontSize: 18,
        },
    },
}))

const ConnectPage: FC = () => {
    const { t } = useTranslation()
    const styles = useStyles()

    return (
        <Grid
            container
            direction="column"
            alignItems="center"
            justifyContent="center"
            className={styles.root}
        >
            <Grid item className={clsx(styles.family, styles.title)}>
                CRYPTO
            </Grid>
            <Grid item className={clsx(styles.family, styles.title)}>
                SNAKE
            </Grid>
            <Box className={clsx(styles.family, styles.text)}>
                <Typography variant={'button1'}>
                    {t('CONNECT.INSERT')}
                </Typography>
            </Box>
            <MetaMaskButton />
        </Grid>
    )
}

export default ConnectPage
