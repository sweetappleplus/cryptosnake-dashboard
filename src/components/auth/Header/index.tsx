import { FC } from 'react'
import { ReactComponent as TokenSVG } from 'assets/icons/SNK.svg'
import { ReactComponent as LanguageSVG } from 'assets/icons/language.svg'
import { makeStyles } from '@material-ui/core'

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

const Header: FC = () => {
    const styles = useStyles()

    return (
        <>
            <TokenSVG className={styles.token} />
            <LanguageSVG className={styles.language} />
        </>
    )
}

export default Header
