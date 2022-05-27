import { Grid, makeStyles } from '@material-ui/core'
import { FC } from 'react'
import { ReactComponent as CopySVG } from 'assets/icons/copy.svg'
import { ReactComponent as LinkSVG } from 'assets/icons/link.svg'
import clsx from 'clsx'

type PropsType = {
    main?: boolean
    name: string
    link: string
}

const useStyles = makeStyles((theme) => ({
    root: {
        margin: '10px 0px',
    },
    title: {
        fontSize: 25,
    },
    link: {
        marginTop: 10,
        borderRadius: 6,
        background: theme.palette.background.paper,
    },
    box: {
        border: '2px solid',
        borderColor: theme.palette.primary.light,
    },
    name: {
        color: theme.palette.text.secondary,
    },
    last: {
        color: '#FDCD00',
    },
}))

const ReferralLink: FC<PropsType> = ({ name, link, main }) => {
    const styles = useStyles()

    return (
        <Grid container direction="column" className={styles.root}>
            <Grid item className={styles.name}>
                {name}
            </Grid>
            <Grid
                item
                container
                direction="row"
                className={clsx(styles.link, main && styles.box)}
            >
                <Grid item xs={2}>
                    <LinkSVG />
                </Grid>
                <Grid item xs={8}>
                    {link}
                </Grid>
                <Grid item xs={2}>
                    <CopySVG />
                </Grid>
            </Grid>
        </Grid>
    )
}

export default ReferralLink
