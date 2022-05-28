import { FC } from 'react'
import { Box, makeStyles } from '@material-ui/core'
import List from 'components/common/List'
import Title from 'components/common/sidebar/SidebarTitle'
import Footer from 'components/common/sidebar/SidebarFooter'
import { sidebarMenu } from '@constants'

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
            <List data={sidebarMenu} />
            <Footer />
        </Box>
    )
}

export default Sidebar
