export const SESSION_CONFIG = {
    // 10 minutes in milliseconds
    TIMEOUT_DURATION: 10 * 60 * 1000,

    // 30 seconds for the logout countdown
    COUNTDOWN_START: 30 * 1000,

    // Keys for standardizing session activity and identification
    STORAGE_KEY: 'edc_active_session',

    // Heartbeat check every 3 seconds
    HEARTBEAT_INTERVAL: 3000,
};

export interface SessionData {
    sessionId: string;
    userId: string;
    lastActivity: number;
    userAgent: string;
}
