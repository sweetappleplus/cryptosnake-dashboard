import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ThemeProvider } from '@material-ui/styles'
import { theme } from 'lib/theme'
import routes from 'pages'

const App = () => {
    return (
        <BrowserRouter>
            <ThemeProvider theme={theme}>
                <Routes>
                    {routes.map(({ path, Page, name, Layout }) => {
                        return (
                            <Route
                                path={path}
                                element={
                                    <Layout>
                                        <Page />
                                    </Layout>
                                }
                                key={name}
                            />
                        )
                    })}
                </Routes>
            </ThemeProvider>
        </BrowserRouter>
    )
}

export default App
