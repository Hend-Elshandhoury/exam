import RegisterForm from '@/components/feature/auth/RegisterForm'
import React from 'react'

export default function page() {
  return <>
<div className="min-h-screen  w-1/2">
        <div className="w-full h-full flex items-center justify-center p-8 lg:p-12 bg-white">
          <div className=" w-2/3">
            <h2 className="text-3xl font-bold mb-8 text-gray-900">Register</h2>
            <RegisterForm />
          </div>
        </div>
      </div>
  </>
}
