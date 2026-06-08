"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Links({
  href,
  children,
  activeClass = "text-white",
  inactiveClass = "text-white/70 hover:text-white",
  className = "",
  exact = false,
  ...props
}) {
  const pathname = usePathname();

  const isActive = exact
    ? pathname === href
    : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      className={`${className} ${isActive ? activeClass : inactiveClass}`}
      {...props}
    >
      {children}
    </Link>
  );
}
