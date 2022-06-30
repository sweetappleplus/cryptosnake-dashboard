import { Box, InputBase, makeStyles } from '@material-ui/core'
import clsx from 'clsx'
import React from 'react'
import Typography from 'components/common/Typography'

type PropsType = {
    startAdornment?: React.ReactNode
    endAdornment?: React.ReactNode
    placeholder?: string
    inputClass?: string
    disabled?: boolean
    isRequired?: boolean
    error?: boolean
    errorMessage?: string
}

const useStyles = makeStyles((theme) => ({
    root: {
        height: 70,
    },

    input: {
        color: theme.palette.text.primary,
        width: '100%',
        background: '#080D12',
        borderRadius: 7,
    },

    startAdornment: {
        '& svg': {
            margin: 12,
        },
    },

    message: {
        padding: '10px 20px 0 20px',
    },
}))

const Input = React.forwardRef<HTMLInputElement, PropsType>(
    ({ inputClass, isRequired, errorMessage, error, ...others }, ref) => {
        const styles = useStyles()

        return (
            <Box className={styles.root}>
                <InputBase
                    {...others}
                    className={clsx(inputClass, styles.input)}
                    classes={{ adornedStart: styles.startAdornment }}
                    required={isRequired}
                    inputRef={ref}
                />
                {error && (
                    <Typography
                        variant={'caption2_medium'}
                        color={'error'}
                        className={styles.message}
                    >
                        {errorMessage}
                    </Typography>
                )}
            </Box>
        )
    }
)

export default Input
