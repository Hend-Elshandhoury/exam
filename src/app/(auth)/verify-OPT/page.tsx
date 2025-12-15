import VerifyOptForm from '@/components/feature/auth/VerifyOptForm'
import { MoveLeft } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

export default function page() {
  return <>
 <div className="min-h-screen w-1/2  font-[family-name:var(--font-geist-mono)] ">
      <div className="w-full h-full  flex items-center  justify-center p-8 lg:p-12 bg-white ">
        <div className="w-2/3  ">
          {/* Back Arrow */}
          <div className=" flex flex-col gap-12">
            <div>
              <button
                className="border p-1.5 text-gray-700 hover:text-gray-900"
                type="button"
              >
                <MoveLeft className="h-6 w-6" />
              </button>
            </div>

            <div className="w-full max-w-md">
              <h2 className="text-3xl font-bold mb-6 text-gray-900">
                Verify OTP
              </h2>

              <div className="mb-8">
                <p className="text-gray-500 text-sm">
                  Please enter the 6-digits code we have sent to:
                  <span className="font-semibold text-gray-900">
                    user@example.com.
                  </span>
                  <Link
                    href="/forgot-password"
                    className="text-blue-600 hover:text-blue-700 hover:underline"
                  >
                    Edit
                  </Link>
                </p>
              </div>
<VerifyOptForm/>
            </div>
          </div>
        </div>
      </div>
    </div>
  </>
}
