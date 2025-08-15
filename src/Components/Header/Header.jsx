"use client";

import React, { useState } from "react";
import Image from "next/image";
import ThemeToggle from "../theme/ThemeToggle";

export default function Header() {
  const [langOpen, setLangOpen] = useState(false);

  const languages = [
    { code: "en", label: "English" },
    { code: "fr", label: "Français" },
    { code: "jp", label: "日本語" },
  ];

  return (
    <div className="flex flex-row justify-between items-center md:px-[60px] px-[25px] py-[20px]">
      {/* Logo */}
      <div className="flex flex-row items-center h-12 gap-2">
        <a href="#">
          <Image src="/logo.png" alt="Logo" width={29} height={29} />
        </a>
        <p className="hidden md:block text-[#eb662b] text-2xl font-bold">
          eSIM White Label
        </p>
      </div>

      {/* Navigation */}
      <div className="flex flex-row gap-[60px]">
        <nav className="flex flex-col md:flex-row items-center justify-center">
          <ul className="hidden lg:flex flex-row gap-[60px] items-center justify-center list-none">
            <li>
              <a href="/" className="hover:text-[#eb662b]">
                Home
              </a>
            </li>
            <li>
              <a href="/buy-esim" className="hover:text-[#eb662b]">
                Buy eSIM
              </a>
            </li>
            <li>
              <a href="/about-us" className="hover:text-[#eb662b]">
                About Us
              </a>
            </li>
          </ul>
        </nav>

        {/* Buttons + Theme + Language */}
        <div className="hidden md:flex flex-row justify-center items-center gap-[9px]">
          {/* Theme Toggle */}
          <ThemeToggle />

          {/* Register Button */}
          <a href="/signup">
            <button className="h-11 w-[120px]  border  rounded-full cursor-pointer ">
              Register
            </button>
          </a>

          {/* Login Button */}
          <a href="/login">
            <button className="h-11 w-[83px] bg-[#eb662b]  rounded-full cursor-pointer ">
              Login
            </button>
          </a>

          {/* Language Dropdown */}
          <div className="relative">
            <button
              className="border b h-11 w-[63px]  rounded-full flex flex-row justify-center items-center gap-1"
              onClick={() => setLangOpen(!langOpen)}
            >
              <Image
                src="/united states.png"
                alt="US flag"
                width={30}
                height={30}
              />
              <span className="text-sm">▼</span>
            </button>

            {langOpen && (
              <div className="absolute right-0 mt-2 w-40 bg-white border rounded-lg shadow-md z-50">
                <ul className="py-2">
                  {languages.map((lang) => (
                    <li key={lang.code}>
                      <button className="flex items-center w-full gap-2 px-4 py-2 hover:bg-gray-100">
                        <span className="text-sm">{lang.label}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
