import { Button, makeStyles } from '@material-ui/core'
import React from 'react'
import { ReactComponent as MetamaskSVG } from 'assets/icons/metamask.svg'

const useStyles = makeStyles((theme) => ({
    button: {
        color: theme.palette.common.black,
        background: theme.palette.common.white,
        '&:hover': {
            background: theme.palette.action.hover,
        },
    },
}))

const MetaMaskButton = () => {
    const styles = useStyles()

    return (
        <Button className={styles.button} endIcon={<MetamaskSVG />}>
            Connect with
        </Button>
    )
}

export default MetaMaskButton
