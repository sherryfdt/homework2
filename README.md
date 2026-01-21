# Sherry 個人行銷網頁 - 逐浪而居的追海者

一個極致美感的個人行銷網頁，採用沉浸式海洋風格設計，展示全球十大海景勝地。

## 📋 專案簡介

這是一個單頁面個人行銷網頁，採用現代化的設計風格和流暢的動畫效果。網頁以海洋為主題，展示 Sherry 的個人資訊以及全球十大海景勝地。

## ✨ 主要功能

### 1. Hero Header (首屏)
- 全螢幕海景動態背景
- 漸層動畫效果
- 呼籲行動按鈕（平滑滾動到海景區塊）

### 2. About & Contact (個人名片區)
- 圓形個人大頭貼
- 個人簡介
- 聯繫資訊（Email、Phone）
- 社群媒體圖標（FB、IG、LinkedIn）

### 3. The Ocean Top 10 (核心功能區)
- 動態渲染 10 個海景卡片
- 每個卡片包含：
  - 高品質圖片
  - 景點名稱和位置
  - 簡短介紹
  - 查看詳細地圖按鈕

## 🛠️ 技術架構

- **HTML5** - 網頁結構
- **Tailwind CSS** - 快速構建高質感 UI（CDN 版本）
- **TypeScript** - 動畫控制邏輯（定義了 Beach Interface）
- **JavaScript** - 編譯後的動畫腳本
- **Font Awesome** - 圖標庫

## 📁 專案結構

```
homework2/
├── index.html      # 主頁面檔案
├── main.ts         # TypeScript 原始碼（定義 Beach Interface）
├── main.js         # 編譯後的 JavaScript
└── README.md       # 專案說明文件
```

## 🎨 視覺風格

- **主題**：沉浸式海洋風格 (Immersive Ocean Experience)
- **配色**：
  - 深海藍 (#002B5B)
  - 薄荷綠 (#BFFFF0)
  - 珍珠白 (#F9F9F9)
- **設計元素**：
  - 毛玻璃效果 (Glassmorphism)
  - 平滑捲動 (Smooth Scroll)
  - 卡片懸停動畫 (Hover Effects)
  - 捲動觸發淡入動畫

## 🚀 使用方法

### 方法 1：直接開啟（最簡單）
1. 在檔案管理器中找到 `index.html`
2. 雙擊檔案，或右鍵選擇「用瀏覽器開啟」

### 方法 2：使用本地伺服器（推薦）
```bash
# 進入專案目錄
cd /home/sherry/task3_test/homework2

# 使用 Python 啟動本地伺服器
python3 -m http.server 8002

# 在瀏覽器中訪問
# http://localhost:8002
```

## 💻 TypeScript 介面定義

```typescript
interface Beach {
    id: number;
    name: string;
    location: string;
    description: string;
    imageUrl: string;
    link: string;
}
```

## 🌊 全球十大海景

1. 馬爾地夫 - 蘭達吉拉瓦魯島
2. 希臘 - 聖托里尼沉船灣
3. 法屬波里尼西亞 - Bora Bora
4. 澳洲 - 聖靈群島白天堂沙灘
5. 菲律賓 - 巴拉望愛妮島
6. 塞席爾 - 德阿讓海灘
7. 義大利 - 阿瑪菲海岸
8. 冰島 - 維克黑沙灘
9. 模里西斯 - 水下瀑布
10. 台灣 - 墾丁龍磐大草原

## 🎯 功能特色

- ✨ 極致美感的視覺設計
- 🎬 流暢的動畫效果
- 📱 完整的響應式設計
- 🖱️ 互動式卡片懸停效果
- 🎨 毛玻璃效果與漸層背景
- ⚡ 使用 TypeScript 定義介面
- 🔄 動態 DOM 渲染
- 📜 捲動觸發淡入動畫

## 🌐 瀏覽器相容性

- ✅ Chrome（推薦）
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Opera

## 📝 注意事項

1. **網路連線**：網頁使用 Unsplash 圖片和 CDN 資源，需要網路連線
2. **TypeScript 編譯**：如需修改 `main.ts`，需要編譯為 `main.js`
3. **響應式設計**：已針對各種螢幕尺寸進行優化

## 📄 授權

此專案僅供學習與個人使用。

## 👤 作者

Sherry | 逐浪而居的追海者

---

**最後更新**：2024年
