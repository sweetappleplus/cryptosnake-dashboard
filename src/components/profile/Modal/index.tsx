import { FC } from 'react'
import CenterLayout from 'components/common/layouts/CenterLayout'
import { Avatar, Grid, makeStyles } from '@material-ui/core'
import { ProfileHeader } from 'components/profile'
import { ReactComponent as CopySVG } from 'assets/icons/copy.svg'
import Button from 'components/common/buttons/Button'
import { useTranslation } from 'react-i18next'
import ProfileInput from 'components/common/inputs/ProfileInput'

type PropsType = {
    onClose: (isEdit: boolean) => void
}

const useStyles = makeStyles((theme) => ({
    root: {
        zIndex: 1,
        position: 'absolute',
        left: 0,
        top: 0,
        background: theme.palette.background.paper,
    },
    title: {
        color: theme.palette.text.primary,
        fontSize: '25px',
    },
    main: {
        padding: '15px 30px',
        background: theme.palette.background.default,
    },
    box: {
        padding: 10,
        display: 'flex',
        justifyContent: 'end',
    },
    button: {
        width: '30%',
    },
    menu: {
        margin: '10px 0px',
    },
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

        '&:hover': {
            background: theme.palette.background.paper,
        },
    },
}))

const ProfileModal: FC<PropsType> = ({ onClose }) => {
    const { t } = useTranslation()
    const styles = useStyles()

    return (
        <CenterLayout layoutClass={styles.root}>
            <Grid>
                <ProfileHeader onClose={onClose} />
                <Grid container direction="column" className={styles.main}>
                    <Grid item className={styles.title}>
                        {t('PROFILE.TITLE')}
                    </Grid>
                    <Grid item className={styles.menu}>
                        <Grid container direction="row" alignItems="center">
                            <Grid item>
                                <Avatar className={styles.avatar} />
                            </Grid>
                            <Grid item className={styles.upload}>
                                <Button text={t('BUTTON.UPLOAD')} />
                            </Grid>
                            <Grid item>
                                <Button
                                    text={t('BUTTON.DELETE')}
                                    buttonClass={styles.delete}
                                />
                            </Grid>
                        </Grid>
                    </Grid>
                    <Grid container direction="row" spacing={2}>
                        <Grid item>
                            <ProfileInput
                                title={t('PROFILE.NAME')}
                                placeholder={t('INPUT.NAME')}
                            />
                        </Grid>
                        <Grid item>
                            <ProfileInput
                                title={t('PROFILE.PHONE')}
                                placeholder={t('INPUT.PHONE')}
                            />
                        </Grid>
                    </Grid>
                    <ProfileInput
                        title={t('PROFILE.EMAIL')}
                        placeholder={t('INPUT.EMAIL')}
                        info
                    />
                    <ProfileInput
                        disabled
                        title={t('PROFILE.WALLET')}
                        placeholder="0xBa1175C58e66D970469Dd4d587112bfBdd2b834B"
                        info
                        endAdornment={<CopySVG />}
                    />
                    <Grid className={styles.box}>
                        <Button
                            text={t('BUTTOM.SAVE')}
                            buttonClass={styles.button}
                        />
                    </Grid>
                </Grid>
            </Grid>
        </CenterLayout>
    )
}

export default ProfileModal
