import { cn } from '@/utils/class-utils'

const Form = ({ noValidate = true, className, onSubmit, children }) => {
  return (
    <form
      onSubmit={onSubmit}
      noValidate={noValidate}
      className={cn('flex flex-col gap-4.5', className)}
    >
      {children}
    </form>
  )
}

export default Form
