import { FC } from 'react'
import { ReactComponent as NotificationSVG } from 'assets/icons/notification.svg'
import { ReactComponent as IndicatorSVG } from 'assets/icons/indicator.svg'
import { ReactComponent as LanguageSVG } from 'assets/icons/language.svg'
import { ReactComponent as MenuSVG } from 'assets/icons/menu.svg'
import {
    Avatar,
    Grid,
    makeStyles,
    useMediaQuery,
    useTheme,
} from '@material-ui/core'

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

    return (
        <Grid container direction="row" alignItems="center">
            {query && (
                <Grid item>
                    <LanguageSVG />
                </Grid>
            )}
            <Grid item className={styles.image}>
                <NotificationSVG className={styles.notification} />
                <IndicatorSVG className={styles.indicator} />
            </Grid>
            {query ? (
                <Grid item>
                    <Avatar alt="Avatar" />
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
