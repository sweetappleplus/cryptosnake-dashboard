import React, { useEffect } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ThemeProvider } from '@material-ui/styles'
import { theme } from 'lib'
import routes from 'pages'
import { Provider, useDispatch, useSelector } from 'react-redux'
import store from 'store'
import { useTranslation } from 'react-i18next'
import { setupAxios } from 'lib/axios'
import axios from 'axios'

const App = () => {
    const {
        i18n: { language },
    } = useTranslation()
    setupAxios(axios, store, language)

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
