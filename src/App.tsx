import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ThemeProvider } from '@material-ui/styles'
import { theme } from 'lib'
import routes from 'pages'
import { Provider } from 'react-redux'
import store from 'store'
import 'i18n'

const App = () => {
    return (
        <BrowserRouter>
            <Provider store={store}>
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
            </Provider>
        </BrowserRouter>
    )
}

export default App
