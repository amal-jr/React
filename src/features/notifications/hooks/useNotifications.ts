'use client';

import { useEffect, useState, useCallback } from 'react';
import { useSignalR } from '@/core/realtime/useSignalR';
import { useInvitations } from '@/features/dashboard';
import { useQueryClient } from '@tanstack/react-query';
import { dashboardKeys } from '@/features/dashboard/query-keys';
import { Notification } from '../domain/types';

export function useNotifications() {
    const { connection, isConnected } = useSignalR();
    const queryClient = useQueryClient();
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const [latestNotification, setLatestNotification] = useState<Notification | null>(null);
    const [concurrentAttempt, setConcurrentAttempt] = useState<any>(null);

    // Pull pending invitations from the REST API
    const { data: invitations } = useInvitations();
    const invitationCount = invitations?.length ?? 0;

    const handleReceiveNotification = useCallback((notification: any) => {
        console.log("Notification received", notification);
        const typeStr = notification?.type || notification?.Type;

        // Special handling for concurrent login attempts - trigger modal instead of toast
        if (typeStr === 'concurrent.login.attempt') {
            console.log("[SignalR] Concurrent login attempt detected:", notification);
            setConcurrentAttempt(notification.payload || notification);
            return; // Don't show toast for this
        }

        // Second user's login was rejected — close modal, first user stays logged in
        if (typeStr === 'concurrent.login.rejected') {
            console.log("[SignalR] Concurrent login rejected — closing modal, staying logged in.");
            setConcurrentAttempt(null);
            return;
        }

        setNotifications(prev => {
            // Avoid duplicates if the SignalR message arrives multiple times
            if (prev.some(n => n.id === notification.id)) return prev;
            return [notification, ...prev];
        });

        if (typeStr === 'study.invitation.sent') {
            // Force refresh of the invitations lists
            queryClient.invalidateQueries({ queryKey: dashboardKeys.invitations() });
            queryClient.invalidateQueries({ queryKey: dashboardKeys.invitedStudies() });
        }

        // Show a visual toast map the object fields so the toast can use it
        setLatestNotification({
            ...notification,
            title: notification?.Title || notification?.title || "New Notification",
            message: notification?.PlotMessage || notification?.plotMessage || notification?.Message || notification?.message || ""
        });

        // Auto-hide toast after a few seconds
        setTimeout(() => {
            setLatestNotification(null);
        }, 5000);

        if (!notification.isRead) {
            setUnreadCount(count => count + 1);
        }
    }, [queryClient]);

    useEffect(() => {
        // Mock listener for development/testing
        const mockListener = (event: any) => {
            if (event.detail) handleReceiveNotification(event.detail);
        };
        window.addEventListener('MOCK_NOTIFICATION', mockListener);

        if (!connection || !isConnected) return;

        connection.on('ReceiveNotification', handleReceiveNotification);

        return () => {
            window.removeEventListener('MOCK_NOTIFICATION', mockListener);
            connection.off('ReceiveNotification', handleReceiveNotification);
        };
    }, [connection, isConnected, handleReceiveNotification]);

    const markAsRead = (id: string) => {
        setNotifications(prev => prev.map(n => {
            if (n.id === id && !n.isRead) {
                setUnreadCount(count => Math.max(0, count - 1));
                return { ...n, isRead: true };
            }
            return n;
        }));
    };

    const clearAll = () => {
        setNotifications([]);
        setUnreadCount(0);
    };

    // Total badge = real-time notification unread count + pending invitation count
    const totalUnread = unreadCount + invitationCount;

    return {
        notifications,
        unreadCount: totalUnread,
        invitationCount,
        isConnected,
        markAsRead,
        clearAll,
        latestNotification,
        clearLatestNotification: () => setLatestNotification(null),
        concurrentAttempt,
        clearConcurrentAttempt: () => setConcurrentAttempt(null),
        connection
    };
}
