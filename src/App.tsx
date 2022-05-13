import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ThemeProvider } from '@material-ui/styles'
import { theme } from 'lib/theme'
import { authorizedRoutes, unauthorizedRoutes } from 'pages'

const App = () => {
    return (
        <BrowserRouter>
            <ThemeProvider theme={theme}>
                <Routes>
                    {(false ? authorizedRoutes : unauthorizedRoutes).map(
                        ({ path, Component, name }) => {
                            return (
                                <Route
                                    path={path}
                                    element={<Component />}
                                    key={name}
                                />
                            )
                        }
                    )}
                </Routes>
            </ThemeProvider>
        </BrowserRouter>
    )
}

export default App
