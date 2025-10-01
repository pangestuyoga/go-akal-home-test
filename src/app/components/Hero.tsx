"use client"

import { motion } from "framer-motion"
import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import Link from "next/link";

export default function Hero() {
    return (
        <div className="relative isolate overflow-hidden bg-background">
            <div className="mx-auto max-w-7xl px-6 py-20 lg:flex lg:items-center lg:gap-x-10 lg:px-8">
                <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-lg lg:flex-shrink-0">
                    <motion.h1
                        className="mt-10 text-4xl font-bold tracking-tight text-foreground sm:text-6xl"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="text-gradient">Group Space</span>
                    </motion.h1>
                    <motion.p
                        className="mt-6 text-lg leading-8 text-muted-foreground"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        Group Space is a collaborative haven where creativity, innovation, and inspiration converge. We design spaces and experiences that nurture connection, spark imagination, and elevate the way people interact and create together.
                    </motion.p>
                    <motion.div
                        className="mt-10 flex items-center gap-x-6"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        <Link
                            href="/auth/register"
                            className="apple-button relative inline-block px-6 py-3 bg-gradient-to-r from-purple-500 to-purple-900 text-white font-semibold rounded-lg shadow-md transition-transform duration-200 ease-in-out hover:scale-105 hover:brightness-110 active:scale-95"
                        >
                            Get Started
                        </Link>
                    </motion.div>
                </div>
                <motion.div
                    className="mx-auto mt-16 lg:mt-0"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                >
                    <div className="relative">
                        <DotLottieReact
                            src="https://lottie.host/287deabd-d084-49ad-96f0-d5f0e64bde63/7XBj9YLzar.lottie"
                            height={600}
                            width={600}
                            loop
                            autoplay
                        />
                    </div>
                </motion.div>
            </div>
        </div>
    )
}
