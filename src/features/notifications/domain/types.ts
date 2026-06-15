export interface Notification {
    id: string;
    title: string;
    message: string;
    timestamp: string;
    type: 'info' | 'warning' | 'error' | 'success';
    isRead: boolean;
    payload?: any;
}
