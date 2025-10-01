"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useTheme } from "next-themes"
import { motion } from "framer-motion"
import { MoonIcon, SunIcon } from "@heroicons/react/24/outline"
import Image from "next/image"

export default function Header() {
    const [mounted, setMounted] = useState(false)
    const { theme, setTheme } = useTheme()

    useEffect(() => setMounted(true), [])

    const menu = [
        { name: "Portfolio", href: "https://www.pangestu.vercel.app" },
        { name: "LinkedIn", href: "https://www.linkedin.com/in/pangestuu" },
        { name: "Whatsapp", href: "https://wa.me/6282121495806?text=Halo%20perkenalkan%20saya" },
    ]

    return (
        <motion.header
            className="sticky top-0 z-50 bg-background/80 backdrop-blur-md"
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6 }}
        >
            <nav className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8" aria-label="Global">
                <div className="flex flex-1 justify-start">
                    <Link href="/" className="-m-1.5 p-1.5">
                        <svg
                            width="40"
                            height="40"
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <circle cx="12" cy="4" r="2"></circle>
                            <path d="M9 20h6M5 15l3 2 4-5 4 5 3-2"></path>
                            <path d="M12 6v4"></path>
                        </svg>
                    </Link>
                </div>
                <div className="flex gap-x-12">
                    {menu.map((item) => (
                        <Link
                            href={item.href}
                            rel="noopener noreferrer"
                            className="text-sm font-semibold leading-6 text-foreground hover:text-primary transition-colors"
                        >
                            {item.name}
                        </Link>
                    ))}
                </div>
                <div className="flex flex-1 justify-end">
                    {mounted && (
                        <button
                            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                            className="rounded-full p-2 bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                        >
                            {theme === "dark" ? <SunIcon className="h-5 w-5" /> : <MoonIcon className="h-5 w-5" />}
                        </button>
                    )}
                </div>
            </nav>
        </motion.header>
    )
}
