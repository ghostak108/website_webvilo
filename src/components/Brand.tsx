import { siteConfig } from '../config/site'

interface BrandProps {
  textClassName?: string
}

export default function Brand({ textClassName = 'text-gray-900' }: BrandProps) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span className="block h-10 w-10 shrink-0" aria-hidden="true">
        <img
          src="/logo-mark.svg"
          alt=""
          width={40}
          height={40}
          loading="eager"
          decoding="async"
          className="h-10 w-10"
        />
      </span>
      <span className={`text-lg font-bold tracking-tight transition-colors duration-200 ${textClassName}`}>
        {siteConfig.name}
      </span>
    </span>
  )
}
