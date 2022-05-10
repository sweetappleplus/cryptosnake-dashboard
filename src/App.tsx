import ConnectPage from 'pages/ConnectPage'
import LoginPage from 'pages/LoginPage'
import RegistrationPage from 'pages/RegistrationPage'
import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ThemeProvider } from '@material-ui/styles'
import { theme } from 'lib/theme'

const App = () => {
    return (
        <BrowserRouter>
            <ThemeProvider theme={theme}>
                <Routes>
                    <Route path="/" element={<ConnectPage />} />
                    <Route path="/connect" element={<ConnectPage />} />
                    <Route
                        path="/registration"
                        element={<RegistrationPage />}
                    />
                    <Route path="/login" element={<LoginPage />} />
                </Routes>
            </ThemeProvider>
        </BrowserRouter>
    )
}

export default App
