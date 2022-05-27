import { InputBase, makeStyles, Paper } from '@material-ui/core'
import clsx from 'clsx'
import { FC, ReactElement } from 'react'

type PropsType = {
    startAdornment?: ReactElement
    endAdornment?: ReactElement
    placeholder: string
    inputClass?: string
    disabled?: boolean
}

const useStyles = makeStyles((theme) => ({
    paper: {
        display: 'flex',
        alignItems: 'center',
        width: '100%',
        background: theme.palette.background.paper,
    },
    input: {
        color: theme.palette.text.primary,
        width: '100%',
    },
}))

const Input: FC<PropsType> = ({
    startAdornment,
    placeholder,
    inputClass,
    endAdornment,
    disabled,
}) => {
    const styles = useStyles()

    return (
        <Paper component="form" className={styles.paper}>
            <InputBase
                disabled={disabled}
                className={clsx(inputClass, styles.input)}
                placeholder={placeholder}
                startAdornment={startAdornment}
                endAdornment={endAdornment}
            />
        </Paper>
    )
}

export default Input
