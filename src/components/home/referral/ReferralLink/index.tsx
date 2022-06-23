import { Grid, makeStyles } from '@material-ui/core'
import { FC } from 'react'
import { ReactComponent as CopySVG } from 'assets/icons/copy.svg'
import { ReactComponent as LinkSVG } from 'assets/icons/link.svg'
import clsx from 'clsx'
import Typography from 'components/common/Typography'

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
    box: {
        marginTop: 10,
        borderRadius: 6,
        background: theme.palette.background.paper,
    },
    mainBox: {
        border: '2px solid',
        borderColor: theme.palette.primary.main,
    },
    name: {
        color: theme.palette.text.secondary,
    },
    mainName: {
        color: theme.palette.primary.light,
    },
    link: {
        padding: 10,
    },
    protocol: {
        fontSize: 12,
        color: theme.palette.text.secondary,
    },
    addres: {
        fontSize: 12,
        color: theme.palette.text.primary,
    },
    mainAddres: {
        color: theme.palette.primary.main,
    },
    icon: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
    },
}))

const ReferralLink: FC<PropsType> = ({ name, link, main }) => {
    const styles = useStyles()
    const source = link.match(/^(https?:\/\/)(.*)/) || link.split(':')

    return (
        <Grid container direction="column" className={styles.root}>
            <Grid item className={clsx(styles.name, main && styles.mainName)}>
                <Typography variant={'caption1'}> {name}</Typography>
            </Grid>
            <Grid
                item
                container
                direction="row"
                alignItems="center"
                className={clsx(styles.box, main && styles.mainBox)}
            >
                <Grid item xs={2} className={styles.icon}>
                    <LinkSVG />
                </Grid>
                <Grid container item direction="row" xs={8}>
                    <Grid item className={styles.protocol}>
                        <Typography variant={'base1_semibold'}>
                            {source[1]}
                        </Typography>
                    </Grid>
                    <Grid
                        item
                        className={clsx(
                            styles.addres,
                            main && styles.mainAddres
                        )}
                    >
                        <Typography variant={'base1_semibold'}>
                            {source[2]}
                        </Typography>
                    </Grid>
                </Grid>
                <Grid item xs={2} className={styles.icon}>
                    <CopySVG />
                </Grid>
            </Grid>
        </Grid>
    )
}

export default ReferralLink
