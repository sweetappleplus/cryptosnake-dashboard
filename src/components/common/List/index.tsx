import React, { FC } from 'react'
import ListMUI from '@material-ui/core/List'
import ListItem from '@material-ui/core/ListItem'
import ListItemText from '@material-ui/core/ListItemText'
import {
    Box,
    ListItemIcon,
    makeStyles,
    useMediaQuery,
    useTheme,
} from '@material-ui/core'
import { SidebarMenuType } from '@constants/sidebar'
import { useTranslation } from 'react-i18next'

type PropsType = {
    data: SidebarMenuType[]
}

const useStyles = makeStyles((theme) => ({
    root: {
        width: '100%',
        backgroundColor: theme.palette.background.default,
    },
    item: {
        color: theme.palette.text.primary,
    },
}))

const List: FC<PropsType> = ({ data }) => {
    const theme = useTheme()
    const query = useMediaQuery(theme.breakpoints.up('sm'))
    const classes = useStyles()
    const { t } = useTranslation()

    return (
        <Box className={classes.root}>
            <ListMUI component="nav" aria-label="main mailbox folders">
                {data.map(({ text, Icon }) => {
                    return (
                        <ListItem button key={text}>
                            <ListItemIcon>
                                <Icon />
                            </ListItemIcon>
                            {query && (
                                <ListItemText
                                    primary={t(text)}
                                    className={classes.item}
                                />
                            )}
                        </ListItem>
                    )
                })}
            </ListMUI>
        </Box>
    )
}

export default List
