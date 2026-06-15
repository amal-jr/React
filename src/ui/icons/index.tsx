import { LucideProps, Loader2, User, AlertCircle, CheckCircle2 } from 'lucide-react';
import { cn } from '@/core/utils';

export type IconName = 'spinner' | 'user' | 'error' | 'success';

// Mapping allows us to swap Lucide for another library without changing call sites
const icons: Record<IconName, React.FC<LucideProps>> = {
    spinner: Loader2,
    user: User,
    error: AlertCircle,
    success: CheckCircle2,
};

export interface IconProps extends Omit<LucideProps, 'ref'> {
    name: IconName;
}

export const Icon = ({ name, className, ...props }: IconProps) => {
    const IconComponent = icons[name];

    if (!IconComponent) {
        console.warn(`Icon "${name}" not found`);
        return null;
    }

    return <IconComponent className={cn(className)} {...props} />;
};
