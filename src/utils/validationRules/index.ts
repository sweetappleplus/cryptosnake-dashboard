import * as Yup from 'yup'
import { TFunction } from 'react-i18next'

export const getValidationRules = (t: TFunction) => ({
    fullName: Yup.string().required(t('ERROR.ISREQUIRED')),
    email: Yup.string().email().required(t('ERROR.ISREQUIRED')),
    phone: Yup.string()
        .required(t('ERROR.ISREQUIRED'))
        .min(5, t('ERROR.MIN_COUNT', { minValue: '5' }))
        .max(13, t('ERROR.MAX_COUNT', { maxValue: '13' }))
        .matches(
            /^\s*(?:\+?(\d{1,3}))?([-. (]*(\d{3})[-. )]*)?((\d{3})[-. ]*(\d{2,4})(?:[-.x ]*(\d+))?)\s*$/gm,
            `${t('ERROR.PHONE_NUMBER_IS_INVALID')}`
        ),
})
