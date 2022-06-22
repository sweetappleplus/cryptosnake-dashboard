import React, { FC, useState } from 'react'
import { Box, Button, Grid, Menu, MenuItem } from '@material-ui/core'
import { makeStyles } from '@material-ui/core/styles'
import { ExpandLess, ExpandMore, Add } from '@material-ui/icons'
import PropertyName from 'components/property/PropertyName'
import PropertyDescription from 'components/property/PropertyDescription'
import { useTranslation } from 'react-i18next'
import clsx from 'clsx'

const useStyles = makeStyles((theme) => ({
    root: {
        color: theme.palette.background.default,

        '&:hover': {
            cursor: 'pointer',
        },
    },
    text: {
        color: theme.palette.text.secondary,

        '&:hover': {
            background: theme.palette.secondary.main,
        },
    },
    title: {
        color: theme.palette.text.primary,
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
    button: {
        background: theme.palette.background.default,
        width: '100%',
    },
    properties: {
        padding: 15,
        borderColor: theme.palette.background.paper,
        borderRight: '1px solid',
        background: theme.palette.background.default,
    },
    property: {
        background: theme.palette.background.default,
    },
    edit: {
        padding: 15,
        background: theme.palette.background.default,
    },
    set: {
        marginTop: 10,
        fontSize: 12,
        color: '#FF6A55',
    },
    delete: {
        background: '#08A848',
        marginTop: 10,
        text: theme.palette.text.primary,
        fontSize: 12,
    },
}))

const Properties: FC = () => {
    const { t } = useTranslation()

    const styles = useStyles()
    const [{ menuOpened, anchor }, setState] = useState<{
        menuOpened: boolean
        anchor?: null | Element
    }>({
        menuOpened: false,
        anchor: null,
    })
    const [active, setActive] = useState('Default')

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
                className={styles.root}
                container
                alignItems="center"
                onClick={handleOpen}
            >
                <Box className={styles.title}>Default</Box>
                {menuOpened ? (
                    <ExpandLess className={styles.expand} />
                ) : (
                    <ExpandMore className={styles.expand} />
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
                    <Grid item xs={6} className={styles.properties}>
                        <Button
                            startIcon={<Add />}
                            variant="text"
                            className={styles.button}
                        >
                            {t('PROPERTY.ADD')}
                        </Button>
                        <Grid item className={styles.property}>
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
                                    className={clsx({
                                        [styles.default]:
                                            'Default' === property,
                                        [styles.active]: active === property,
                                        [styles.text]: property !== active,
                                    })}
                                    onClick={() => handleClick(property)}
                                >
                                    {property}
                                </MenuItem>
                            ))}
                        </Grid>
                    </Grid>
                    <Grid item xs={6} className={styles.edit}>
                        <PropertyName active={active} />
                        <PropertyDescription />
                        <Grid
                            container
                            direction="row"
                            justifyContent="space-between"
                        >
                            <Grid item xs={7}>
                                <Button variant="text" className={styles.set}>
                                    {t('PROPERTY.DELETE')}
                                </Button>
                            </Grid>
                            <Grid item xs={5}>
                                <Button
                                    variant="text"
                                    className={styles.delete}
                                >
                                    {t('PROPERTY.SET')}
                                </Button>
                            </Grid>
                        </Grid>
                    </Grid>
                </Grid>
            </Menu>
        </>
    )
}

export default Properties
