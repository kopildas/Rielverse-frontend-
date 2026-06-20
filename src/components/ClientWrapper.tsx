'use client'

import { ReactNode, useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { Suspense } from 'react'
import Loader from './Loader'
import DelayedMinimum from './DelayedMinimum'

interface Props {
  children: ReactNode
}


export default function ClientWrapper({ children }: Props) {
  const pathname = usePathname()
  // track “when this navigation (or initial load) began”
  const [startTime, setStartTime] = useState(Date.now())

  useEffect(() => {
    // Whenever the path changes, reset `startTime` to “now”
    setStartTime(Date.now())
  }, [pathname])

  return (
    <Suspense fallback={<Loader />}>
      <DelayedMinimum startTime={startTime}>
        {children}
      </DelayedMinimum>
    </Suspense>
  )
}
