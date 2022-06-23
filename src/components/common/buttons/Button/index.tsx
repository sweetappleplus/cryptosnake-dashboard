import { Button as MaterialButton, makeStyles } from '@material-ui/core'
import clsx from 'clsx'
import { FC, ReactNode } from 'react'

type PropsType = {
    buttonClass?: string
    text: ReactNode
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

const Button: FC<PropsType> = ({ text, buttonClass }) => {
    const styles = useStyles()

    return (
        <MaterialButton className={clsx(buttonClass, styles.button)}>
            {text}
        </MaterialButton>
    )
}

export default Button
