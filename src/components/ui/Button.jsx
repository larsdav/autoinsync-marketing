import React from 'react';

const Button = ({
                    children,
                    onClick,
                    variant = 'primary',
                    size = 'md',
                    className = '',
                    disabled = false,
                    type = 'button',
                    ...props
                }) => {

    // Base styles
    const baseStyles = "inline-flex items-center justify-center font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none rounded-lg";

    // Variants
    const variants = {
        primary: "bg-[#1D82D2] text-white hover:bg-blue-600 focus:ring-blue-500",
        secondary: "bg-gray-100 text-gray-900 hover:bg-gray-200 focus:ring-gray-500",
        outline: "border border-gray-300 bg-transparent hover:bg-gray-50 text-gray-700",
        ghost: "bg-transparent hover:bg-gray-100 text-gray-700 dark:text-gray-300 dark:hover:bg-gray-800",
        danger: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500",
    };

    // Sizes
    const sizes = {
        sm: "h-8 px-3 text-xs",
        md: "h-10 px-4 py-2 text-sm",
        lg: "h-12 px-8 text-base",
        icon: "h-10 w-10 p-2", // Square for icons
    };

    return (
        <button
            type={type}
            className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
            onClick={onClick}
            disabled={disabled}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;