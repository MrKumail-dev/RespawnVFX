"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, Play, Gamepad2 } from "lucide-react"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-xl border-b border-gray-200 shadow-lg"
          : "bg-white/90 backdrop-blur-sm border-b border-gray-100"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative">
              <div className="absolute inset-0 bg-black/10 rounded-full blur-md group-hover:bg-black/20 transition-all duration-300"></div>
              <Gamepad2 className="h-8 w-8 text-[#1f1f1f] relative z-10 group-hover:rotate-12 group-hover:scale-110 transition-all duration-300" />
              <Play className="h-3 w-3 text-[#1f1f1f] absolute -top-1 -right-1 animate-pulse group-hover:animate-bounce" />
            </div>
            <span className="text-xl font-bold text-[#1f1f1f] group-hover:tracking-wider transition-all duration-300">
              RespawnVFX
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {["Home", "Portfolio", "Services", "Contact"].map((item, index) => (
              <Link
                key={item}
                href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                className="relative text-gray-600 hover:text-[#1f1f1f] transition-all duration-300 group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <span className="relative z-10">{item}</span>
                <div className="absolute inset-x-0 -bottom-1 h-0.5 bg-[#1f1f1f] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              </Link>
            ))}
            <Button className="relative bg-[#1f1f1f] text-white hover:bg-[#1f1f1f]/90 hover:scale-105 transition-all duration-300 overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
              <span className="relative z-10">Get Started</span>
            </Button>
          </div>

          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              className="text-[#1f1f1f] hover:text-[#1f1f1f] hover:bg-black/5 transition-all duration-300"
            >
              <div className="relative">
                {isOpen ? (
                  <X className="h-6 w-6 rotate-90 transition-transform duration-300" />
                ) : (
                  <Menu className="h-6 w-6 hover:rotate-180 transition-transform duration-300" />
                )}
              </div>
            </Button>
          </div>
        </div>

        <div
          className={`md:hidden overflow-hidden transition-all duration-500 ${
            isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="px-2 pt-2 pb-3 space-y-1 bg-white/95 backdrop-blur-xl rounded-lg mt-2 border border-gray-200">
            {["Home", "Portfolio", "Services", "Contact"].map((item, index) => (
              <Link
                key={item}
                href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                className="block px-3 py-2 text-gray-600 hover:text-[#1f1f1f] hover:bg-black/5 rounded transition-all duration-200 transform hover:translate-x-2"
                onClick={() => setIsOpen(false)}
                style={{
                  animationDelay: `${index * 50}ms`,
                  animation: isOpen ? "slideInLeft 0.3s ease-out forwards" : "none",
                }}
              >
                {item}
              </Link>
            ))}
            <div className="px-3 py-2">
              <Button className="w-full bg-[#1f1f1f] text-white hover:bg-[#1f1f1f]/90 transition-all duration-300">
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}
