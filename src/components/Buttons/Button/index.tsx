import { Button as MaterialButton, makeStyles } from '@material-ui/core'
import { FC } from 'react'

type PropsType = {
    text: string
}

const useStyles = makeStyles({
    button: {
        color: 'white',
        background: 'green',
        width: '100%',

        '&:hover': {
            background: '#159b15',
        },
    },
})

const Button: FC<PropsType> = ({ text }) => {
    const styles = useStyles()

    return <MaterialButton className={styles.button}>{text}</MaterialButton>
}

export default Button
