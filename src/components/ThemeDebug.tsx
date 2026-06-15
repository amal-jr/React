'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export function ThemeDebug() {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);
    const [htmlClass, setHtmlClass] = useState('');
    const [bgColor, setBgColor] = useState('');

    useEffect(() => {
        setMounted(true);
        const checkTheme = () => {
            const html = document.documentElement;
            setHtmlClass(html.className);
            const computedBg = getComputedStyle(document.body).backgroundColor;
            setBgColor(computedBg);
        };
        checkTheme();
        const interval = setInterval(checkTheme, 500);
        return () => clearInterval(interval);
    }, []);

    if (!mounted) return null;

    return (
        <div style={{
            position: 'fixed',
            bottom: '20px',
            right: '20px',
            background: 'rgba(0,0,0,0.9)',
            color: 'white',
            padding: '16px',
            borderRadius: '8px',
            fontSize: '12px',
            zIndex: 9999,
            maxWidth: '300px'
        }}>
            <div><strong>Theme Debug</strong></div>
            <div>Current theme: {theme}</div>
            <div>HTML class: {htmlClass || 'none'}</div>
            <div>Body bg: {bgColor}</div>
            <div style={{ marginTop: '8px' }}>
                <button
                    onClick={() => setTheme('light')}
                    style={{ marginRight: '8px', padding: '4px 8px', background: '#fff', color: '#000', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                >
                    Light
                </button>
                <button
                    onClick={() => setTheme('dark')}
                    style={{ padding: '4px 8px', background: '#333', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                >
                    Dark
                </button>
            </div>
        </div>
    );
}
