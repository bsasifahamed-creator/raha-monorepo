import { cn } from '@/utils/class-utils'
import { Loader } from '../Icons'

const ButtonLoader = ({ className, width = 20, height = 20 }) => {
  return (
    <Loader
      width={width}
      height={height}
      className={cn('h-5 w-5 animate-spin', className)}
    />
  )
}

export default ButtonLoader
