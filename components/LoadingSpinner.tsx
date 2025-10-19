import { memo } from 'react';

interface LoadingSpinnerProps {
  message?: string;
}

function LoadingSpinner({ message }: LoadingSpinnerProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gray-50">
      <div className="relative w-16 h-16 md:w-20 md:h-20">
        <div className="absolute top-0 left-0 w-full h-full border-4 border-blue-200 rounded-full"></div>
        <div className="absolute top-0 left-0 w-full h-full border-4 border-blue-600 rounded-full border-t-transparent animate-spin"></div>
      </div>
      {message && (
        <p className="mt-6 text-gray-600 text-center text-sm md:text-base font-medium">{message}</p>
      )}
    </div>
  );
}

// React.memoでコンポーネントをメモ化（パフォーマンス最適化）
export default memo(LoadingSpinner);
