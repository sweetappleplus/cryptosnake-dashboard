import React, { memo, FC, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { useForm } from 'react-hook-form'
import { Input } from 'components/common/inputs'
import { Button } from 'components/common/buttons'
import Typography from 'components/common/Typography'
import { makeStyles } from '@material-ui/styles'
import { InputsDataType, InputsType } from 'types/form'
import clsx from 'clsx'
import * as Yup from 'yup'
import { getValidationRules } from 'utils'
import { yupResolver } from '@hookform/resolvers/yup'

const useStyles = makeStyles(
    () => ({
        form: {
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            width: '100%',
        },

        input: {
            width: '100%',
            marginBottom: 15,
        },

        button: {
            minWidth: '18rem',
            margin: '1rem 0 0 0',
        },

        message: {
            padding: '10px 20px 0 20px',
        },
    }),
    { name: 'formBLock' }
)

type InitialValuesType = {
    [key: keyof InputsType<InputsDataType>]: string
}

type ButtonsType = {
    text?: string
    className: string
    disabled: boolean
}

type FormPropsType<T> = {
    formId: string
    onSubmit: (data: any) => void
    initialValues?: InitialValuesType | {}
    inputsData: T[]
    withoutButton?: boolean
    buttonProps?: ButtonsType
    loading?: boolean
    className?: string
    error?: string
}

const FormBlock: FC<FormPropsType<InputsDataType>> = memo((props) => {
    const {
        formId = '',
        onSubmit,
        inputsData = [],
        initialValues = {},
        withoutButton = false,
        buttonProps,
        className = '',
        loading = false,
        error = '',
    } = props
    const {
        t,
        i18n: { language },
    } = useTranslation()

    const styles = useStyles()

    const helperValidationRules = useMemo(
        () => getValidationRules(t),
        [inputsData, language]
    )

    // auto validations rules for from
    const formValidationRules = useMemo(
        () =>
            inputsData.reduce(
                (acc: InitialValuesType, currentValue): object => {
                    const validationRule =
                        // @ts-ignore
                        helperValidationRules[currentValue?.name]

                    if (validationRule) {
                        acc[currentValue?.name] = validationRule
                    }

                    return acc
                },
                {}
            ),
        [helperValidationRules, language]
    )

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<InputsType<InputsDataType>>({
        mode: 'all',
        resolver: yupResolver(
            Yup.object().shape({
                ...formValidationRules,
            })
        ),
        defaultValues: initialValues,
    })

    return (
        <form
            id={formId}
            onSubmit={handleSubmit(onSubmit)}
            autoComplete="off"
            className={clsx(styles.form, className)}
            noValidate={true}
        >
            {inputsData.map((inputData, i) => (
                <Input
                    key={`input_${formId}_${i}`}
                    {...inputData}
                    // @ts-ignore
                    {...register(inputData.name)}
                    error={!!errors[inputData.name]}
                    errorMessage={errors[inputData.name]?.message}
                />
            ))}

            {error && (
                <Typography
                    variant={'caption2_medium'}
                    color={'error'}
                    className={styles.message}
                >
                    {error}
                </Typography>
            )}
            {!withoutButton && (
                <Button
                    type="submit"
                    loading={loading}
                    text={
                        buttonProps?.text || (
                            <Typography variant={'button1'}>
                                {t('BUTTON.PROCEED')}
                            </Typography>
                        )
                    }
                />
            )}
        </form>
    )
})

export default FormBlock
