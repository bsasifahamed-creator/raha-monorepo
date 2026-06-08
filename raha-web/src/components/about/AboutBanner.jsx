import InnerPageBanner from '../common/InnerPageBanner'
export default function AboutBanner() {
  return (
    <InnerPageBanner
      badgeText='About Raha' // {<WalletLabelChange />}
      heading='Steer your life your way'
      description='Unlock 360 experience of care, wellness, and lifestyle with one wallet.'
      backgroundImage='/assets/images/about/about-banner-bg.webp'
    />
  )
}
