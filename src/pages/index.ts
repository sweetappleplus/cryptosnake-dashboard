import HomePage from 'pages/main/HomePage'
import ConnectPage from 'pages/auth/ConnectPage'
import LoginPage from 'pages/auth/LoginPage'
import RegistrationPage from 'pages/auth/RegistrationPage'
import { FC, ReactElement } from 'react'
import NotFoundPage from 'pages/NotFoundPage'
import { MainLayout, AuthLayout } from 'layouts'

type RoutesType = {
    path: string
    Page: FC
    name: string
    caseSensitive?: boolean
    Layout: FC<{ children: ReactElement }>
}

const authRoutes: RoutesType[] = [
    {
        path: '/connect',
        Page: ConnectPage,
        name: 'Connect',
        Layout: AuthLayout,
    },
    {
        path: '/registration',
        Page: RegistrationPage,
        name: 'Registration',
        Layout: AuthLayout,
    },
    {
        path: '/login',
        Page: LoginPage,
        name: 'Login',
        Layout: AuthLayout,
    },
]

const mainRoutes: RoutesType[] = [
    {
        path: '/home',
        Page: HomePage,
        name: 'Home',
        Layout: MainLayout,
    },
]

const routes: RoutesType[] = [
    {
        path: '*',
        Page: NotFoundPage,
        name: 'NotFound',
        Layout: MainLayout,
    },
]

const fullRoutes = [...authRoutes, ...mainRoutes, ...routes]

export default fullRoutes
