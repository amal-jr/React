'use client';

import React from 'react';
import { cn } from '@/core/utils';

interface StatCardProps {
    title: string;
    value: string | number;
    icon?: React.ReactNode;
    chart?: React.ReactNode;
    subtitle?: string;
    className?: string;
    variant?: 'white' | 'green' | 'blue' | 'white-status';
    footer?: React.ReactNode;
}

export default function StatCard({
    title,
    value,
    icon,
    chart,
    subtitle,
    className,
    variant = 'white',
    footer
}: StatCardProps) {
    const variants = {
        white: "bg-white/40 border-white shadow-dashboard",
        green: "bg-[#13B268]/15 border-white shadow-dashboard",
        blue: "bg-[#348DE1] border-white shadow-dashboard text-white",
        'white-status': "bg-white/40 border-white shadow-dashboard",
    };

    return (
        <div className={cn(
            "relative flex flex-col p-6 rounded-[20px] border-[1.5px] border-solid overflow-hidden",
            variants[variant],
            className
        )}>
            <div className="flex justify-between items-start mb-6">
                <div className="flex flex-col gap-8">
                    {icon && (
                        <div className="w-12 h-10 relative">
                            {icon}
                        </div>
                    )}
                    <div className="flex flex-col gap-1">
                        <span className={cn(
                            "text-3xl font-bold leading-none font-inter",
                            variant === 'white' ? "text-brand-primary" : 
                            variant === 'green' ? "text-success" : 
                            variant === 'blue' ? "text-white" : "text-error"
                        )}>
                            {value}
                        </span>
                        <span className={cn(
                            "text-sm font-normal font-inter",
                            variant === 'blue' ? "text-white/80" : "text-text-primary"
                        )}>
                            {title}
                        </span>
                    </div>
                </div>
                {chart && (
                    <div className="w-24 h-24 flex-shrink-0">
                        {chart}
                    </div>
                )}
            </div>
            {footer && (
                <div className="mt-auto">
                    {footer}
                </div>
            )}
        </div>
    );
}
