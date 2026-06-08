import Image from 'next/image'

export default function DynamicPlanCard({ cardBgSrc }) {
  if (!cardBgSrc) return null

  const src = cardBgSrc.startsWith('http')
    ? cardBgSrc
    : `${process.env.NEXT_PUBLIC_R2_PUBLIC_URL}${cardBgSrc}`

  return (
    <div className='relative aspect-[103/65] h-auto w-full'>
      <Image
        src={src}
        alt='Card Background'
        width={1500}
        height={1500}
        className='h-full w-full object-cover'
      />
    </div>
  )
}
