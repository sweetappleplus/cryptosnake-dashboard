import { Grid } from '@material-ui/core'
import { FC, ReactElement } from 'react'

type PropsType = {
    children: ReactElement | (ReactElement | boolean)[]
}

const CenterLayout: FC<PropsType> = ({ children }) => {
    return (
        <Grid
            container
            direction="row"
            justifyContent="center"
            alignItems="center"
            style={{ minHeight: '100vh' }}
        >
            {children}
        </Grid>
    )
}

export default CenterLayout
