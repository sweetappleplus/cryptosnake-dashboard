import { Typography as MuiTypography, TypographyProps } from '@material-ui/core'
import clsx from 'clsx'
import { makeStyles } from '@material-ui/styles'

const useStyles = makeStyles(
    () => ({
        title1_bold: {
            fontFamily: 'Inter',
            fontWeight: 700,
            fontSize: '20px',
            lineHeight: '32px',
        },

        title1_medium: {
            fontFamily: 'Inter',
            fontWeight: 500,
            fontSize: '20px',
            lineHeight: '32px',
        },

        base1_semibold: {
            fontFamily: 'Inter',
            fontWeight: 600,
            fontSize: '15px',
            lineHeight: '24px',
        },
        base1_bold: {
            fontFamily: 'Inter',
            fontWeight: 700,
            fontSize: '15px',
            lineHeight: '24px',
        },
        base2: {
            fontFamily: 'Inter',
            fontWeight: 600,
            fontSize: '14px',
            lineHeight: '24px',
        },
        body1_medium: {
            fontFamily: 'Inter',
            fontWeight: 500,
            fontSize: '15px',
            lineHeight: '24px',
        },
        body1_semibold: {
            fontFamily: 'Inter',
            fontWeight: 600,
            fontSize: '15px',
            lineHeight: '24px',
        },
        body2_semibold: {
            fontFamily: 'Inter',
            fontWeight: 600,
            fontSize: '14px',
            lineHeight: '24px',
        },
        caption1: {
            fontFamily: 'Inter',
            fontWeight: 600,
            fontSize: '13px',
            lineHeight: '16px',
        },
        caption1_medium: {
            fontFamily: 'Inter',
            fontWeight: 500,
            fontSize: '13px',
            lineHeight: '16px',
        },
        caption2: {
            fontFamily: 'Inter',
            fontWeight: 700,
            fontSize: 12,
            lineHeight: '16px',
        },
        caption2_medium: {
            fontFamily: 'Inter',
            fontWeight: 500,
            fontSize: '12px',
            lineHeight: '12px',
        },
        button1: {
            fontFamily: 'Inter',
            fontWeight: 800,
            fontSize: '15px',
            lineHeight: '24px',
        },
        button2: {
            fontFamily: 'Inter',
            fontWeight: 800,
            fontSize: '13px',
            lineHeight: '24px',
        },
        breadcrumbs: {
            fontFamily: 'PressStart',
            fontWeight: 400,
            fontSize: '14px',
            lineHeight: '24px',
        },
    }),
    { name: 'generateOtpPopup' }
)
type CustomVariant =
    | 'title1_bold'
    | 'title1_medium'
    | 'base1_semibold'
    | 'base1_bold'
    | 'base2'
    | 'body1_medium'
    | 'body1_semibold'
    | 'body2_semibold'
    | 'caption1'
    | 'caption1_medium'
    | 'caption2'
    | 'caption2_medium'
    | 'button1'
    | 'button2'
    | 'breadcrumbs'

export type Variant =
    | 'h1'
    | 'h2'
    | 'h3'
    | 'h4'
    | 'h5'
    | 'h6'
    | 'subtitle1'
    | 'subtitle2'
    | 'body1'
    | 'body2'
    | 'caption'
    | 'button'
    | 'overline'

interface Props extends Omit<TypographyProps, 'variant'> {
    variant: Variant | CustomVariant
}
//Custom Typography with  extra variants
const Typography = ({ variant, className, ...props }: Props) => {
    const classes = useStyles()
    const isCustom = Object.keys(classes).indexOf(variant) > -1

    return (
        <MuiTypography
            component="span"
            className={
                isCustom
                    ? clsx(classes[variant as CustomVariant], className)
                    : className
            }
            variant={isCustom ? 'body1' : (variant as Variant)}
            {...props}
        />
    )
}

export default Typography
