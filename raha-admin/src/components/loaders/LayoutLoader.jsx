import PageLoaderIcon from '../Icons/PageLoaderIcon'

const LayoutLoader = ({ loaingText = 'Loading Data...' }) => {
  return (
    <div className="h-screen w-screen bg-white flex items-center justify-center flex-col gap-2 fixed top-0 left-0">
      <PageLoaderIcon className={'animate-spin text-primary'} />
      <span className='text-sm font-medium'>{loaingText}</span>
    </div>
  )
}

export default LayoutLoader
