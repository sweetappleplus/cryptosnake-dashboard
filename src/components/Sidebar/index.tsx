import { FC } from 'react'
import { Box, makeStyles } from '@material-ui/core'
import List from 'components/List'
import { data } from 'data'
import Title from 'components/Sidebar/Title'
import Footer from 'components/Sidebar/Footer'

const useStyles = makeStyles((theme) => ({
    root: {
        minHeight: '100vh',
        background: theme.palette.background.default,
    },
}))

const Sidebar: FC = () => {
    const styles = useStyles()

    return (
        <Box className={styles.root}>
            <Title />
            <List data={data} />
            <Footer />
        </Box>
    )
}

export default Sidebar
