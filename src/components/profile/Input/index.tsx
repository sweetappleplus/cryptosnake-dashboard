import { FC, ReactElement } from 'react'
import { Grid, makeStyles } from '@material-ui/core'
import Input from 'components/common/inputs/Input'
import { ReactComponent as InformationSVG } from 'assets/icons/information.svg'

type PropsType = {
    startAdornment?: ReactElement
    endAdornment?: ReactElement
    title: string
    placeholder: string
    info?: boolean
}

const useStyles = makeStyles((theme) => ({
    root: {
        margin: '8px 0px',
    },
    input: {
        color: theme.palette.text.primary,
        width: '100%',
        background: theme.palette.secondary.main,
        borderRadius: 5,
        paddingLeft: 15,
    },
    text: {
        color: theme.palette.text.hint,
    },
}))

const ProfileInput: FC<PropsType> = ({
    title,
    placeholder,
    info,
    endAdornment,
}) => {
    const styles = useStyles()

    return (
        <Grid container direction="column" spacing={2} className={styles.root}>
            <Grid
                item
                container
                direction="row"
                alignItems="center"
                spacing={1}
                className={styles.text}
            >
                <Grid item>{title}</Grid>
                {info && (
                    <Grid item>
                        <InformationSVG />
                    </Grid>
                )}
            </Grid>
            <Grid item>
                <Input
                    placeholder={placeholder}
                    className={styles.input}
                    endAdornment={endAdornment}
                />
            </Grid>
        </Grid>
    )
}

export default ProfileInput
