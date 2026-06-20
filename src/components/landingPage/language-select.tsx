'use client'

import { useRouter, usePathname, useSearchParams, useParams } from 'next/navigation'
import { useState } from 'react'
import { Button } from '../ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu'
import LanguageIcon from '../../../public/Icons/Reilverse_Assets/languageIcon.svg'
import DropdownIcon from '../../../public/Icons/Reilverse_Assets/dropdown.svg'
import Image from 'next/image'

const languages = ['ENGLISH', 'CHINESE', 'KHMER'] as const
type Language = typeof languages[number]
// map your display values to the locale codes defined in next.config.js
const localeMap: Record<typeof languages[number], string> = {
  ENGLISH: 'en',
  CHINESE: 'zh',
  KHMER:   'km',
}

export default function LanguageSelect() {
    const [selected, setSelected] = useState<Language>(languages[0])

  const router        = useRouter()
  const pathname      = usePathname()
  const searchParams  = useSearchParams()
  const params        = useParams<{ locale: string }>()

  const handleChange = (lang: typeof languages[number]) => {
    setSelected(lang)

    const newLocale = localeMap[lang]

    // strip off the old locale prefix if present:
    let basePath = pathname
    if (params.locale) {
      basePath = pathname.replace(`/${params.locale}`, '')
    }

    // re-attach search params if any
    const search = searchParams.toString()
    const dest   = `/${newLocale}${basePath}${search ? `?${search}` : ''}`

    router.push(dest)
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          className="!bg-transparent max-md:hidden !border-none !outline-none !ring-0 !text-primary items-center hover:opacity-70 cursor-pointer"
        >
          {selected}
          <Image src={LanguageIcon} alt="globe" />
          <Image src={DropdownIcon} alt="chevron" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-fit">
        {languages.map((language) => (
          <DropdownMenuItem
            key={language}
            className="cursor-pointer text-heading text-xs uppercase font-medium hover:!text-primary"
            onClick={() => handleChange(language)}
          >
            {language}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
