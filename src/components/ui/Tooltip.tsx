'use client';

import { useState, useRef, useEffect } from 'react';

interface TooltipProps {
    children: React.ReactNode;
    content: React.ReactNode;
    position?: 'top' | 'bottom' | 'left' | 'right';
    delay?: number;
    className?: string;
    maxWidth?: string;
    disabled?: boolean;
    alwaysVisible?: boolean;
}

export default function Tooltip({
    children,
    content,
    position = 'top',
    delay = 300,
    className = '',
    maxWidth = 'max-w-xs',
    disabled = false,
    alwaysVisible = false
}: TooltipProps) {
    const [isVisible, setIsVisible] = useState(alwaysVisible);
    const [coords, setCoords] = useState({ x: 0, y: 0 });
    const childRef = useRef<HTMLDivElement>(null);
    const tooltipRef = useRef<HTMLDivElement>(null);
    const timerRef = useRef<NodeJS.Timeout | null>(null);

    const calculatePosition = () => {
        if (!childRef.current || !tooltipRef.current) return;

        const childRect = childRef.current.getBoundingClientRect();
        const tooltipRect = tooltipRef.current.getBoundingClientRect();

        const bodyWidth = document.body.clientWidth;
        const bodyHeight = document.body.clientHeight;

        let x = 0;
        let y = 0;

        switch (position) {
            case 'top':
                x = childRect.left + (childRect.width / 2) - (tooltipRect.width / 2);
                y = childRect.top - tooltipRect.height - 8;
                break;
            case 'bottom':
                x = childRect.left + (childRect.width / 2) - (tooltipRect.width / 2);
                y = childRect.bottom + 8;
                break;
            case 'left':
                x = childRect.left - tooltipRect.width - 8;
                y = childRect.top + (childRect.height / 2) - (tooltipRect.height / 2);
                break;
            case 'right':
                x = childRect.right + 8;
                y = childRect.top + (childRect.height / 2) - (tooltipRect.height / 2);
                break;
        }

        // Adjust for viewport edges
        if (x < 10) x = 10;
        if (x + tooltipRect.width > bodyWidth - 10) x = bodyWidth - tooltipRect.width - 10;
        if (y < 10) y = 10;
        if (y + tooltipRect.height > bodyHeight - 10) y = bodyHeight - tooltipRect.height - 10;

        setCoords({ x, y });
    };

    const showTooltip = () => {
        if (disabled) return;

        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => {
            setIsVisible(true);
        }, delay);
    };

    const hideTooltip = () => {
        if (disabled) return;
        if (alwaysVisible) return;

        if (timerRef.current) clearTimeout(timerRef.current);
        setIsVisible(false);
    };

    useEffect(() => {
        if (isVisible) {
            calculatePosition();
            window.addEventListener('scroll', hideTooltip);
            window.addEventListener('resize', calculatePosition);
        }

        return () => {
            if (timerRef.current) clearTimeout(timerRef.current);
            window.removeEventListener('scroll', hideTooltip);
            window.removeEventListener('resize', calculatePosition);
        };
    }, [isVisible]);

    const tooltipClasses = {
        top: 'mb-2',
        bottom: 'mt-2',
        left: 'mr-2',
        right: 'ml-2'
    };

    const tooltipArrowClasses = {
        top: 'bottom-0 -translate-x-1/2 left-1/2 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-gray-800',
        bottom: 'top-0 -translate-x-1/2 left-1/2 border-l-8 border-r-8 border-b-8 border-l-transparent border-r-transparent border-b-gray-800',
        left: 'right-0 -translate-y-1/2 top-1/2 border-t-8 border-b-8 border-l-8 border-t-transparent border-b-transparent border-l-gray-800',
        right: 'left-0 -translate-y-1/2 top-1/2 border-t-8 border-b-8 border-r-8 border-t-transparent border-b-transparent border-r-gray-800'
    };

    return (
        <div className="inline-block relative" onMouseEnter={showTooltip} onMouseLeave={hideTooltip}>
            <div ref={childRef}>{children}</div>
            {isVisible && (
                <div
                    ref={tooltipRef}
                    className={`fixed z-50 p-2 text-sm text-white bg-gray-800 rounded shadow-lg ${maxWidth} ${className}`}
                    style={{ left: coords.x, top: coords.y }}
                >
                    {content}
                </div>
            )}
        </div>
    );
}
