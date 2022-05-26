import { FC } from 'react'
import { Divider, Grid, makeStyles } from '@material-ui/core'
import Button from 'components/common/buttons/Button'
import Input from 'components/common/inputs/Input'
import { ReactComponent as LoginSVG } from 'assets/icons/login.svg'
import { ReactComponent as PasswordSVG } from 'assets/icons/password.svg'
import { useTranslation } from 'react-i18next'

const useStyles = makeStyles((theme) => ({
    form: {
        width: '40%',
    },
    title: {
        color: theme.palette.text.primary,
        fontSize: 40,
        [theme.breakpoints.up('sm')]: {
            fontSize: 50,
        },
        [theme.breakpoints.up('lg')]: {
            fontSize: 70,
        },
    },
    divider: {
        margin: '30px 0px',
        width: '100%',
    },
    input: {
        width: '100%',
        marginBottom: 20,
    },
    text: {
        color: theme.palette.text.primary,
        width: '100%',
        marginBottom: 30,
    },
}))

const LoginForm: FC = () => {
    const { t } = useTranslation()
    const styles = useStyles()

    return (
        <Grid container className={styles.form}>
            <Grid item className={styles.title}>
                {t('LOGIN.TITLE')}
            </Grid>
            <Divider className={styles.divider} orientation="horizontal" />
            <Grid item className={styles.text}>
                {t('LOGIN.DESCRIPTION')}
            </Grid>
            <Grid item className={styles.input}>
                <Input
                    startAdornment={<LoginSVG />}
                    placeholder={t('INPUT.EMAIL')}
                />
            </Grid>
            <Grid item className={styles.input}>
                <Input
                    startAdornment={<PasswordSVG />}
                    placeholder={t('INPUT.PASSWORD')}
                />
            </Grid>
            <Button text={t('BUTTON.PROCEED')} />
        </Grid>
    )
}

export default LoginForm
