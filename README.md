# World Bank Population Dashboard

Dashboard React untuk menampilkan visualisasi data populasi Amerika Serikat berdasarkan World Bank Public API. Project ini dibuat sebagai technical test Front End Engineer dengan fokus pada chart, filter tahun, integrasi API, struktur kode yang rapi, dan responsive layout.

Live Demo > https://worldbank-nolimit.vercel.app/

## Test Requirement

Public API:

```txt
https://api.worldbank.org/v2/country/US/indicator/SP.POP.TOTL?date=2012:2016&format=json
```

Kriteria tugas:

- Membuat line chart dari API dan menampilkan nilai populasi per tahun.
- Membuat pie chart dari API dan menampilkan nilai populasi per tahun.
- Membuat interaksi filter date range berdasarkan tahun.
- Chart otomatis berubah sesuai range tahun yang dipilih.
- Membuat responsive layout untuk tablet sampai layar lebar.
- Dibuat menggunakan ReactJS.

## Features

- Population trend line chart.
- Population distribution pie chart.
- Dynamic start year dan end year filter.
- Summary cards:
  - Latest Population
  - Growth Trend
  - Years Available
- Data fetched secara langsung dari World Bank API menggunakan Axios.
- Loading state dan error state untuk proses fetch data.
- Responsive dashboard layout dengan sidebar, topbar, cards, filter, dan chart area.
- Refactored business logic pada utility file agar component tetap fokus untuk render UI.
- Dark mode dan light mode dengan toggle pada topbar.
- Splash screen awal menggunakan logo US dari folder assets.

## Tech Stack

- React
- Vite
- JavaScript ES6+
- Material UI
- MUI Icons
- Recharts
- Axios
- ESLint

## API Data Mapping

World Bank API mengembalikan response dalam format array. Data populasi berada pada index kedua response, yaitu `response[1]`.

Contoh data dari API:

```json
{
  "indicator": {
    "id": "SP.POP.TOTL",
    "value": "Population, total"
  },
  "country": {
    "id": "US",
    "value": "United States"
  },
  "date": "2016",
  "value": 324353340
}
```

Mapping yang digunakan di aplikasi:

```js
{
  year: item.date,
  value: item.value
}
```

Data kemudian diurutkan ascending berdasarkan tahun agar chart terbaca dari 2012 sampai 2016.

## Project Structure

```txt
src/
|
├── api/
│   └── populationApi.js
|
├── assets/
│   └── usa-sphere-flag-logo.png
|
├── components/
│   ├── charts/
│   │   ├── LineChartPopulation.jsx
│   │   └── PieChartPopulation.jsx
│   |
│   ├── filters/
│   │   └── YearRangeFilter.jsx
│   |
│   └── layout/
│       ├── Layout.jsx
│       ├── Sidebar.jsx
│       ├── SplashScreen.jsx
│       └── Topbar.jsx
|
├── hooks/
│   ├── useElementSize.js
│   └── usePopulation.js
|
├── pages/
│   └── Dashboard.jsx
|
├── utils/
│   └── populationUtils.js
|
├── theme/
│   └── appTheme.js
|
├── App.jsx
├── index.css
└── main.jsx
```

## Main Implementation

### API Layer

File: `src/api/populationApi.js`

- Mengambil data dari World Bank API.
- Melakukan validasi sederhana terhadap response.
- Mapping response menjadi format `{ year, value }`.
- Mengurutkan data berdasarkan tahun.

### Custom Hook

File: `src/hooks/usePopulation.js`

- Menjalankan fetch data saat aplikasi pertama kali dirender.
- Menyediakan `data`, `loading`, dan `error`.

File: `src/hooks/useElementSize.js`

- Mengukur ukuran container chart menggunakan `ResizeObserver`.
- Membantu Recharts menerima width dan height valid saat render.

### Utility Logic

File: `src/utils/populationUtils.js`

Berisi logic yang dipisahkan dari component:

- Format angka populasi.
- Format angka jutaan untuk Y-axis chart.
- Ambil daftar tahun tersedia.
- Menentukan default selected year range.
- Filter data berdasarkan range tahun.
- Hitung data summary cards.
- Konfigurasi warna chart.

### Dashboard Page

File: `src/pages/Dashboard.jsx`

- Menggabungkan data API, filter, summary cards, dan chart.
- Mengatur state `startYear` dan `endYear`.
- Menampilkan loading state, error state, serta content dashboard.

### Theme

File: `src/theme/appTheme.js`

- Menyediakan konfigurasi Material UI theme.
- Mendukung light mode dan dark mode.
- Mode tersimpan di `localStorage` agar preferensi user tetap tersimpan.

### Splash Screen

File: `src/components/layout/SplashScreen.jsx`

- Ditampilkan saat aplikasi pertama kali dibuka.
- Menggunakan logo US dari `src/assets/usa-sphere-flag-logo.png`.
- Memberikan transisi awal sebelum dashboard tampil.

### Charts

File: `src/components/charts/LineChartPopulation.jsx`

- Menampilkan trend populasi per tahun.
- X-axis = tahun.
- Y-axis = total populasi.
- Tooltip menampilkan nilai populasi lengkap.

File: `src/components/charts/PieChartPopulation.jsx`

- Menampilkan distribusi populasi per tahun.
- Legend menampilkan tahun.
- Tooltip menampilkan nilai populasi lengkap.

### Filter

File: `src/components/filters/YearRangeFilter.jsx`

- Select start year.
- Select end year.
- Mencegah start year lebih besar dari end year.
- Mencegah end year lebih kecil dari start year.

## Responsive Layout

| Screen Size | Layout Behavior |
| --- | --- |
| Mobile | Content 1 column, sidebar hidden, compact topbar |
| Tablet | Content tetap mudah dibaca dengan spacing responsif |
| Desktop / Wide | Sidebar fixed, topbar sticky, chart area melebar |

## UI Interaction

- User dapat memilih `Start Year` dan `End Year`.
- Line chart dan pie chart otomatis berubah berdasarkan year range.
- User dapat mengganti tampilan light mode dan dark mode dari tombol pada topbar.
- Saat aplikasi dibuka, splash screen menampilkan logo US sebelum dashboard muncul.

## Installation

Clone repository:

```bash
git clone <repository-https://github.com/rulifcode/worldbank-nolimit>
cd worldbank-dashboard
```

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Build production:

```bash
npm run build
```

Run lint:

```bash
npm run lint
```

Preview production build:

```bash
npm run preview
```

Catatan untuk Windows PowerShell: jika `npm` terkena execution policy, gunakan `npm.cmd`.

```bash
npm.cmd run dev
npm.cmd run build
npm.cmd run lint
```

## Validation

Project sudah divalidasi dengan:

```bash
npm.cmd run lint
npm.cmd run build
```

Build berhasil. Jika muncul warning chunk size dari Vite, warning tersebut berasal dari bundle dependency seperti Material UI dan Recharts, bukan error aplikasi.


## Author

Rulif Fadria Nirwansyah

Frontend Technical Assessment Project
