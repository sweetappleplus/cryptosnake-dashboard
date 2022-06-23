import * as createPalette from '@material-ui/core/styles/createPalette';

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
