import { Grid, makeStyles } from '@material-ui/core'
import { FC } from 'react'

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
        borderRadius: 10,
        background: theme.palette.background.paper,
    },
}))

const ReferralLink: FC<PropsType> = ({ name, link, main }) => {
    const styles = useStyles()

    return (
        <Grid container direction="column" spacing={1} className={styles.root}>
            <Grid item>{name}</Grid>
            <Grid item className={styles.link}>
                Referral link
            </Grid>
        </Grid>
    )
}

export default ReferralLink
