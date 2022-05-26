import { FC } from 'react'
import { Grid, makeStyles } from '@material-ui/core'
import Input from 'components/common/inputs/Input'
import { ReactComponent as InformationSVG } from 'assets/icons/information.svg'

type PropsType = {
    title: string
    placeholder: string
    info?: boolean
}

const useStyles = makeStyles((theme) => ({
    root: {
        zIndex: 1,
        position: 'absolute',
        left: 0,
        top: 0,
        minHeight: '100%',
        minWidth: '100%',
    },
    input: {
        color: theme.palette.text.primary,
        width: '100%',
        background: '#2D3033',
        borderRadius: 8,
        paddingLeft: 15,
    },
    text: {
        color: theme.palette.text.hint,
    },
}))

const ProfileInput: FC<PropsType> = ({ title, placeholder, info }) => {
    const styles = useStyles()

    return (
        <Grid direction="column">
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
                <Input placeholder={placeholder} className={styles.input} />
            </Grid>
        </Grid>
    )
}

export default ProfileInput
