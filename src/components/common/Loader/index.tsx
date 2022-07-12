import { Box, CircularProgress } from '@material-ui/core'
import { makeStyles } from '@material-ui/styles'

const useStyles = makeStyles(
    () => ({
        root: {
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
        },
    }),
    { name: 'loader' }
)

const Loader = () => {
    const styles = useStyles()

    return (
        <Box className={styles.root}>
            <CircularProgress />
        </Box>
    )
}

export default Loader
