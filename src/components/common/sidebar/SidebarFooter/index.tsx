import { FC } from 'react'
import {
    Divider,
    Grid,
    makeStyles,
    useMediaQuery,
    useTheme,
} from '@material-ui/core'
import { ReactComponent as HelpSVG } from 'assets/icons/help.svg'
import { ReactComponent as ArrawSVG } from 'assets/icons/arraw.svg'
import { useTranslation } from 'react-i18next'

const useStyles = makeStyles((theme) => ({
    root: {
        width: 'auto',
        position: 'absolute',
        bottom: 15,
        left: 30,
    },
    text: {
        color: theme.palette.text.primary,
        marginLeft: 15,
    },
    image: {
        textAlign: 'center',
    },
}))

const Footer: FC = () => {
    const { t } = useTranslation()
    const styles = useStyles()
    const theme = useTheme()
    const query = useMediaQuery(theme.breakpoints.up('sm'))

    return (
        <Grid container className={styles.root} direction="column" spacing={1}>
            {!query && (
                <Grid item className={styles.image}>
                    <ArrawSVG />
                </Grid>
            )}
            <Grid item>
                <Divider />
            </Grid>

            <Grid item container direction="row" justifyContent="center">
                <Grid item>
                    <HelpSVG />
                </Grid>
                {query && (
                    <Grid item className={styles.text}>
                        {t('SIDEBAR.HELP')}
                    </Grid>
                )}
            </Grid>
        </Grid>
    )
}

export default Footer
