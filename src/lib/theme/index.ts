import { createTheme } from '@material-ui/core'

export const theme = createTheme({
    typography: {
        button: {
            textTransform: 'none',
        },
    },
    breakpoints: {
        values: {
            xs: 320,
            sm: 480,
            md: 768,
            lg: 992,
            xl: 1200,
        },
    },
    palette: {
        common: {
            white: '#ffffff',
            black: '#000000',
        },
        action: {
            hover: '#808080',
        },
        text: {
            primary: '#ffffff',
            secondary: '#808080',
            hint: '#D3D3D3',
        },
        background: {
            default: '#080D12',
            paper: '#000000',
        },
        primary: {
            light: '#36D96F',
            main: '#7fff00',
            dark: '#08A848',
        },
        secondary: {
            main: '#1E272F',
        },
    },
})
