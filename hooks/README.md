# Custom Hooks

## useChartSettings

チャート表示設定を管理するカスタムフック。設定はブラウザのローカルストレージに自動保存され、ページ再読み込み時に復元されます。

### Usage

```tsx
import { useChartSettings } from '@/hooks/useChartSettings';

function MyComponent() {
  const { settings, updateSettings } = useChartSettings();

  return (
    <div>
      <label>
        <input
          type="checkbox"
          checked={settings.showEMA12}
          onChange={(e) => updateSettings({ showEMA12: e.target.checked })}
        />
        Show EMA12
      </label>
      
      <label>
        <input
          type="checkbox"
          checked={settings.showEMA26}
          onChange={(e) => updateSettings({ showEMA26: e.target.checked })}
        />
        Show EMA26
      </label>
      
      <label>
        <input
          type="checkbox"
          checked={settings.showBollingerBands}
          onChange={(e) => updateSettings({ showBollingerBands: e.target.checked })}
        />
        Show Bollinger Bands
      </label>
      
      <label>
        <input
          type="checkbox"
          checked={settings.showMACD}
          onChange={(e) => updateSettings({ showMACD: e.target.checked })}
        />
        Show MACD
      </label>
      
      <label>
        <input
          type="checkbox"
          checked={settings.showRSI}
          onChange={(e) => updateSettings({ showRSI: e.target.checked })}
        />
        Show RSI
      </label>
    </div>
  );
}
```

### API

#### Return Value

```typescript
{
  settings: ChartSettings;
  updateSettings: (newSettings: Partial<ChartSettings>) => void;
}
```

#### ChartSettings Type

```typescript
interface ChartSettings {
  showEMA12: boolean;
  showEMA26: boolean;
  showBollingerBands: boolean;
  showMACD: boolean;
  showRSI: boolean;
}
```

### Features

- **Default Settings**: すべての指標がデフォルトで有効（true）
- **Persistent Storage**: 設定はローカルストレージに自動保存
- **Auto Restore**: ページ再読み込み時に設定を自動復元
- **Partial Updates**: 一部の設定のみを更新可能
- **Error Handling**: ローカルストレージのエラーを適切に処理

### Storage

- **Storage Key**: `chartSettings`
- **Format**: JSON
- **Location**: `localStorage`

### Requirements Satisfied

- **12.9**: 設定変更時にブラウザのローカルストレージに保存
- **12.10**: ページ再読み込み時に保存された設定を復元
