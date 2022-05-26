import { FC } from 'react'
import CenterLayout from 'components/common/layouts/CenterLayout'
import { Grid, makeStyles } from '@material-ui/core'
import { ProfileHeader } from 'components/profile'
import { ProfileInput } from 'components/profile'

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
    box: {
        background: '#1E272F',
    },
}))

const ProfileModal: FC<PropsType> = ({ setIsEditProfile }) => {
    const styles = useStyles()

    return (
        <CenterLayout className={styles.root}>
            <Grid>
                <ProfileHeader setIsEditProfile={setIsEditProfile} />
                <Grid container direction="column" className={styles.box}>
                    <Grid item>Edit profile</Grid>
                    <Grid item>Menu</Grid>
                    <Grid container direction="row">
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
                </Grid>
            </Grid>
        </CenterLayout>
    )
}

export default ProfileModal
