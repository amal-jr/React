'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { HubConnection, HubConnectionBuilder, LogLevel, HttpTransportType } from '@microsoft/signalr';
import { environment } from '../../environments/environment';
import { useAuth } from 'react-oidc-context';
import { SignalRContext } from './SignalRContext';

export const SignalRProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const auth = useAuth();
    const [connection, setConnection] = useState<HubConnection | null>(null);
    const [isConnected, setIsConnected] = useState(false);
    const connectionRef = useRef<HubConnection | null>(null);
    // Always holds the latest access token so accessTokenFactory never uses a stale value
    const tokenRef = useRef<string>('');
    tokenRef.current = auth.user?.access_token || (typeof window !== 'undefined' ? sessionStorage.getItem('access_token') || '' : '');

    const startConnection = useCallback(async () => {
        const hubUrl = environment.notificationHubUri;
        const origin = (environment as any).baseUrl || environment.PostLogoutRedirectUris;

        // Skip connection only if the base hub URI itself is localhost.
        // We check environment.notificationHubUri to avoid false positives from the proxy path.
        if (!environment.notificationHubUri || environment.notificationHubUri.startsWith('http://localhost') || environment.notificationHubUri.startsWith('https://localhost')) {
            console.warn('[SignalR] Skipping – hub is localhost (backend not running). Notifications disabled.');
            return;
        }

        if (connectionRef.current) {
            await connectionRef.current.stop();
        }

        const newConnection = new HubConnectionBuilder()
            .withUrl(hubUrl, {
                // Read from ref so reconnects and token refreshes always get the latest token
                accessTokenFactory: () => tokenRef.current,
                transport: HttpTransportType.WebSockets | HttpTransportType.ServerSentEvents, // Prefer SSE/WS to avoid polling
                headers: {
                    "Origin": origin
                }
            })
            .withAutomaticReconnect()
            .configureLogging(LogLevel.Information)
            .build();

        newConnection.onreconnecting((error) => {
            console.warn('[SignalR] Reconnecting:', error?.message);
            setIsConnected(false);
        });

        newConnection.onreconnected((connectionId) => {
            console.log('[SignalR] Reconnected. ConnectionId:', connectionId);
            setIsConnected(true);
        });

        newConnection.onclose((error) => {
            console.warn('[SignalR] Connection closed:', error?.message);
            setIsConnected(false);
        });

        try {
            await newConnection.start();
            console.log('[SignalR] Connected successfully. Transport:', newConnection.connectionId);
            connectionRef.current = newConnection;
            setConnection(newConnection);
            setIsConnected(true);
        } catch (err) {
            const errorMsg = err instanceof Error ? err.stack : String(err);
            console.warn('[SignalR] Connection failed (notifications disabled). Details:', errorMsg);
            setIsConnected(false);
        }
    }, [auth.isAuthenticated]);

    useEffect(() => {
        const token = auth.user?.access_token;

        if (auth.isAuthenticated && token) {
            startConnection();
        } else {
            if (connectionRef.current) {
                connectionRef.current.stop();
                connectionRef.current = null;
                setConnection(null);
                setIsConnected(false);
            }
        }

        return () => {
            if (connectionRef.current) {
                connectionRef.current.stop();
                connectionRef.current = null;
            }
        };
    }, [auth.isAuthenticated, auth.user?.access_token, startConnection]);

    return (
        <SignalRContext.Provider value={{ connection, isConnected }}>
            {children}
        </SignalRContext.Provider>
    );
};
