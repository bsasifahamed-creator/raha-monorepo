'use client'
import React from 'react'
import useClientPortal from '@/hooks/useClientPortal'
import { cn } from '@/utils/class-utils'
import ModalHeader from './ModalHeader'
import ModalFooter from './ModalFooter'
import Form from '../form/Form'

const Modal = ({
  isOpen = false,
  size = 'md',
  containerClassName,
  className,
  children,
  isCustomHeader = false,
  headerParams = {
    title: undefined,
    description: undefined,
    icon: undefined,
    haveClose: undefined,
    closeModal: undefined
  },
  isForm = false,
  formParams = { onSubmit: undefined }
}) => {
  // const SIZES = {
  //   sm: 'lg:w-4/12 max-w-[438px] w-full',
  //   md: 'lg:w-5/12 max-w-[600px] w-full',
  //   lg: 'lg:w-8/12 max-w-[938px] w-full'
  // }

  const header = getChildrenDisplayName(children, 'Header')
  const body = getChildrenDisplayName(children, 'Body')
  const footer = getChildrenDisplayName(children, 'Footer')

  const propagateToPortal = useClientPortal()
  return (
    isOpen &&
    propagateToPortal(
      <div
        onClick={(e) => e.stopPropagation()}
        id='modal-backdrop'
        className='fixed top-0 left-0 z-10 flex h-screen w-screen items-center justify-center bg-black/40 px-12 py-6 backdrop-blur-[4px]'
      >
        <ModalWrapper
          isForm={isForm}
          formParams={formParams}
          className={cn(
            'animate-fadeScaleIn flex max-h-full w-[600px] flex-col rounded-2xl border border-[#E3E3E3] bg-white shadow-[0px_4px_14px_2px_rgba(207,207,207,0.15)]',
            // SIZES[size],
            className
          )}
        >
          {/* bg-[#F7F8FA]  gap-6 */}
          <div
            className={cn(
              'flex flex-col gap-[24px] overflow-y-auto rounded-2xl bg-[#F7F8FA] p-6',
              containerClassName
            )}
          >
            {isCustomHeader ? header : <ModalHeader {...headerParams} />}
            {body}
          </div>
          {footer}
        </ModalWrapper>
      </div>
    )
  )
}

export default Modal

const ModalWrapper = ({ children, className, isForm, formParams = {} }) => {
  return isForm ? (
    <Form {...formParams} className={className}>
      {children}
    </Form>
  ) : (
    <div className={className}>{children}</div>
  )
}

const Header = ({ children }) => {
  return children
}

const Body = ({ children }) => {
  return children
}

Header.displayName = 'Header'
Modal.Header = Header

Body.displayName = 'Body'
Modal.Body = Body

ModalFooter.displayName = 'Footer'
Modal.Footer = ModalFooter

const getChildrenDisplayName = (children, displayName) =>
  React.Children.map(children, (child) =>
    child?.type?.displayName === displayName ? child : null
  )
