'use client';

import { forwardRef, ReactNode } from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { Loader2 } from 'lucide-react';
import styles from './Button.module.css';

// We extend HTMLMotionProps to allow all motion props to be passed through
export interface ButtonProps extends HTMLMotionProps<'button'> {
    variant?: 'primary' | 'secondary' | 'ghost' | 'outline' | 'danger';
    size?: 'sm' | 'md' | 'lg';
    isLoading?: boolean;
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
    fullWidth?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    (
        {
            variant = 'primary',
            size = 'md',
            isLoading = false,
            leftIcon,
            rightIcon,
            fullWidth = false,
            disabled,
            children,
            className = '',
            ...props
        },
        ref
    ) => {
        const buttonClasses = [
            styles.button,
            styles[variant],
            styles[size],
            fullWidth ? styles.fullWidth : '',
            isLoading ? styles.loading : '',
            className
        ]
            .filter(Boolean)
            .join(' ');

        return (
            <motion.button
                ref={ref}
                className={buttonClasses}
                disabled={disabled || isLoading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                {...props}
            >
                {isLoading && (
                    <motion.span className={styles.spinner}>
                        <Loader2 size={16} />
                    </motion.span>
                )}
                {leftIcon && !isLoading && <motion.span className={styles.icon}>{leftIcon}</motion.span>}
                <motion.span className={styles.label}>{children}</motion.span>
                {rightIcon && !isLoading && <motion.span className={styles.icon}>{rightIcon}</motion.span>}
            </motion.button>
        );
    }
);

Button.displayName = 'Button';
