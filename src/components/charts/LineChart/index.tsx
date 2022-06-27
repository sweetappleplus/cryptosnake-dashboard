import React, { FC } from 'react'
import { Box, Input } from '@material-ui/core'
import { makeStyles } from '@material-ui/core/styles'
import { useTranslation } from 'react-i18next'

const useStyles = makeStyles((theme) => ({
    root: {
        marginTop: 20,
    },
    description: {
        color: theme.palette.text.hint,
    },
    input: {
        minHeight: 100,
        minWidth: '100%',
        marginTop: 12,
        borderRadius: 6,
        textAlign: 'center',
        background: theme.palette.secondary.main,
    },
}))

const PropertyDescription: FC = () => {
    const { t } = useTranslation()
    const styles = useStyles()

    return (
        <Box className={styles.root}>
            <Box className={styles.description}>
                {t('PROPERTY.DESCRIPTION')}
            </Box>
            <Input
                className={styles.input}
                placeholder="White a short description"
            />
        </Box>
    )
}

export default PropertyDescription
