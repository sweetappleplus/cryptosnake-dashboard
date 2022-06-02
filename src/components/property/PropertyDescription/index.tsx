import React, { FC } from 'react'
import { Box } from '@material-ui/core'
import { makeStyles } from '@material-ui/core/styles'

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
    name: {
        color: theme.palette.text.hint,
    },
    item: {
        borderRadius: 6,
        background: theme.palette.secondary.main,
    },
    itemName: {
        padding: 10,
    },
}))

const PropertyDescription: FC = () => {
    const styles = useStyles()

    return (
        <>
            <Box>Property description</Box>
            <Box>White a short description</Box>
        </>
    )
}

export default PropertyDescription
