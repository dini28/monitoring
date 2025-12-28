import React from 'react';
import './Button.css';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'success' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    fullWidth?: boolean;
    loading?: boolean;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
    as?: 'button' | 'a';
    href?: string;
}

const Button: React.FC<ButtonProps> = ({
    children,
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    loading = false,
    leftIcon,
    rightIcon,
    className = '',
    disabled,
    as = 'button',
    href,
    ...props
}) => {
    const btnClass = `btn btn-${variant} btn-${size} ${fullWidth ? 'btn-full' : ''} ${className}`;

    const content = (
        <>
            {loading && (
                <span className="btn-spinner" aria-label="Loading">
                    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" opacity="0.25" />
                        <path d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" fill="currentColor" opacity="0.75" />
                    </svg>
                </span>
            )}
            {!loading && leftIcon && <span className="btn-icon-left">{leftIcon}</span>}
            <span className="btn-content">{children}</span>
            {!loading && rightIcon && <span className="btn-icon-right">{rightIcon}</span>}
        </>
    );

    if (as === 'a' && href) {
        return (
            <a
                href={href}
                className={btnClass}
                aria-disabled={disabled}
                tabIndex={disabled ? -1 : undefined}
            >
                {content}
            </a>
        );
    }

    return (
        <button
            className={btnClass}
            disabled={disabled || loading}
            {...props}
        >
            {content}
        </button>
    );
};

export default Button;