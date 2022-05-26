import { FC } from 'react'
import { Avatar, Grid, makeStyles } from '@material-ui/core'
import Button from 'components/common/buttons/Button'
import { useTranslation } from 'react-i18next'

const useStyles = makeStyles((theme) => ({
    avatar: {
        width: '60px',
        height: '60px',
    },
    upload: {
        marginLeft: '20px',
        marginRight: '10px',
    },
    delete: {
        background: theme.palette.secondary.main,
    },
}))

const ProfileMenu: FC = () => {
    const { t } = useTranslation()
    const styles = useStyles()

    return (
        <Grid container direction="row" alignItems="center">
            <Grid item>
                <Avatar className={styles.avatar} />
            </Grid>
            <Grid item className={styles.upload}>
                <Button text={t('BUTTON.UPLOAD')} />
            </Grid>
            <Grid item>
                <Button text={t('BUTTON.DELETE')} className={styles.delete} />
            </Grid>
        </Grid>
    )
}

export default ProfileMenu
