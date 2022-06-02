import React, { FC } from 'react'
import { Box } from '@material-ui/core'
import { makeStyles } from '@material-ui/core/styles'

type PropsType = {
    active: string
}

const useStyles = makeStyles((theme) => ({
    name: {
        color: theme.palette.text.hint,
    },
    property: {
        marginTop: 15,
        borderRadius: 6,
        background: theme.palette.secondary.main,
    },
    text: {
        padding: '10px 15px',
    },
}))

const PropertyName: FC<PropsType> = ({ active }) => {
    const styles = useStyles()

    return (
        <>
            <Box className={styles.name}>Property name</Box>
            <Box className={styles.property}>
                <Box className={styles.text}>{active}</Box>
            </Box>
        </>
    )
}

export default PropertyName
