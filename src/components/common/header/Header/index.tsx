import { FC } from 'react'
import { Grid, makeStyles } from '@material-ui/core'
import Survey from 'components/common/header/HeaderSurvey'
import Menu from 'components/common/header/HeaderMenu'

const useStyles = makeStyles((theme) => ({
    root: {
        borderColor: theme.palette.background.paper,
        borderLeft: '1px solid',
        background: theme.palette.background.default,
        width: '100%',
    },
    menu: {
        padding: '20px 22px 20px 0px',
    },
    survey: {
        padding: '20px 0px 20px 30px',
    },
}))

const Header: FC = () => {
    const styles = useStyles()

    return (
        <Grid
            direction="row"
            justifyContent="space-between"
            container
            className={styles.root}
        >
            <Grid item className={styles.survey}>
                <Survey />
            </Grid>
            <Grid item className={styles.menu}>
                <Menu />
            </Grid>
        </Grid>
    )
}

export default Header
