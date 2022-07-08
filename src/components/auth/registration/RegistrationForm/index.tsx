import React, { FC, useCallback, useEffect, useMemo } from 'react'
import { Divider, Grid, makeStyles } from '@material-ui/core'
import { ReactComponent as LoginSVG } from 'assets/icons/login.svg'
import { ReactComponent as PhoneSVG } from 'assets/icons/phone.svg'
import { ReactComponent as EmailSVG } from 'assets/icons/email.svg'
import { useTranslation } from 'react-i18next'
import Typography from 'components/common/Typography'
import FormBlock from 'components/common/FormBlock'
import { getInputsType } from 'lib'
import { localStorageService } from 'utils'
import { useDispatch, useSelector } from 'react-redux'
import { registrationAsync } from 'store/auth/login/actions'
import { PostRegistrationAccountType } from 'types/cruds/account'
import { useNavigate } from 'react-router-dom'
import { userLoginError } from 'store/auth/login/selectors'

const useStyles = makeStyles((theme) => ({
    form: {
        width: '75%',
        padding: 100,
        backgroundColor: theme.palette.neutral.neutral_7,
        borderRadius: '0px 8px 8px 0px',
        [theme.breakpoints.down('md')]: {
            padding: 0,
            margin: 40,
            backgroundColor: 'transparent',
        },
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
        margin: '20px 0px',
        width: '100%',
        backgroundColor: theme.palette.neutral.neutral_6,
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
    const {
        t,
        i18n: { language },
    } = useTranslation()
    const styles = useStyles()
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const registrationError = useSelector(userLoginError)
    const inputsData = useMemo(() => getInputsType(t), [language])
    console.log(registrationError)
    const walletAddress = localStorageService.walletAddress.get()
    const signature = localStorageService.signature.get()

    const handleSubmit = useCallback(
        (data: PostRegistrationAccountType) => {
            dispatch(
                registrationAsync({
                    walletAddress: walletAddress as string,
                    fullName: data.fullName,
                    email: data.email,
                    phone: data.phone,
                })
            )
        },
        [walletAddress]
    )

    useEffect(() => {
        if (!signature || !walletAddress) {
            navigate('/connect')
        }
    }, [signature, walletAddress])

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
            <FormBlock
                formId="registration"
                onSubmit={handleSubmit}
                initialValues={{
                    fullName: '',
                }}
                inputsData={[
                    {
                        ...inputsData.fullName,
                        startAdornment: <LoginSVG />,
                    },
                    {
                        ...inputsData.phone,
                        startAdornment: <PhoneSVG />,
                    },
                    {
                        ...inputsData.email,
                        startAdornment: <EmailSVG />,
                    },
                ]}
                error={registrationError}
            />
        </Grid>
    )
}

export default RegistrationForm
