import { Grid, makeStyles } from '@material-ui/core'
import clsx from 'clsx'
import { FC, ReactElement } from 'react'

type PropsType = {
    children: ReactElement | (ReactElement | boolean)[]
    layoutClass?: string
}

const useStyles = makeStyles((theme) => ({
    root: {
        minHeight: '100vh',
    },
}))

const CenterLayout: FC<PropsType> = ({ children, layoutClass }) => {
    const styles = useStyles()

    return (
        <Grid
            container
            direction="row"
            justifyContent="center"
            alignItems="center"
            className={clsx(layoutClass, styles.root)}
        >
            {children}
        </Grid>
    )
}

export default CenterLayout
