import { FC } from 'react'
import { ReactComponent as TokenSVG } from 'assets/icons/SNK.svg'
import { Box, makeStyles } from '@material-ui/core'
import Language from 'components/common/Language'

const useStyles = makeStyles({
    token: {
        position: 'absolute',
        top: 15,
        left: 30,
    },
    language: {
        position: 'absolute',
        top: 15,
        right: 30,
    },
})

const AuthHeader: FC = () => {
    const styles = useStyles()

    return (
        <>
            <TokenSVG className={styles.token} />
            <Box component="span" className={styles.language}>
                <Language />
            </Box>
        </>
    )
}

export default AuthHeader
