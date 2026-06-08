import { cn } from '@/utils/class-utils'
import React from 'react'
import CardHeader from './CardHeader'

const Card = ({
  className,
  children,
  isCustomHeader = false,
  headerParams = {
    title: undefined,
    className: undefined
  }
}) => {
  const header = getChildrenDisplayName(children, 'Header')
  const body = getChildrenDisplayName(children, 'Body')
  return (
    <div
      className={cn(
        'bg-white border border-[#E3E6EA] shadow-card overflow-hidden rounded-2xl p-3 flex flex-col',
        className
      )}
    >
      {isCustomHeader ? header : <CardHeader {...headerParams} />}
      {body}
    </div>
  )
}

export default Card

const Header = ({ children }) => {
  return children
}

const Body = ({ children, className }) => {
  return <div className={cn(className)}>{children}</div>
}

Header.displayName = 'Header'
Card.Header = Header

Body.displayName = 'Body'
Card.Body = Body

const getChildrenDisplayName = (children, displayName) =>
  React.Children.map(children, (child) =>
    child?.type?.displayName === displayName ? child : null
  )
