import { Box, makeStyles } from '@material-ui/core'
import { FC } from 'react'

const useStyles = makeStyles((theme) => ({
    root: {
        background: theme.palette.background.paper,
        color: theme.palette.text.primary,
        height: '100%',
    },
}))

const NotFoundPage: FC = () => {
    const styles = useStyles()

    return <Box className={styles.root}>Not found</Box>
}

export default NotFoundPage
