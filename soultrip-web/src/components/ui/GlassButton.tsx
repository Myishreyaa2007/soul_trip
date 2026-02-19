"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";
import { ReactNode } from "react";

interface GlassButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
    variant?: "primary" | "secondary" | "danger" | "ghost";
    isLoading?: boolean;
    children: ReactNode;
}

export const GlassButton = ({
    className,
    variant = "primary",
    isLoading,
    children,
    ...props
}: GlassButtonProps) => {
    // Toy-like base styles: Rounded XL, Thick border, 3D bottom shadow
    const baseStyles =
        "relative px-6 py-4 rounded-[2rem] font-bold text-lg transition-all active:translate-y-1 active:shadow-none border-b-[6px] active:border-b-0 group shadow-xl";

    const variants = {
        primary:
            "bg-primary text-primary-foreground border-primary-foreground/20 hover:brightness-110",
        secondary:
            "bg-secondary text-secondary-foreground border-secondary-foreground/20 hover:brightness-110",
        danger:
            "bg-destructive text-destructive-foreground border-destructive-foreground/20 hover:brightness-110",
        ghost: "bg-transparent text-foreground/80 border-transparent hover:bg-white/10 shadow-none border-b-0",
    };

    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={cn(baseStyles, variants[variant], className)}
            disabled={isLoading || props.disabled}
            {...props}
        >
            <div className="flex items-center justify-center gap-2">
                {isLoading && <Loader2 className="w-5 h-5 animate-spin" />}
                {children}
            </div>
        </motion.button>
    );
};
