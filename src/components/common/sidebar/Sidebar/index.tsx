import { FC } from 'react'
import { Box, makeStyles } from '@material-ui/core'
import { List, SidebarTitle, SidebarFooter } from 'components/common'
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
            <SidebarTitle />
            <List data={sidebarMenu} />
            <SidebarFooter />
        </Box>
    )
}

export default Sidebar
