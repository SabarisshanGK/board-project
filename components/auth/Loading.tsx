import Image from 'next/image'
import React from 'react'

export const Loading = () => {
  return (
    <div className='flex flex-col gap-y-4 justify-center items-center h-full w-full'>
        <Image
          src='/logo.svg'
          alt='Logo'
          width={120}
          height={120}
          className='animate-pulse duration-700'
        />
    </div>
  )
}

