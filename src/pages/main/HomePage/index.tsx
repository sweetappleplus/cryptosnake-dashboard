import { Box, makeStyles } from '@material-ui/core'
import { FC } from 'react'

const useStyles = makeStyles((theme) => ({
    root: {
        background: theme.palette.background.paper,
        color: theme.palette.text.primary,
    },
}))

const HomePage: FC = () => {
    const styles = useStyles()

    return <Box className={styles.root}>Home</Box>
}

export default HomePage
