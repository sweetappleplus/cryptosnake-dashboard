import { IconButton, InputBase, makeStyles, Paper } from '@material-ui/core'
import { FC, ReactElement } from 'react'

type PropsType = {
    element: ReactElement
    placeholder: string
}

const useStyles = makeStyles({
    paper: {
        display: 'flex',
        alignItems: 'center',
        width: '100%',
        background: 'black',
    },
    input: {
        color: 'white',
        width: '100%',
    },
})

const Input: FC<PropsType> = ({ element, placeholder }) => {
    const styles = useStyles()

    return (
        <Paper component="form" className={styles.paper}>
            <IconButton>{element}</IconButton>
            <InputBase className={styles.input} placeholder={placeholder} />
        </Paper>
    )
}

export default Input
