import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import SettingsPanel from '../SettingsPanel';
import { ChartSettings } from '@/lib/types';

describe('SettingsPanel', () => {
  const mockSettings: ChartSettings = {
    showEMA12: true,
    showEMA26: true,
    showBollingerBands: true,
    showMACD: true,
    showRSI: true,
  };

  const mockOnSettingsChange = jest.fn();
  const mockOnClose = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('パネルが開いている時に表示される', () => {
    render(
      <SettingsPanel
        settings={mockSettings}
        onSettingsChange={mockOnSettingsChange}
        isOpen={true}
        onClose={mockOnClose}
      />
    );

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('チャート設定')).toBeInTheDocument();
  });

  it('パネルが閉じている時に表示されない', () => {
    render(
      <SettingsPanel
        settings={mockSettings}
        onSettingsChange={mockOnSettingsChange}
        isOpen={false}
        onClose={mockOnClose}
      />
    );

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('すべてのチェックボックスが表示される', () => {
    render(
      <SettingsPanel
        settings={mockSettings}
        onSettingsChange={mockOnSettingsChange}
        isOpen={true}
        onClose={mockOnClose}
      />
    );

    expect(screen.getByLabelText(/EMA12/)).toBeInTheDocument();
    expect(screen.getByLabelText(/EMA26/)).toBeInTheDocument();
    expect(screen.getByLabelText(/ボリンジャーバンド/)).toBeInTheDocument();
    expect(screen.getByLabelText(/MACDパネル/)).toBeInTheDocument();
    expect(screen.getByLabelText(/RSIパネル/)).toBeInTheDocument();
  });

  it('チェックボックスの状態が正しく反映される', () => {
    render(
      <SettingsPanel
        settings={mockSettings}
        onSettingsChange={mockOnSettingsChange}
        isOpen={true}
        onClose={mockOnClose}
      />
    );

    expect(screen.getByLabelText(/EMA12/)).toBeChecked();
    expect(screen.getByLabelText(/EMA26/)).toBeChecked();
    expect(screen.getByLabelText(/ボリンジャーバンド/)).toBeChecked();
    expect(screen.getByLabelText(/MACDパネル/)).toBeChecked();
    expect(screen.getByLabelText(/RSIパネル/)).toBeChecked();
  });

  it('チェックボックスをクリックするとonSettingsChangeが呼ばれる', () => {
    render(
      <SettingsPanel
        settings={mockSettings}
        onSettingsChange={mockOnSettingsChange}
        isOpen={true}
        onClose={mockOnClose}
      />
    );

    const ema12Checkbox = screen.getByLabelText(/EMA12/);
    fireEvent.click(ema12Checkbox);

    expect(mockOnSettingsChange).toHaveBeenCalledWith({
      ...mockSettings,
      showEMA12: false,
    });
  });

  it('閉じるボタンをクリックするとonCloseが呼ばれる', () => {
    render(
      <SettingsPanel
        settings={mockSettings}
        onSettingsChange={mockOnSettingsChange}
        isOpen={true}
        onClose={mockOnClose}
      />
    );

    const closeButton = screen.getByLabelText('設定パネルを閉じる');
    fireEvent.click(closeButton);

    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  it('ESCキーを押すとonCloseが呼ばれる', () => {
    render(
      <SettingsPanel
        settings={mockSettings}
        onSettingsChange={mockOnSettingsChange}
        isOpen={true}
        onClose={mockOnClose}
      />
    );

    fireEvent.keyDown(document, { key: 'Escape' });

    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  it('背景オーバーレイをクリックするとonCloseが呼ばれる', () => {
    render(
      <SettingsPanel
        settings={mockSettings}
        onSettingsChange={mockOnSettingsChange}
        isOpen={true}
        onClose={mockOnClose}
      />
    );

    const overlay = screen.getByRole('dialog').previousSibling as HTMLElement;
    fireEvent.click(overlay);

    expect(mockOnClose).toHaveBeenCalledTimes(1);
  });

  it('各指標のチェックボックスが個別に動作する', () => {
    render(
      <SettingsPanel
        settings={mockSettings}
        onSettingsChange={mockOnSettingsChange}
        isOpen={true}
        onClose={mockOnClose}
      />
    );

    // EMA26のチェックを外す
    fireEvent.click(screen.getByLabelText(/EMA26/));
    expect(mockOnSettingsChange).toHaveBeenCalledWith({
      ...mockSettings,
      showEMA26: false,
    });

    // MACDパネルのチェックを外す
    fireEvent.click(screen.getByLabelText(/MACDパネル/));
    expect(mockOnSettingsChange).toHaveBeenCalledWith({
      ...mockSettings,
      showMACD: false,
    });
  });
});
