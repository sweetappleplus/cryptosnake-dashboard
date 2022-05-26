import { FC } from 'react'
import CenterLayout from 'components/common/layouts/CenterLayout'
import { Box, Grid, makeStyles } from '@material-ui/core'
import { ProfileHeader, ProfileInput, ProfileMenu } from 'components/profile'
import { ReactComponent as CopySVG } from 'assets/icons/copy.svg'
import Button from 'components/common/buttons/Button'

type PropsType = {
    setIsEditProfile: (isEdit: boolean) => void
}

const useStyles = makeStyles((theme) => ({
    root: {
        zIndex: 1,
        position: 'absolute',
        left: 0,
        top: 0,
        minHeight: '100%',
        minWidth: '100%',
        background: theme.palette.background.paper,
    },
    main: {
        padding: '15px 30px',
        background: theme.palette.background.default,
    },
    button: {
        width: '30%',
    },
}))

const ProfileModal: FC<PropsType> = ({ setIsEditProfile }) => {
    const styles = useStyles()

    return (
        <CenterLayout className={styles.root}>
            <Grid>
                <ProfileHeader setIsEditProfile={setIsEditProfile} />
                <Grid container direction="column" className={styles.main}>
                    <Grid item>Edit profile</Grid>
                    <Grid item>
                        <ProfileMenu />
                    </Grid>
                    <Grid container direction="row" spacing={2}>
                        <Grid item>
                            <ProfileInput
                                title="Display name"
                                placeholder="Name"
                            />
                        </Grid>
                        <Grid item>
                            <ProfileInput title="Phone" placeholder="Phone" />
                        </Grid>
                    </Grid>
                    <ProfileInput title="Email" placeholder="Email" info />
                    <ProfileInput
                        title="Wallet addres"
                        placeholder="0xBa1175C58e66D970469Dd4d587112bfBdd2b834B"
                        info
                        endAdornment={<CopySVG />}
                    />
                    <Box className={styles.button}>
                        <Button text="Save" />
                    </Box>
                </Grid>
            </Grid>
        </CenterLayout>
    )
}

export default ProfileModal
