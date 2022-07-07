import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ThemeProvider } from '@material-ui/styles'
import { theme } from 'lib'
import routes from 'pages'
import { Provider } from 'react-redux'
import store from 'store'
import { useTranslation } from 'react-i18next'

// axios.defaults.baseURL = process.env.REACT_APP_PUBLIC_API_REFERRAL_BASE

const App = () => {
    // const {
    //     i18n: { language },
    // } = useTranslation()

    // setupAxios(axios, store, language)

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
