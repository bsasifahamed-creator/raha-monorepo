'use client'

import MainButton from '../core/MainButton'
import { Dialog } from '../ui/dialog'
import LogoutButton from '../core/LogoutButton'

export default function LogoutModal({ open, onOpenChange }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <Dialog.Content className='sm:max-w-[360px]'>
        <Dialog.Header>
          <Dialog.Title className='text-white'>
            Are you sure you want to log out?
          </Dialog.Title>
          <Dialog.Description className='font-cygre-medium mt-3 text-base text-[#9C9C9C]'>
            You'll be signed out from your account and returned to the home
            screen.
          </Dialog.Description>
        </Dialog.Header>

        <Dialog.Footer>
          <div className='mt-2 flex w-full gap-2'>
            <MainButton
              onClick={() => onOpenChange(false)}
              className='w-full py-3.5'
              variant='secondary'
            >
              Cancel
            </MainButton>
            <LogoutButton />
          </div>
        </Dialog.Footer>
      </Dialog.Content>
    </Dialog>
  )
}
