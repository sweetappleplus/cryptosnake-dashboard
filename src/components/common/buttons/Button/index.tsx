import {
    Button as MaterialButton,
    CircularProgress,
    makeStyles,
} from '@material-ui/core'
import clsx from 'clsx'
import { FC, ReactNode } from 'react'

type PropsType = {
    type?: 'submit'
    buttonClass?: string
    text: ReactNode
    disabled?: boolean
    loading?: boolean
    startIcon?: ReactNode
}

const useStyles = makeStyles((theme) => ({
    button: {
        color: 'white',
        background: theme.palette.primary.dark,
        width: '100%',
        borderRadius: 7,
        padding: 10,
        '&:hover': {
            background: '#159b15',
        },
    },
    buttonProgress: {},
}))

const Button: FC<PropsType> = ({
    type = 'submit',
    text = '',
    buttonClass,
    disabled = false,
    loading = false,
    startIcon = '',
}) => {
    const styles = useStyles()

    return (
        <MaterialButton
            className={clsx(buttonClass, styles.button)}
            disabled={disabled}
            startIcon={!loading && startIcon}
            type={type}
        >
            <>{loading ? <CircularProgress size={22} thickness={5} /> : text}</>
        </MaterialButton>
    )
}

export default Button
