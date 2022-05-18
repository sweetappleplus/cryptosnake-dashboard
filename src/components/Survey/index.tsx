import { FC } from 'react'
import { Box, makeStyles } from '@material-ui/core'

const useStyles = makeStyles((theme) => ({
    title: {
        color: theme.palette.text.secondary,
        fontSize: 10,
        [theme.breakpoints.up('sm')]: {
            fontSize: 18,
        },
    },
    text: {
        fontSize: 10,
        [theme.breakpoints.up('sm')]: {
            fontSize: 18,
        },
        color: theme.palette.text.primary,
    },
}))

const Survey: FC = () => {
    const styles = useStyles()

    return (
        <Box>
            <Box className={styles.title}>Set property</Box>
            <Box className={styles.text}>Telegram survey</Box>
        </Box>
    )
}

export default Survey
