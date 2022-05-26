import { FC } from 'react'
import { Divider, Grid, makeStyles } from '@material-ui/core'
import Button from 'components/common/buttons/Button'
import Input from 'components/common/inputs/Input'
import { ReactComponent as LoginSVG } from 'assets/icons/login.svg'
import { ReactComponent as PasswordSVG } from 'assets/icons/password.svg'
import { ReactComponent as PhoneSVG } from 'assets/icons/phone.svg'
import { useTranslation } from 'react-i18next'

const useStyles = makeStyles((theme) => ({
    form: {
        width: '50%',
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
        marginBottom: 30,
    },
    divider: {
        margin: '20px 0px',
        width: '100%',
    },
    input: {
        width: '100%',
        marginBottom: 15,
    },
    text: {
        color: theme.palette.text.primary,
        width: '100%',
        marginBottom: 20,
    },
    description: {
        color: theme.palette.text.secondary,
        marginBottom: 20,
    },
}))

const RegistrationForm: FC = () => {
    const { t } = useTranslation()

    const styles = useStyles()

    return (
        <Grid container className={styles.form}>
            <Grid item className={styles.title}>
                {t('REGISTRATION.TITLE')}
            </Grid>
            <Divider className={styles.divider} orientation="horizontal" />
            <Grid item className={styles.text}>
                {t('REGISTRATION.INFORMATION')}
            </Grid>
            <Grid item className={styles.description}>
                {t('REGISTRATION.DESCRIPTION.DATA')}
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
            <Grid item className={styles.input}>
                <Input
                    startAdornment={<PhoneSVG />}
                    placeholder={t('INPUT.PHONE')}
                />
            </Grid>
            <Button text={t('BUTTON.PROCEED')} />
        </Grid>
    )
}

export default RegistrationForm
