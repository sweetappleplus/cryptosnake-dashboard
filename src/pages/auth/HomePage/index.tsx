import { Box, makeStyles } from '@material-ui/core'
import { FC } from 'react'

const useStyles = makeStyles((theme) => ({
    root: {
        background: theme.palette.background.paper,
    },
    sidebar: {
        background: theme.palette.background.default,
    },
}))

const HomePage: FC = () => {
    const styles = useStyles()

    return <Box className={styles.root}>Home</Box>
}

export default HomePage
