import React, { FC } from 'react'
import { Grid, makeStyles } from '@material-ui/core'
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
        fontSize: 55,
        [theme.breakpoints.up('sm')]: {
            fontSize: 64,
        },
        [theme.breakpoints.up('lg')]: {
            fontSize: 90,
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
        fontSize: 16,
        lineHeight: '40px',
        [theme.breakpoints.up('sm')]: {
            fontSize: 28,
        },
        [theme.breakpoints.up('lg')]: {
            fontSize: 32,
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
            <Typography
                variant={'button1'}
                className={clsx(styles.family, styles.text)}
            >
                {t('CONNECT.INSERT')}
            </Typography>
            <MetaMaskButton />
        </Grid>
    )
}

export default ConnectPage
