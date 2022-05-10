import { createTheme } from '@material-ui/core'

export const theme = createTheme({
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
        },
        background: {
            default: '#161515',
            paper: '#000000',
        },
    },
})
