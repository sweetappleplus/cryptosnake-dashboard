import React, { FC, useState } from 'react'
import { Box, Grid, Menu, MenuItem } from '@material-ui/core'
import { makeStyles } from '@material-ui/core/styles'
import { ReactComponent as LanguageSVG } from 'assets/icons/language.svg'
import { useTranslation } from 'react-i18next'
import { languages } from '@constants'
import { ExpandLess, ExpandMore } from '@material-ui/icons'
import Typography from 'components/common/Typography'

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
}))

const Language: FC = () => {
    const { i18n } = useTranslation()
    const classes = useStyles()
    const [{ menuOpened, anchor }, setState] = useState<{
        menuOpened: boolean
        anchor?: null | Element
    }>({
        menuOpened: false,
        anchor: null,
    })

    const handleOpen = (event: React.MouseEvent<HTMLDivElement>) => {
        setState({ menuOpened: true, anchor: event.currentTarget })
    }

    const handleClose = () => {
        setState({ menuOpened: false })
    }

    const handleClick = (language: string) => {
        i18n.changeLanguage(language)
        setState({ menuOpened: false })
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
                <LanguageSVG />
                <Box className={classes.title}>
                    <Typography variant={'base1_semibold'}>
                        {i18n.language.toUpperCase()}
                    </Typography>
                </Box>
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
                PaperProps={{ style: { width: 107, marginTop: 8 } }}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
                transformOrigin={{ vertical: 'top', horizontal: 'center' }}
                onClose={handleClose}
            >
                {languages.map(({ name, value }) => (
                    <MenuItem
                        key={name}
                        className={
                            name === i18n.language
                                ? classes.active
                                : classes.text
                        }
                        onClick={() => handleClick(name)}
                    >
                        <Typography variant={'base1_semibold'}>
                            {value}
                        </Typography>
                    </MenuItem>
                ))}
            </Menu>
        </>
    )
}

export default Language
