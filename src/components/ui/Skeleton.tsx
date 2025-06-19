interface SkeletonProps {
    className?: string;
    variant?: 'default' | 'circle' | 'card' | 'text';
    repeat?: number;
    width?: string | number;
    height?: string | number;
}

export default function Skeleton({
    className = '',
    variant = 'default',
    repeat = 1,
    width,
    height
}: SkeletonProps) {
    const styleProps: React.CSSProperties = {
        ...(width ? { width: typeof width === 'number' ? `${width}px` : width } : {}),
        ...(height ? { height: typeof height === 'number' ? `${height}px` : height } : {}),
    };

    const variantClasses = {
        default: 'bg-gray-200 rounded',
        circle: 'bg-gray-200 rounded-full',
        card: 'bg-gray-200 rounded-lg',
        text: 'bg-gray-200 rounded h-4',
    };

    if (repeat > 1) {
        return (
            <div className="flex flex-col gap-2">
                {Array.from({ length: repeat }).map((_, index) => (
                    <div
                        key={index}
                        style={styleProps}
                        className={`animate-pulse ${variantClasses[variant]} ${className}`}
                    />
                ))}
            </div>
        );
    }

    return (
        <div
            className={`animate-pulse ${variantClasses[variant]} ${className}`}
            style={styleProps}
        />
    );
}
