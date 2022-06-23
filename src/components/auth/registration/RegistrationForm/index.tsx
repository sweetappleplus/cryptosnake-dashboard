import { FC } from 'react'
import { Divider, Grid, makeStyles } from '@material-ui/core'
import { Button, Input } from 'components/common'
import { ReactComponent as LoginSVG } from 'assets/icons/login.svg'
import { ReactComponent as PasswordSVG } from 'assets/icons/password.svg'
import { ReactComponent as PhoneSVG } from 'assets/icons/phone.svg'
import { useTranslation } from 'react-i18next'
import Typography from 'components/common/Typography'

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
        marginBottom: 14,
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
                <Typography variant={'h2'}>
                    {t('REGISTRATION.TITLE')}
                </Typography>
            </Grid>
            <Divider className={styles.divider} orientation="horizontal" />
            <Grid item className={styles.text}>
                <Typography variant={'body1_semibold'}>
                    {t('REGISTRATION.INFORMATION')}
                </Typography>
            </Grid>
            <Grid item className={styles.description}>
                <Typography variant={'body2_semibold'}>
                    {t('REGISTRATION.DESCRIPTION.DATA')}
                </Typography>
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
            <Button
                text={
                    <Typography variant={'button1'}>
                        {t('BUTTON.PROCEED')}
                    </Typography>
                }
            />
        </Grid>
    )
}

export default RegistrationForm
