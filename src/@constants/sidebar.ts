import { ReactComponent as HomeSVG } from 'assets/icons/sidebar/home.svg'
import { ReactComponent as StatisticsSVG } from 'assets/icons/sidebar/statistics.svg'
import { ReactComponent as WalletSVG } from 'assets/icons/sidebar/wallet.svg'
import { ReactComponent as TasksSVG } from 'assets/icons/sidebar/tasks.svg'
import { ReactComponent as DaoSVG } from 'assets/icons/sidebar/DAO.svg'
import { FC } from 'react'

export type SidebarMenuType = {
    text: string
    Icon: FC
}

export const sidebarMenu: SidebarMenuType[] = [
    { text: 'Home', Icon: HomeSVG },
    { text: 'Referral statistics', Icon: StatisticsSVG },
    { text: 'Wallet', Icon: WalletSVG },
    { text: 'Tasks', Icon: TasksSVG },
    { text: 'DAO', Icon: DaoSVG },
]
