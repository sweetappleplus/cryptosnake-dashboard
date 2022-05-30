import { Box, makeStyles } from '@material-ui/core'
import clsx from 'clsx'
import { FC, ReactElement } from 'react'

type PropsType = {
    children: ReactElement | (ReactElement | boolean)[]
    layoutClass?: string
}

const useStyles = makeStyles((theme) => ({
    root: {
        width: '100%',
        background: theme.palette.background.default,
        borderRadius: 8,
    },
}))

const ContentLayout: FC<PropsType> = ({ children, layoutClass }) => {
    const styles = useStyles()

    return <Box className={clsx(styles.root, layoutClass)}>{children}</Box>
}

export default ContentLayout
