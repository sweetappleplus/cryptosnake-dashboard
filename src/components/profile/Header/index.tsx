import { Box, makeStyles } from '@material-ui/core'
import { FC } from 'react'
import { ReactComponent as CloseSVG } from 'assets/icons/close.svg'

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
    header: {
        position: 'relative',
        height: 50,
    },
    box: {
        background: '#1E272F',
    },
    icon: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: '#1E272F',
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
        <Box className={styles.header}>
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
