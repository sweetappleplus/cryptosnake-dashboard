/// <reference types="react-scripts" />

import { MetaMaskInpageProvider } from '@metamask/providers'
import { compose } from 'redux'

declare global {
    interface Window {
        ethereum?: MetaMaskInpageProvider
        __REDUX_DEVTOOLS_EXTENSION_COMPOSE__?: typeof compose
    }
}
