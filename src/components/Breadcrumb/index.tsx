import { FC } from 'react'
import { Box, makeStyles } from '@material-ui/core'
import { useLocation } from 'react-router-dom'

const useStyles = makeStyles((theme) => ({
    root: {
        color: theme.palette.primary.light,
        fontSize: 8,
        [theme.breakpoints.up('sm')]: {
            fontSize: 15,
        },
        fontFamily: 'PressStart',
    },
}))

const Breadcrumb: FC = () => {
    const styles = useStyles()
    const { pathname } = useLocation()

    return <Box className={styles.root}>..{pathname.toUpperCase()}</Box>
}

export default Breadcrumb
