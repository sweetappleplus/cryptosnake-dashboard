import { Grid, makeStyles } from '@material-ui/core'
import clsx from 'clsx'
import { FC, ReactElement } from 'react'

type PropsType = {
    children: ReactElement | (ReactElement | boolean)[]
    className?: string
}

const useStyles = makeStyles((theme) => ({
    root: {
        minHeight: '100vh',
    },
}))

const CenterLayout: FC<PropsType> = ({ children, className }) => {
    const styles = useStyles()

    return (
        <Grid
            container
            direction="row"
            justifyContent="center"
            alignItems="center"
            className={clsx(className, styles.root)}
        >
            {children}
        </Grid>
    )
}

export default CenterLayout
