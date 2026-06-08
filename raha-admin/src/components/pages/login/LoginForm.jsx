import Login from '@/components/pages/login/Login'
import { Logo } from '@/components/logo/Logo'

const LoginForm = () => {
  return (
    <div className='flex w-full flex-col items-center gap-8 rounded-3xl border border-[rgba(255,255,255,0.33)] bg-[linear-gradient(180deg,rgba(255,255,255,0.11)_0%,rgba(204,204,204,0.11)_50%,rgba(255,255,255,0.11)_100%)] p-8 shadow-[0px_4px_60px_#000000,inset_4px_4px_63px_rgba(41,0,58,0.4)] backdrop-blur-[8.5px] md:max-w-[477px]'>
      <Logo width={137} height={120} />

      <div className='flex w-full flex-col gap-4.5'>
        <div className='flex w-full flex-col gap-7 rounded-2xl border border-[#E2E2E2] bg-white p-8'>
          <Login />
        </div>

        <p className='text-center text-[10px] text-white'>
          © {new Date().getFullYear()} Raha All right reserved
        </p>
      </div>
    </div>
  )
}

export default LoginForm
