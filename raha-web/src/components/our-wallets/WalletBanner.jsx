import InnerPageBanner from '../common/InnerPageBanner'
import WalletLabelChange from '../layout/WalletLabelChange'
export default function WalletBanner() {
  return (
    <InnerPageBanner
      badgeText={<WalletLabelChange />}
      heading='Explore Your Card Benefits'
      description='Discover the exclusive rewards, discounts, and privileges your card unlocks. From healthcare savings to lifestyle perks, see how each plan is designed to give you more value with every visit.'
      backgroundImage='/assets/images/wallet-page/wallet-banner-bg.webp'
    />
  )
}
