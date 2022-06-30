import { InputsDataType, InputsType } from 'types/form'
import { TFunction } from 'react-i18next'

export const getInputsType = (t: TFunction): InputsType<InputsDataType> => {
    return {
        email: {
            name: 'email',
            placeholder: t('INPUT.EMAIL'),
            type: 'email',
            isRequired: true,
        },
        phone: {
            name: 'phone',
            placeholder: t('INPUT.PHONE'),
            type: 'tel',
            isRequired: true,
        },
        fullName: {
            name: 'fullName',
            placeholder: t('INPUT.FULLNAME'),
            type: 'text',
            isRequired: true,
        },
    }
}
