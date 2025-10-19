import { memo } from 'react';

interface ErrorDisplayProps {
  message: string;
  onRetry?: () => void;
}

function ErrorDisplay({ message, onRetry }: ErrorDisplayProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gray-50">
      <div 
        className="bg-red-50 border border-red-200 rounded-lg p-6 md:p-8 max-w-md w-full shadow-sm"
        role="alert"
        aria-live="assertive"
        aria-atomic="true"
      >
        <h2 className="text-red-800 text-lg md:text-xl font-semibold mb-3">
          エラーが発生しました
        </h2>
        <p className="text-red-600 mb-6 text-sm md:text-base" id="error-message">
          {message}
        </p>
        {onRetry && (
          <button
            onClick={onRetry}
            className="w-full md:w-auto bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 font-medium"
            aria-label="データの読み込みを再試行"
            aria-describedby="error-message"
          >
            再試行
          </button>
        )}
      </div>
    </div>
  );
}

// React.memoでコンポーネントをメモ化（パフォーマンス最適化）
export default memo(ErrorDisplay);
