import React from 'react'

export type InputsDataType = {
    endAdornment?: React.ReactNode
    name: string
    placeholder?: string
    type: 'text' | 'phone' | 'email' | 'tel'
    isRequired?: boolean
    initValue?: string
    startAdornment?: React.ReactNode
    inputClass?: string
    disabled?: boolean
}

export type InputsType<T> = {
    [key: string]: T
}
