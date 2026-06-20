'use client'

import { ReactNode, useState, useEffect } from 'react'
import Loader from './Loader'

interface Props {
  children: ReactNode
  startTime: number
}


export default function DelayedMinimum({ children, startTime }: Props) {
  const [showLoader, setShowLoader] = useState(true)

  useEffect(() => {
    const now     = Date.now()
    const elapsed = now - startTime
    const modulo  = elapsed % 3000
    const delay   = 6000
    // const delay   = modulo === 0 ? 0 : 3000 + modulo

    const id = setTimeout(() => {
      setShowLoader(false)
    }, delay)

    return () => {
      clearTimeout(id)
    }
  }, [startTime])

  if (showLoader) {
    return <Loader />
  }
  return <>{children}</>
}
