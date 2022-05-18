import HomePage from 'pages/auth/HomePage'
import ConnectPage from 'pages/unauth/ConnectPage'
import LoginPage from 'pages/unauth/LoginPage'
import RegistrationPage from 'pages/unauth/RegistrationPage'
import { FC } from 'react'

type RoutesType = {
    path: string
    Component: FC
    name: string
    caseSensitive?: boolean
}

export const unauthorizedRoutes: RoutesType[] = [
    {
        path: '/',
        Component: ConnectPage,
        name: 'Connectpage',
    },
    {
        path: '/registration',
        Component: RegistrationPage,
        name: 'RegistrationPage',
    },
    {
        path: '/login',
        Component: LoginPage,
        name: 'LoginPage',
    },
]

export const authorizedRoutes: RoutesType[] = [
    {
        path: '/home',
        Component: HomePage,
        name: 'HomePage',
    },
]
