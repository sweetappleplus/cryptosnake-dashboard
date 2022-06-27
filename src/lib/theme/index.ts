import { createTheme } from '@material-ui/core'

export const theme = createTheme({
    typography: {
        fontFamily: ['Inter', 'PressStart'].join(','),
        h1: {
            fontFamily: 'Inter',
            fontWeight: 600,
            fontSize: 64,
            lineHeight: '64px',
        },
        h2: {
            fontFamily: 'Inter',
            fontWeight: 600,
            fontSize: 40,
            lineHeight: '40px',
        },
        h3: {
            fontFamily: 'Inter',
            fontWeight: 600,
            fontSize: 40,
            lineHeight: '48px',
        },
        h4: {
            fontFamily: 'Inter',
            fontWeight: 700,
            fontSize: 32,
            lineHeight: '40px',
        },
        h5: {
            fontFamily: 'Inter',
            fontWeight: 700,
            fontSize: 24,
            lineHeight: '32px',
        },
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
            light: '#FDCD00',
            main: '#08A848',
        },
        neutral: {
            neutral_0: '#FFFFFF',
            neutral_1: '#FCFCFC',
            neutral_2: '#F4F4F4',
            neutral_3: '#D3D3D3',
            neutral_4: '#6F767E',
            neutral_5: '#33383F',
            neutral_6: '#1E272F',
            neutral_7: '#0F151A',
            neutral_8: '#080D12',
        },
        button: {
            green: '#038B3E',
            red: '#B51C1C',
        },
        warning: {
            light: '#7FF589',
            main: '#FF6A55',
        },
        chart: {
            pink: '#EF466F',
            yellow: '#F2CF66',
            green: '#36D96F',
            blue: '#49D3F2',
            violet: '#9757D7',
            red: '#FF6838',
        },
        snakes: {
            lilac: '#AF91FF',
            pink: '#FF8BE6',
            blue: '#91DEFF',
            yellow: '#FFD37E',
            turquoise: '#7CF3C2',
            violet: '#91A9FF',
            orange: '#FFAD7E',
            green: '#ADFF91',
            red: '#F37C7C',
        },
    },
})
