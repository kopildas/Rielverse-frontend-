'use client'

import Lottie from 'lottie-react'
import animationData from '../../public/lottie/loader.json'

export default function Loader() {
  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'white',
        zIndex: 9999,
      }}
    >
      <div >
        <Lottie
          animationData={animationData}
          loop={true}
        />
      </div>
    </div>
  )
}
