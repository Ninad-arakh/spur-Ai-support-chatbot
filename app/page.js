"use client"
import { useRouter } from 'next/navigation'
import React, { useEffect } from 'react'

const page = () => {
  const router = useRouter()
  useEffect(() => {
    router.push("/chat")
  })
  return (
    <div className='bg-[#212121] flex items-center justify-center w-full h-screen'>Loading...</div>
  )
}

export default page