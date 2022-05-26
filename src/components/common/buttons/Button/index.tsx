import { Button as MaterialButton, makeStyles } from '@material-ui/core'
import { FC } from 'react'

type PropsType = {
    className?: string
    text: string
}

const useStyles = makeStyles((theme) => ({
    button: {
        color: 'white',
        background: theme.palette.primary.dark,
        width: '100%',

        '&:hover': {
            background: '#159b15',
        },
    },
}))

const Button: FC<PropsType> = ({ text, className }) => {
    const styles = useStyles()

    return (
        <MaterialButton className={className || styles.button}>
            {text}
        </MaterialButton>
    )
}

export default Button
