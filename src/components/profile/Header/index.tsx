import { Box, makeStyles } from '@material-ui/core'
import { FC } from 'react'
import { ReactComponent as CloseSVG } from 'assets/icons/close.svg'

type PropsType = {
    setIsEditProfile: (isEdit: boolean) => void
}

const useStyles = makeStyles((theme) => ({
    root: {
        position: 'relative',
        height: 50,
    },
    icon: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: theme.palette.background.default,
        height: 30,
        width: 30,
        position: 'absolute',
        top: 0,
        right: 0,
        borderRadius: 15,
    },
}))

const ProfileHeader: FC<PropsType> = ({ setIsEditProfile }) => {
    const styles = useStyles()

    return (
        <Box className={styles.root}>
            <Box
                className={styles.icon}
                onClick={() => setIsEditProfile(false)}
            >
                <CloseSVG />
            </Box>
        </Box>
    )
}

export default ProfileHeader
