import { FC } from 'react'
import CenterLayout from 'components/common/layouts/CenterLayout'
import { Box, makeStyles } from '@material-ui/core'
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
    image: {
        position: 'relative',
        height: 25,
        width: 25,
        margin: '0px 20px',
    },
    notification: {
        width: '100%',
        height: '100%',
    },
    indicator: {
        position: 'absolute',
        top: 0,
        right: 0,
    },
}))

const ProfileModal: FC<PropsType> = ({ setIsEditProfile }) => {
    const styles = useStyles()

    return (
        <Box className={styles.root}>
            <CenterLayout>
                <CloseSVG onClick={() => setIsEditProfile(false)} />
            </CenterLayout>
        </Box>
    )
}

export default ProfileModal
