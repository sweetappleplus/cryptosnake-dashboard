import * as createPalette from '@material-ui/core/styles/createPalette'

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

    type NeutralTextType = {
        neutral_0: string
        neutral_1: string
        neutral_2: string
        neutral_3: string
        neutral_4: string
        neutral_5: string
        neutral_6: string
        neutral_7: string
        neutral_8: string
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
        neutral: NeutralTextType
    }

    interface PaletteOptions {
        button: ButtonType
        chart: ChartType
        snakes: SnakesType
        neutral: NeutralTextType
    }
}
