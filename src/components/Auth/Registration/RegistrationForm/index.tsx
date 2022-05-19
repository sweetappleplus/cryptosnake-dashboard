import { FC } from 'react'
import { Divider, Grid, makeStyles } from '@material-ui/core'
import Button from 'components/common/Buttons/Button'
import Input from 'components/common/Inputs/Input'
import { ReactComponent as LoginSVG } from 'assets/icons/login.svg'
import { ReactComponent as PasswordSVG } from 'assets/icons/password.svg'
import { ReactComponent as PhoneSVG } from 'assets/icons/phone.svg'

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
    const styles = useStyles()

    return (
        <Grid container className={styles.form}>
            <Grid item className={styles.title}>
                Sign up
            </Grid>
            <Divider className={styles.divider} orientation="horizontal" />
            <Grid item className={styles.text}>
                Fill the personal information
            </Grid>
            <Grid item className={styles.description}>
                Personal data is required to complete the registration process.
            </Grid>
            <Grid item className={styles.input}>
                <Input element={<LoginSVG />} placeholder="Your login" />
            </Grid>
            <Grid item className={styles.input}>
                <Input element={<PasswordSVG />} placeholder="Password" />
            </Grid>
            <Grid item className={styles.input}>
                <Input element={<PhoneSVG />} placeholder="Phohe number" />
            </Grid>
            <Button text="Proceed" />
        </Grid>
    )
}

export default RegistrationForm
