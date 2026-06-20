// // app/components/RouteChangeLoader.tsx
// 'use client'

// import { ReactNode, useState, useEffect, useRef } from 'react'
// import { useRouter } from 'next/navigation'
// import Loader from './Loader'

// type Props = { children: ReactNode }

// /**
//  * In Next 15+, `useRouter()` returns an object whose `.state` property is
//  * either 'loading' or 'idle'. We can use that to detect client‐side transitions
//  * and drive our 3-second-chunk loader logic exactly as before.
//  */
// export default function RouteChangeLoader({ children }: Props) {
//   const router = useRouter()
//   const [showLoader, setShowLoader] = useState(true)
//   const startRef = useRef<number>(Date.now())
//   const timerRef = useRef<NodeJS.Timeout | null>(null)

//   // 1) On first mount, show loader for exactly 3 seconds (unless interrupted by a nav)
//   useEffect(() => {
//     timerRef.current = setTimeout(() => {
//       setShowLoader(false)
//       timerRef.current = null
//     }, 3000)

//     return () => {
//       if (timerRef.current) {
//         clearTimeout(timerRef.current)
//         timerRef.current = null
//       }
//     }
//   }, [])

//   // 2) Whenever router.state changes, re-run our 3-sec logic
//   useEffect(() => {
//     // If a new client‐side navigation just began:
//     if (router.state === 'loading') {
//       // Clear any pending “hide” timeout:
//       if (timerRef.current) {
//         clearTimeout(timerRef.current)
//         timerRef.current = null
//       }

//       // Immediately display the loader and note the timestamp:
//       setShowLoader(true)
//       startRef.current = Date.now()
//     }

//     // If navigation just became “idle,” schedule hiding at the next 3-second boundary
//     else if (router.state === 'idle' && startRef.current !== 0) {
//       const now = Date.now()
//       const elapsed = now - startRef.current
//       const modulo = elapsed % 3000
//       // If we’re exactly on a 3s boundary, hide immediately; otherwise wait out the remainder.
//       const delay = modulo === 0 ? 0 : 3000 - modulo

//       timerRef.current = setTimeout(() => {
//         setShowLoader(false)
//         startRef.current = 0
//         timerRef.current = null
//       }, delay)
//     }

//     return () => {
//       if (timerRef.current) {
//         clearTimeout(timerRef.current)
//         timerRef.current = null
//       }
//     }
//   }, [router.state])

//   return (
//     <>
//       {showLoader && <Loader />}
//       {!showLoader && children}
//     </>
//   )
// }
