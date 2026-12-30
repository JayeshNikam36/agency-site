import type { ReactNode } from 'react'

export function AgencyTag({ name, className = '' }: { name: string; className?: string }) {
  return (
    <bdi
      className={`inline-block max-w-full rounded-[3px] bg-accent px-2 py-0.5 font-bold text-ink wrap-anywhere ${className}`}
    >
      {name}
    </bdi>
  )
}

export function ActionLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      className="press inline-flex min-h-13 items-center justify-center rounded-md bg-accent px-6 py-3 text-center text-[1.0625rem] font-bold text-ink hover:bg-accent-hover"
    >
      {children}
    </a>
  )
}
