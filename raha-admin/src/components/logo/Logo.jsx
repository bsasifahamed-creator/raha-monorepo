import Link from 'next/link'
import Image from 'next/image'
import { cn } from '@/utils/class-utils'

export const Logo = ({ className }) => {
  return (
    <div className='flex'>
      {/* <div>
        <Image
          className={cn(className)}
          alt='logo'
          width={55}
          height={69}
          src={'/images/logo/LoginLogo.png'}
        />
      </div> */}

      <div className='flex items-center justify-center'>
        <Image
          className={cn(className)}
          alt='logo'
          width={212}
          height={28}
          src={'/images/logo/login-logo.png'}
        />
      </div>
    </div>
  )
}

export const SideBarLogo = ({ hideText, className }) => {
  return (
    <div className='flex'>
      <div className={hideText ? 'flex items-center justify-center' : 'hidden'}>
        <Image
          className={cn(className)}
          alt='logo'
          width={39}
          height={48}
          src={'/images/logo/Raha-logo-short.png'}
        />
      </div>

      <div className={hideText ? 'hidden' : 'flex items-center justify-center'}>
        <Link href={'/dashboard'}>
          <Image
            className={cn(className)}
            alt='logo'
            width={130}
            height={20}
            src={'/images/logo/Raha-logo.png'}
          />
        </Link>
      </div>
    </div>
  )
}
