import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ThemeProvider } from '@material-ui/styles'
import { theme } from 'lib/theme'
import { authorizedRoutes, unauthorizedRoutes } from 'pages'
import Layout from 'components/Layouts'

const App = () => {
    const isAuth = false

    return (
        <BrowserRouter>
            <ThemeProvider theme={theme}>
                <Routes>
                    {(isAuth ? authorizedRoutes : unauthorizedRoutes).map(
                        ({ path, Component, name }) => {
                            return (
                                <Route
                                    path={path}
                                    element={
                                        isAuth ? (
                                            <Layout>
                                                <Component />
                                            </Layout>
                                        ) : (
                                            <Component />
                                        )
                                    }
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
