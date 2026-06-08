import { cn } from '@/utils/class-utils'
import ImageWithFallback from '@/components/image/ImageWithFallback'

const ProfileCard = ({
  logo = '',
  name = '',
  fallback,
  maxWidth,
  logoClassName = '',
  menuCollpased,
  logoutOnclick = () => {}
}) => {
  return (
    <div className="flex items-center gap-2 scroll-hide mb-3">
      <>
        <div className="h-12 w-12 rounded-3xl overflow-hidden">
          <ImageWithFallback
            src={logo}
            fallback={fallback}
            isUserFallback={true}
            className={`h-full w-full object-cover rounded-3xl ${logoClassName}`}
            width={50}
            height={50}
            alt="_icon"
          />
        </div>
        <div
          className={cn(
            'flex flex-col gap-[2px]',
            menuCollpased ? 'hidden group-hover/sidebar:flex' : ''
          )}
          style={{ maxWidth }}
        >
          <div>
            <div className="truncate whitespace-nowrap overflow-hidden font-semibold">
              {name}
            </div>

            <div className="flex w-full gap-2">
              <div
                className="text-[#981A4D] text-xs cursor-pointer font-medium"
                onClick={logoutOnclick}
              >
                Logout
              </div>
            </div>
          </div>
        </div>
      </>
    </div>
  )
}
export default ProfileCard
