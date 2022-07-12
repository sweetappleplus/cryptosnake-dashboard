import { Button, makeStyles } from '@material-ui/core'
import React, { useEffect, useState } from 'react'
import { ReactComponent as MetamaskSVG } from 'assets/icons/metamask.svg'
import { useTranslation } from 'react-i18next'
import { postNonceAccount } from 'cruds/account/account.crud'
import { AxiosResponse } from 'axios'
import Web3 from 'web3'
import { useDispatch } from 'react-redux'
import { loginAsync } from 'store/auth/login/actions'
import { localStorageService, redirect } from 'utils'
import { ErrorsType } from 'types/store/errorsType'
import { ERRORS_ACCOUNT_NOT_FOUND } from '@constants/errors'

const useStyles = makeStyles((theme) => ({
    button: {
        color: theme.palette.common.black,
        background: theme.palette.common.white,
        '&:hover': {
            background: theme.palette.action.hover,
        },
    },
}))

const NONCE_MESSAGE_NAME = 'Crypto snake referral auth sign'

const MetaMaskButton = () => {
    const { t } = useTranslation()
    const styles = useStyles()
    const dispatch = useDispatch()

    const web3 = new Web3(Web3.givenProvider)
    const [signature, setSignature] = useState('')
    const [loginData, setLoginData] = useState({
        value: '',
        walletAddress: '',
    })

    // @ts-ignore
    const signMessage = async (
        message: string,
        value: string,
        from: string
    ) => {
        const msgParams = JSON.stringify({
            domain: {
                //todo 56 on Mainnet
                //97 for Testnet
                chainId: 97,
                name: NONCE_MESSAGE_NAME,
                version: '1',
            },
            message: {
                title: message,
                value: value,
            },
            primaryType: 'Auth',
            types: {
                EIP712Domain: [
                    { name: 'name', type: 'string' },
                    { name: 'version', type: 'string' },
                    { name: 'chainId', type: 'uint256' },
                ],
                Auth: [
                    { name: 'title', type: 'string' },
                    { name: 'value', type: 'string' },
                ],
            },
        })

        const params = [from, msgParams]
        const method = 'eth_signTypedData_v4'

        // @ts-ignore
        web3?.currentProvider?.sendAsync(
            {
                method,
                params,
                from,
            },
            function (
                err: any,
                result: { error: { message: string }; result: string }
            ) {
                if (err) return console.dir(err)

                if (result.error) return console.error('ERROR', result)
                setSignature(result.result)
            }
        )
        return signature
    }

    const handleClick = async () => {
        if (window.ethereum) {
            const accounts = await window.ethereum.request<string[]>({
                method: 'eth_requestAccounts',
            })

            if (accounts) {
                localStorageService.walletAddress.set(accounts[0] as string)
                try {
                    const nonceData: AxiosResponse = await postNonceAccount(
                        accounts[0] as string
                    )

                    const { walletAddress, message, value } = nonceData?.data

                    await signMessage(
                        message?.title,
                        value,
                        accounts[0] as string
                    )
                    setLoginData({ value, walletAddress })
                } catch (error) {
                    const errorMessage = (error as ErrorsType).response?.data
                        ?.message
                    debugger

                    errorMessage === ERRORS_ACCOUNT_NOT_FOUND &&
                        redirect('/registration')
                    console.error(error)
                }
            }
        }
    }

    useEffect(() => {
        if (loginData?.value && signature) {
            localStorageService.signature.set(signature)
            dispatch(
                loginAsync({
                    value: loginData.value,
                    walletAddress: loginData.walletAddress,
                    signature,
                })
            )
        }
    }, [signature, loginData, dispatch])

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
