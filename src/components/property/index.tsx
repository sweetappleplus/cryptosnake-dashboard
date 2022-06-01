import React, { FC, useState } from 'react'
import { Box, Grid, ListItemIcon, Menu, MenuItem } from '@material-ui/core'
import { makeStyles } from '@material-ui/core/styles'
import { useTranslation } from 'react-i18next'
import { ExpandLess, ExpandMore, ArrowForward } from '@material-ui/icons'

const useStyles = makeStyles((theme) => ({
    root: {
        '&:hover': {
            cursor: 'pointer',
        },
    },
    text: {
        color: theme.palette.text.secondary,

        '&:hover': {
            background: '#8080806e',
        },
    },
    title: {
        color: theme.palette.text.secondary,
        padding: '0px 4px',
    },
    active: {
        color: theme.palette.text.primary,
    },
    expand: {
        color: theme.palette.common.white,
    },
    default: {
        color: theme.palette.primary.light,
    },
}))

const Property: FC = () => {
    const { i18n } = useTranslation()
    const classes = useStyles()
    const [{ menuOpened, anchor }, setState] = useState<{
        menuOpened: boolean
        anchor?: null | Element
    }>({
        menuOpened: false,
        anchor: null,
    })
    const [active, setActive] = useState('')

    const handleOpen = (event: React.MouseEvent<HTMLDivElement>) => {
        setState({ menuOpened: true, anchor: event.currentTarget })
    }

    const handleClose = () => {
        setState({ menuOpened: false })
    }

    const handleClick = (property: string) => {
        setActive(property)
    }

    return (
        <>
            <Grid
                aria-controls="support-menu"
                className={classes.root}
                container
                alignItems="center"
                onClick={handleOpen}
            >
                <Box>Default</Box>
                <Box className={classes.title}></Box>
                {menuOpened ? (
                    <ExpandLess className={classes.expand} />
                ) : (
                    <ExpandMore className={classes.expand} />
                )}
            </Grid>

            <Menu
                id="support-menu"
                anchorEl={anchor}
                getContentAnchorEl={null}
                keepMounted
                open={menuOpened}
                PaperProps={{
                    style: { width: 480, marginTop: 8 },
                }}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
                transformOrigin={{ vertical: 'top', horizontal: 'center' }}
                onClose={handleClose}
            >
                <Grid container>
                    <Grid item xs={6}>
                        {[
                            'Discord',
                            'Default',
                            'Telegram',
                            'Youtube (default)',
                            'Youtube (backup)',
                            'Telegram + Instagram',
                        ].map((property) => (
                            <MenuItem
                                key={property}
                                className={
                                    ('Default' === property &&
                                        classes.default) ||
                                    active === property
                                        ? classes.active
                                        : classes.text
                                }
                                onClick={() => handleClick(property)}
                            >
                                {property}
                            </MenuItem>
                        ))}
                    </Grid>
                    <Grid item xs={6}>
                        <Box>Property name</Box>
                        <Box>{active}</Box>
                        <Box>Property description</Box>
                        <Box>White a short description</Box>
                        <Grid
                            container
                            direction="row"
                            justifyContent="space-between"
                        >
                            <Grid item>Delete property</Grid>
                            <Grid item>Set property</Grid>
                        </Grid>
                    </Grid>
                </Grid>
            </Menu>
        </>
    )
}

export default Property
