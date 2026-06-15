import { cn } from '@/core/utils';

export default function StatusPill({ status }: { status: string }) {
    const isCompleted = status === 'Completed';
    return (
        <div className={cn(
            "h-[30px] px-[16px] rounded-[6px] inline-flex items-center justify-center font-bold text-[12px] uppercase tracking-wider font-inter",
            isCompleted
                ? "bg-[rgba(19,178,104,0.08)] text-[#13B268]"
                : "bg-[rgba(236,137,83,0.08)] text-[#EC8953]"
        )}>
            {status}
        </div>
    );
}
