import { LanguageTypes } from 'types/language'

export type PatchAccountType = {
    fullName?: string
    phone?: string
    avatar?: string
    lang: 'en' | 'ru'
}

export type PostRegistrationAccountType = {
    fullName: string
    walletAddress?: string
    email: string
    phone: string
    ref?: string
}

export type AccountType = {
    id: string
    createDate: string
    updateDate: string
    fullName: string
    blocked: boolean
    lang: LanguageTypes
    walletAddress: string
    email: string
    phone: string
    active: boolean
    referral: {
        uid: string
        name: string
        description: string
        account: string
        id: string
        createDate: string
        updateDate: string
    }
}
