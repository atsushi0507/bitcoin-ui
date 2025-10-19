'use client';

import React, { useEffect } from 'react';
import { ChartSettings } from '@/lib/types';

interface SettingsPanelProps {
  settings: ChartSettings;
  onSettingsChange: (settings: ChartSettings) => void;
  isOpen: boolean;
  onClose: () => void;
}

export default function SettingsPanel({
  settings,
  onSettingsChange,
  isOpen,
  onClose,
}: SettingsPanelProps) {
  // ESCキーで閉じる機能
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  // 背景オーバーレイクリックで閉じる
  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* 背景オーバーレイ */}
      <div
        className={`
          fixed inset-0 bg-black z-40 transition-opacity duration-300
          ${isOpen ? 'bg-opacity-50' : 'bg-opacity-0 pointer-events-none'}
        `}
        onClick={handleOverlayClick}
        aria-hidden="true"
      />

      {/* 設定パネル - デスクトップ: 右側スライドイン、モバイル: 下からスライドアップ */}
      <div
        className={`
          fixed z-50 bg-white shadow-2xl transition-transform duration-300 ease-in-out
          md:top-0 md:right-0 md:h-full md:w-96
          bottom-0 left-0 right-0 h-[60vh] rounded-t-3xl
          md:rounded-none
          ${isOpen ? 'translate-y-0 md:translate-x-0' : 'translate-y-full md:translate-y-0 md:translate-x-full'}
        `}
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-title"
      >
        {/* モバイル用のドラッグハンドル */}
        <div className="md:hidden flex justify-center pt-3 pb-2">
          <div className="w-12 h-1.5 bg-gray-300 rounded-full" />
        </div>

        {/* ヘッダー */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-white">
          <div>
            <h2
              id="settings-title"
              className="text-lg font-bold text-gray-800"
            >
              チャート設定
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">
              表示する指標を選択
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100 active:bg-gray-200 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="設定パネルを閉じる"
          >
            <svg
              className="w-5 h-5 text-gray-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* コンテンツエリア */}
        <div className="px-5 py-4 overflow-y-auto custom-scrollbar h-[calc(100%-5rem)] md:h-[calc(100%-4.5rem)]">
          {/* メインチャート指標 */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
              </svg>
              <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wide">
                メインチャート指標
              </h3>
            </div>
            <div className="space-y-2.5 bg-gray-50 rounded-lg p-3">
              <CheckboxItem
                id="ema12"
                label="EMA12"
                description="12期間指数移動平均"
                color="blue"
                checked={settings.showEMA12}
                onChange={(checked) =>
                  onSettingsChange({ ...settings, showEMA12: checked })
                }
              />
              <CheckboxItem
                id="ema26"
                label="EMA26"
                description="26期間指数移動平均"
                color="orange"
                checked={settings.showEMA26}
                onChange={(checked) =>
                  onSettingsChange({ ...settings, showEMA26: checked })
                }
              />
              <CheckboxItem
                id="bollinger"
                label="ボリンジャーバンド"
                description="期間20、標準偏差2"
                color="gray"
                checked={settings.showBollingerBands}
                onChange={(checked) =>
                  onSettingsChange({ ...settings, showBollingerBands: checked })
                }
              />
            </div>
          </div>

          {/* サブパネル指標 */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <svg className="w-4 h-4 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3 3a1 1 0 000 2v8a2 2 0 002 2h2.586l-1.293 1.293a1 1 0 101.414 1.414L10 15.414l2.293 2.293a1 1 0 001.414-1.414L12.414 15H15a2 2 0 002-2V5a1 1 0 100-2H3zm11 4a1 1 0 10-2 0v4a1 1 0 102 0V7zm-3 1a1 1 0 10-2 0v3a1 1 0 102 0V8zM8 9a1 1 0 00-2 0v2a1 1 0 102 0V9z" clipRule="evenodd" />
              </svg>
              <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wide">
                サブパネル指標
              </h3>
            </div>
            <div className="space-y-2.5 bg-gray-50 rounded-lg p-3">
              <CheckboxItem
                id="macd"
                label="MACDパネル"
                description="移動平均収束拡散法"
                color="blue"
                checked={settings.showMACD}
                onChange={(checked) =>
                  onSettingsChange({ ...settings, showMACD: checked })
                }
              />
              <CheckboxItem
                id="rsi"
                label="RSIパネル"
                description="相対力指数（期間14）"
                color="purple"
                checked={settings.showRSI}
                onChange={(checked) =>
                  onSettingsChange({ ...settings, showRSI: checked })
                }
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// チェックボックスアイテムコンポーネント
interface CheckboxItemProps {
  id: string;
  label: string;
  description?: string;
  color?: 'blue' | 'orange' | 'gray' | 'purple';
  checked: boolean;
  onChange: (checked: boolean) => void;
}

function CheckboxItem({ id, label, description, color = 'blue', checked, onChange }: CheckboxItemProps) {
  const colorClasses = {
    blue: 'text-blue-600 focus:ring-blue-500',
    orange: 'text-orange-600 focus:ring-orange-500',
    gray: 'text-gray-600 focus:ring-gray-500',
    purple: 'text-purple-600 focus:ring-purple-500',
  };

  const indicatorColors = {
    blue: 'bg-blue-500',
    orange: 'bg-orange-500',
    gray: 'bg-gray-500',
    purple: 'bg-purple-500',
  };

  return (
    <label
      htmlFor={id}
      className="flex items-start gap-3 cursor-pointer group p-2.5 rounded-lg hover:bg-white transition-colors"
    >
      <input
        type="checkbox"
        id={id}
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className={`mt-0.5 w-5 h-5 border-2 border-gray-300 rounded focus:ring-2 cursor-pointer transition-all ${colorClasses[color]}`}
      />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${indicatorColors[color]}`} />
          <span className="text-sm font-semibold text-gray-800 group-hover:text-gray-900 transition-colors">
            {label}
          </span>
        </div>
        {description && (
          <p className="text-xs text-gray-500 mt-0.5 ml-5">
            {description}
          </p>
        )}
      </div>
    </label>
  );
}
