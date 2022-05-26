import { FC } from 'react'
import { Box, Grid, makeStyles } from '@material-ui/core'
import MetaMaskButton from 'components/common/buttons/MetaMaskButton'
import { useTranslation } from 'react-i18next'

const useStyles = makeStyles((theme) => ({
    root: {
        backgroundColor: theme.palette.background.default,
        minHeight: '100vh',
    },
    title: {
        color: theme.palette.primary.main,
        fontFamily: 'PressStart',
        fontSize: 40,
        [theme.breakpoints.up('sm')]: {
            fontSize: 55,
        },
        [theme.breakpoints.up('lg')]: {
            fontSize: 70,
        },
    },
    text: {
        margin: '50px 0px',
        color: theme.palette.primary.light,
        fontFamily: 'PressStart',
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
            <Grid item className={styles.title}>
                CRYPTO
            </Grid>
            <Grid item className={styles.title}>
                SNAKE
            </Grid>
            <Box className={styles.text}>{t('CONNECT.INSERT')}</Box>
            <MetaMaskButton />
        </Grid>
    )
}

export default ConnectPage
