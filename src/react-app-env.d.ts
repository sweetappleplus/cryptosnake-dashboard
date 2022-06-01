/// <reference types="react-scripts" />

import { MetaMaskInpageProvider } from '@metamask/providers'
import { compose } from 'redux'

declare global {
    interface Window {
        ethereum?: MetaMaskInpageProvider
        __REDUX_DEVTOOLS_EXTENSION_COMPOSE__?: typeof compose
    }
}

declare module '@material-ui/core/styles/createPalette' {
    type ButtonType = {
        green: string
        red: string
    }

    type ChartType = {
        pink: string
        yellow: string
        green: string
        blue: string
        violet: string
        red: string
    }

    type SnakesType = {
        lilac: string
        pink: string
        blue: string
        yellow: string
        turquoise: string
        violet: string
        orange: string
        green: string
        red: string
    }

    interface Palette {
        button: ButtonType
        chart: ChartType
        snakes: SnakesType
    }

    interface PaletteOptions {
        button: ButtonType
        chart: ChartType
        snakes: SnakesType
    }
}
