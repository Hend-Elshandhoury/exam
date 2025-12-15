import React from "react";
import Image from "next/image";
import { Brain, BookOpenCheck, RectangleEllipsis } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "Tailored Diplomas",
    description:
      "Choose from specialized tracks like Frontend, Backend, and Mobile Development.",
  },
  {
    icon: BookOpenCheck,
    title: "Focused Exams",
    description:
      "Access topic-specific tests including HTML, CSS, JavaScript, and more.",
  },
  {
    icon: RectangleEllipsis,
    title: "Smart Multi-Step Forms",
    description:
      "Choose from specialized tracks like Frontend, Backend, and Mobile Development.",
  },
];

const AuthSidebar = () => {
  return (
    <>
      <div className="flex w-1/2 max-h-screen bg-gradient-to-br from-white via-blue-50 to-white flex-col justify-between">
        <div className="p-28 ">
          <div className="flex items-center gap-2 mb-6   font-[family-name:var(--font-geist-mono)]">
            <Image
              src="/assets/icons/folder-code.svg"
              alt="Logo"
              className="w-10 h-10 p-1"
              width={40}
              height={40}
            />
            <span className="text-xl font-semibold text-blue-600">
              Exam App
            </span>
          </div>

          <div className=" ">
            <div className="flex flex-col gap-y-12    ">
              <h1 className="font-bold text-3xl  max-w-lg leading-none tracking-normal text-gray-800">
                Empower your learning journey with our smart exam platform.
              </h1>

              <div className=" max-w-sm  space-y-6 font-[family-name:var(--font-geist-mono)]">
                {features.map((feature, index) => {
                  const IconComponent = feature.icon;
                  return (
                    <div
                      key={index}
                      className="flex items-start justify-start gap-4"
                    >
                      <div className="text-blue-600 border border-blue-500 p-1 flex-shrink-0 rounded">
                        <IconComponent className="h-6 w-6 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-blue-600 mb-2">
                          {feature.title}
                        </h3>
                        <p className="text-gray-700 text-base font-normal tracking-normal leading-none    ">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AuthSidebar;
