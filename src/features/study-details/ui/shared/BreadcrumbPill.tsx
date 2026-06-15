import { cn } from '@/core/utils';

interface BreadcrumbPillProps {
    label: string;
    value: string;
    active?: boolean;
    underline?: boolean;
    onClick: () => void;
}

export default function BreadcrumbPill({ label, value, active, underline, onClick }: BreadcrumbPillProps) {
    return (
        <div
            onClick={onClick}
            className="flex items-center gap-1 group cursor-pointer"
        >
            <div className="flex items-center gap-1.5">
                <span className={cn(
                    "text-[14px] font-bold tracking-tight",
                    underline ? "text-[#348DE1] hover:underline" : "text-gray-2/40 dark:text-[#B9B9B9]/40",
                    active && "text-text-header dark:text-white"
                )}>
                    {label}
                </span>
                <div className={cn(
                    "px-3 py-1.5 rounded-full flex items-center justify-center transition-all",
                    active ? "bg-white/90 dark:bg-white/15 text-[#348DE1] shadow-sm border border-gray-2/10 dark:border-white/5" : "bg-gray-2/5 dark:bg-white/5 text-gray-2 dark:text-[#B9B9B9]"
                )}>
                    <span className="text-[14px] font-bold leading-[16px]">{value}</span>
                </div>
            </div>
        </div>
    );
}
