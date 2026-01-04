"use client";
import { motion } from "framer-motion";
import React from "react";

interface AnimatedButtonProps {
    children: React.ReactNode;
    onClick?: () => void;
    className?: string;
    variant?: 'primary' | 'secondary' | 'ghost';
}

export const AnimatedButton = ({
    children,
    onClick,
    className = "",
    variant = 'primary'
}: AnimatedButtonProps) => {
    const variants = {
        primary: "neuro-btn-primary text-white",
        secondary: "bg-white/10 hover:bg-white/20 text-white rounded-full px-6 py-3 border border-white/10 transition-all",
        ghost: "bg-transparent hover:bg-white/5 text-white rounded-full px-6 py-3 transition-all"
    };

    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClick}
            className={`${variants[variant]} ${className}`}
        >
            {children}
        </motion.button>
    );
};
