import React from 'react';

interface SkeletonProps {
  className?: string;
  variant?: 'text' | 'rectangular' | 'circular';
  width?: string | number;
  height?: string | number;
}

const Skeleton: React.FC<SkeletonProps> = ({
  className = '',
  variant = 'rectangular',
  width,
  height,
}) => {
  const variantStyles = {
    text: 'rounded',
    rectangular: 'rounded-lg',
    circular: 'rounded-full',
  };

  const style: React.CSSProperties = {
    width: width,
    height: height,
  };

  return (
    <div
      className={`bg-neutral-200 dark:bg-neutral-700 animate-pulse ${variantStyles[variant]} ${className}`}
      style={style}
    />
  );
};

export const EarringCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-sm overflow-hidden">
      <Skeleton className="aspect-square" />
      <div className="p-4 space-y-3">
        <Skeleton variant="text" className="h-5 w-3/4" />
        <div className="flex items-center gap-2">
          <Skeleton variant="circular" className="w-4 h-4" />
          <Skeleton variant="text" className="h-4 w-20" />
        </div>
        <div className="flex items-center justify-between">
          <Skeleton variant="text" className="h-6 w-16" />
          <Skeleton variant="rectangular" className="h-8 w-20 rounded-lg" />
        </div>
      </div>
    </div>
  );
};

export default Skeleton;
