import SideBar from '@/components/layout/sidebar/SideBar'
import AppInitializer from '@/components/layout/AppInitializer'

const Layout = ({ children }) => {
  return (
    <AppInitializer>
      <section className='flex h-screen w-full bg-[#F7F8FA] p-2.5 ps-0'>
        <SideBar />

        <main className='shadow-card layout-content-background h-full grow overflow-y-auto rounded-2xl border border-[#F0F2F5]'>
          {children}
        </main>
      </section>
    </AppInitializer>
  )
}

export default Layout
