import { FC, useState } from 'react'
import { ReactComponent as NotificationSVG } from 'assets/icons/notification.svg'
import { ReactComponent as IndicatorSVG } from 'assets/icons/indicator.svg'
import { ReactComponent as MenuSVG } from 'assets/icons/menu.svg'
import {
    Avatar,
    Grid,
    makeStyles,
    useMediaQuery,
    useTheme,
} from '@material-ui/core'
import Language from 'components/common/Language'
import { ProfileModal } from 'components/profile'

const useStyles = makeStyles({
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
})

const Menu: FC = () => {
    const theme = useTheme()
    const query = useMediaQuery(theme.breakpoints.up('sm'))
    const styles = useStyles()
    const [isEditProfile, setIsEditProfile] = useState(false)

    return isEditProfile ? (
        <ProfileModal setIsEditProfile={setIsEditProfile} />
    ) : (
        <Grid container direction="row" alignItems="center">
            {query && (
                <Grid item>
                    <Language />
                </Grid>
            )}
            <Grid item className={styles.image}>
                <NotificationSVG className={styles.notification} />
                <IndicatorSVG className={styles.indicator} />
            </Grid>
            {query ? (
                <Grid item>
                    <Avatar
                        alt="Avatar"
                        onClick={() => setIsEditProfile(true)}
                    />
                </Grid>
            ) : (
                <Grid item>
                    <MenuSVG />
                </Grid>
            )}
        </Grid>
    )
}

export default Menu
