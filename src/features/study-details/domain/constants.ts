import {
    Settings,
    MapPin,
    Calendar,
    FileText,
    Shield,
    Users,
    Info,
    Layers,
    Check,
    Upload,
} from 'lucide-react';

export const DESIGN_SUB_ITEMS = [
    { id: 'general', label: 'General Configuration', icon: Settings },
    { id: 'sites', label: 'Sites', icon: MapPin },
    { id: 'visits', label: 'Visits', icon: Calendar },
    { id: 'forms', label: 'Forms', icon: FileText },
    { id: 'roles-permissions', label: 'Roles & Permissions', icon: Shield },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'monitoring', label: 'Monitoring', icon: Info },
    { id: 'skip-logic', label: 'Skip Logic', icon: Layers },
    { id: 'edit-checks', label: 'Edit Checks', icon: Check },
    { id: 'form-rules', label: 'Form Rules', icon: FileText },
    { id: 'subject-status-rules', label: 'Subject Status Rules', icon: Users },
    { id: 'deployment', label: 'Deployment', icon: Upload },
];
