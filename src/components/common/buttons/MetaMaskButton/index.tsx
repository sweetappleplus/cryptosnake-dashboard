import { Button, makeStyles } from '@material-ui/core'
import React from 'react'
import { ReactComponent as MetamaskSVG } from 'assets/icons/metamask.svg'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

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
    const { t } = useTranslation()
    const styles = useStyles()
    const navigate = useNavigate()

    const handleClick = async () => {
        if (window.ethereum) {
            const accounts = await window.ethereum.request<string[]>({
                method: 'eth_requestAccounts',
            })

            if (accounts && accounts.length) {
                navigate('/login')
            }
        }
    }

    return (
        <Button
            onClick={handleClick}
            className={styles.button}
            endIcon={<MetamaskSVG />}
        >
            {t('BUTTON.CONNECT')}
        </Button>
    )
}

export default MetaMaskButton
