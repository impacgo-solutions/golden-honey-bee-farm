import { Seo, orgLd } from '@/lib/seo'
import { brand } from '@/content/brand'
import { useSectionLabels } from '@/hooks/useSectionLabels'
import { HeroGold } from '@/components/sections/HeroGold'
import { HoneyDrip } from '@/components/sections/HoneyDrip'
import { FeatureHex, FounderHex, GiftBanner, HiveToHome, MonthBand, ReviewCards, ShopPreview, TrustRow } from '@/components/sections/HomeSections'
import { JournalTeaser } from '@/components/sections/Journal'

export default function Home() {
  useSectionLabels()
  return (
    <>
      <Seo
        path="/"
        jsonLd={[
          orgLd,
          { '@context': 'https://schema.org', '@type': 'WebSite', name: brand.name, url: brand.siteUrl },
        ]}
      />
      <HeroGold />
      <HoneyDrip />
      <FeatureHex />
      <TrustRow />
      <ShopPreview />
      <MonthBand />
      <HiveToHome />
      <FounderHex />
      <GiftBanner />
      <ReviewCards />
      <JournalTeaser />
    </>
  )
}
