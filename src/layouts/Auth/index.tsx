// import { makeStyles } from '@material-ui/core'
import { FC, ReactElement } from 'react'

type PropsType = {
    children: ReactElement
}

// const useStyles = makeStyles((theme) => ({
//     root: {
//         background: theme.palette.background.paper,
//         minHeight: '100vh',
//     },
// }))

const AuthLayout: FC<PropsType> = ({ children }) => {
    // const styles = useStyles()

    return children
}

export default AuthLayout
