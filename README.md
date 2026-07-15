# KampusMarket

Aplikasi MVP marketplace jual-beli barang bekas mahasiswa, dibangun dengan **React Native + Expo**, memenuhi ketentuan UAS Praktikum Pemrograman Mobile (Flexbox, Component Architecture, Lists, State Management, Forms, Navigation, Networking). Data produk diambil dari [DummyJSON](https://dummyjson.com/products).

## Cara Menjalankan

```bash
npm install
npx expo start
```

Scan QR code dengan aplikasi **Expo Go** (Android/iOS), atau tekan `a` untuk emulator Android / `i` untuk simulator iOS / `w` untuk web.

### Akun untuk login

- **Akun demo DummyJSON**: username `emilys`, password `emilyspass` (lihat daftar akun lain di https://dummyjson.com/users).
- Atau buat akun baru sendiri lewat halaman **Daftar Akun** — akun akan tersimpan secara lokal di perangkat (AsyncStorage) dan bisa dipakai login berulang kali.

## Struktur Proyek

```
KampusMarket/
├── App.js                     # Entry point, bungkus semua Provider + navigasi
├── src/
│   ├── theme.js                # Design tokens (warna, spacing, font) bersama
│   ├── api/products.js         # Semua panggilan ke DummyJSON (produk, kategori, login)
│   ├── context/
│   │   ├── AuthContext.js      # State login/register/logout (persist via AsyncStorage)
│   │   └── CartContext.js      # State keranjang/wishlist
│   ├── components/             # Komponen reusable
│   │   ├── AppButton.js
│   │   ├── InputField.js
│   │   ├── ProductCard.js
│   │   ├── CategoryChip.js
│   │   └── StatusView.js       # loading / error / empty state
│   ├── navigation/
│   │   ├── RootNavigator.js        # Gate: Auth flow vs Main tabs
│   │   ├── AuthNavigator.js        # Stack: Login, Register
│   │   ├── MainTabNavigator.js     # Tab: Home, Keranjang, Profil
│   │   └── HomeStackNavigator.js   # Stack: Katalog -> Detail Produk
│   └── screens/
│       ├── LoginScreen.js
│       ├── RegisterScreen.js
│       ├── HomeScreen.js           # Katalog produk (FlatList + search + filter)
│       ├── ProductDetailScreen.js
│       ├── CartScreen.js
│       └── ProfileScreen.js
```

## Pemenuhan Ketentuan Wajib

| Aspek | Implementasi |
|---|---|
| **1. Layout (Flexbox)** | Semua screen (`LoginScreen`, `HomeScreen`, `ProductDetailScreen`, dst.) memakai `Flexbox` murni (`flex`, `flexDirection`, `flexBasis: '48%'` pada `ProductCard` untuk grid 2 kolom) sehingga otomatis menyesuaikan lebar layar HP apa pun, tanpa nilai posisi absolut. |
| **2. Komponen reusable** | 5 komponen dipakai berulang di banyak tempat: `AppButton`, `InputField`, `ProductCard`, `CategoryChip`, `StatusView`. |
| **3. Lists** | `HomeScreen` memakai `FlatList` dua dimensi (produk, `numColumns={2}`) dan `FlatList` horizontal (chip kategori), dengan `initialNumToRender`, `maxToRenderPerBatch`, `windowSize` untuk performa. |
| **4. State & Hooks** | Pencarian (`useState` + debounce `useEffect` 300ms) dan filter kategori (`useState`) digabung lewat `useMemo` di `HomeScreen`, sehingga daftar ter-filter tanpa membuat UI lag. |
| **5. Form & validasi** | `LoginScreen` (username, password ≥ 5 karakter) dan `RegisterScreen` (nama wajib, email regex, password ≥ 6 karakter, konfirmasi password) divalidasi di client sebelum dikirim/disimpan. |
| **6. Navigasi** | `RootNavigator` bertindak sebagai gate: user harus login (`AuthNavigator`) dulu sebelum bisa mengakses `MainTabNavigator` (tab Home / Keranjang / Profil). Dari Home bisa masuk ke Detail Produk lewat `HomeStackNavigator`. |
| **7. API/Networking** | `src/api/products.js` mengambil data dari `dummyjson.com` dengan penanganan status jelas: **loading** (spinner), **success** (list produk), **error** (pesan + tombol "Coba Lagi") lewat komponen `StatusView`, tanpa membuat aplikasi crash (try/catch + timeout). |

## Catatan Teknis

- State login disimpan di `AsyncStorage` agar sesi bertahan walau aplikasi ditutup.
- Registrasi akun baru disimpan secara lokal (tidak benar-benar membuat user baru di server DummyJSON, karena DummyJSON hanya API simulasi/read-mostly) — sesuai arahan soal "gunakan API DummyJSON ... untuk simulasi login".
- Bisa dikembangkan lebih lanjut: penyimpanan keranjang persisten, pagination produk, upload foto barang, chat pembeli-penjual.
