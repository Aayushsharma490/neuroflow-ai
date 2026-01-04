"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { AnimatedButton } from "../ui/AnimatedButton";
import { Brain } from "lucide-react";

export const Header = () => {
    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 bg-[#0a0a0f]/80 backdrop-blur-lg border-b border-white/5"
        >
            <Link href="/" className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-gradient-to-br from-neuro-bright-cyan to-neuro-flow-purple">
                    <Brain className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold tracking-tight text-white">
                    Neuro<span className="text-neuro-bright-cyan">Flow</span>
                </span>
            </Link>

            <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
                <Link href="/product" className="hover:text-neuro-bright-cyan transition-colors">Product</Link>
                <Link href="/how-it-works" className="hover:text-neuro-bright-cyan transition-colors">How It Works</Link>
                <Link href="/about" className="hover:text-neuro-bright-cyan transition-colors">About</Link>
            </nav>

            <div className="flex items-center gap-4">
                <Link href="/dashboard">
                    <AnimatedButton variant="primary">Launch App</AnimatedButton>
                </Link>
            </div>
        </motion.header>
    );
};
