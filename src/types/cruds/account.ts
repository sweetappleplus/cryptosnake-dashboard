export type PatchAccountType = {
    fullName?: string
    phone?: string
    avatar?: string
    lang: 'en' | 'ru'
}

export type PostRegistrationAccountType = {
    fullName: string
    walletAddress: string
    email: string
    phone: string
    ref?: string
}

export type PostLoginAccountType = {
    value: string
    walletAddress: string
    signature: string
}
