import { Button, makeStyles } from '@material-ui/core'
import React from 'react'
import { ReactComponent as MetamaskSVG } from 'assets/icons/metamask.svg'
import { useTranslation } from 'react-i18next'
import {
    fetchPostLoginAccount,
    fetchPostNonceAccount,
} from 'cruds/account/account.crud'
import { AxiosResponse } from 'axios'
import { useNavigate } from 'react-router-dom'
import { ethers } from 'ethers'

const useStyles = makeStyles((theme) => ({
    button: {
        color: theme.palette.common.black,
        background: theme.palette.common.white,
        '&:hover': {
            background: theme.palette.action.hover,
        },
    },
}))

// type NonceType = {
//     createDate: string
//     id: string
//     lang: 'en' | 'ru'
//     message: { title: string; value: string }
//     updateDate: string
//     value: string
//     walletAddress: string
// }

type SignMessageType =
    | {
          address: string
          signature: string
          message: string
      }
    | undefined

const MetaMaskButton = () => {
    const { t } = useTranslation()
    const styles = useStyles()
    const navigate = useNavigate()

    // @ts-ignore
    const signMessage: (message: string) => Promise<SignMessageType> = async (
        message
    ) => {
        try {
            if (!window.ethereum)
                throw new Error('No crypto wallet found. Please install it.')

            // @ts-ignore
            const provider = new ethers.providers.Web3Provider(window.ethereum)
            const signer = provider.getSigner()
            const signature = await signer.signMessage(message)
            const address = await signer.getAddress()

            return {
                message,
                signature,
                address,
            }
        } catch (err) {
            console.error('err', err)
        }
    }

    const handleClick = async () => {
        if (window.ethereum) {
            const accounts = await window.ethereum.request<string[]>({
                method: 'eth_requestAccounts',
            })

            if (accounts) {
                try {
                    const nonceData: AxiosResponse =
                        await fetchPostNonceAccount(accounts[0])

                    console.log('nonceData', nonceData)
                    console.log('accounts', accounts)

                    const { walletAddress, message, value } = nonceData?.data

                    const signData = await signMessage(message?.title)
                    console.log('signData', signData)

                    message?.value
                        ? await fetchPostLoginAccount({
                              walletAddress: walletAddress,
                              value: value,
                              signature: signData?.signature,
                          })
                        : navigate('/registration')
                } catch (error) {
                    console.error(error)
                }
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
