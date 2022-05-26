import { IconButton, InputBase, makeStyles, Paper } from '@material-ui/core'
import { FC, ReactElement } from 'react'

type PropsType = {
    element?: ReactElement
    placeholder: string
    className?: string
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

const Input: FC<PropsType> = ({ element, placeholder, className }) => {
    const styles = useStyles()

    return (
        <Paper component="form" className={styles.paper}>
            {element && <IconButton>{element}</IconButton>}
            <InputBase
                className={className || styles.input}
                placeholder={placeholder}
            />
        </Paper>
    )
}

export default Input
