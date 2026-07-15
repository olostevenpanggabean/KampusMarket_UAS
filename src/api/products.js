// Semua akses jaringan (networking) aplikasi KampusMarket dipusatkan di sini,
// supaya screen tidak perlu tahu detail endpoint/URL DummyJSON.

const BASE_URL = 'https://dummyjson.com';

/**
 * Helper generik untuk fetch + timeout + error handling yang konsisten.
 * Melempar Error dengan pesan yang ramah supaya UI bisa menampilkan
 * status "gagal memuat" tanpa membuat aplikasi crash.
 */
async function request(path, options = {}, timeoutMs = 10000) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(`${BASE_URL}${path}`, {
      ...options,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
    });

    if (!response.ok) {
      let message = `Request gagal (status ${response.status})`;
      try {
        const errBody = await response.json();
        if (errBody?.message) message = errBody.message;
      } catch (_) {
        // response tidak berupa JSON, abaikan
      }
      throw new Error(message);
    }

    return await response.json();
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new Error('Koneksi timeout. Periksa jaringan internet Anda.');
    }
    throw error;
  } finally {
    clearTimeout(timeout);
  }
}

/** Ambil daftar produk (dengan limit besar supaya cukup untuk demo pencarian/filter). */
export function fetchProducts({ limit = 100, skip = 0 } = {}) {
  return request(`/products?limit=${limit}&skip=${skip}`);
}

/** Ambil detail 1 produk berdasarkan id. */
export function fetchProductById(id) {
  return request(`/products/${id}`);
}

/** Ambil daftar kategori produk (untuk filter chips). */
export function fetchCategories() {
  return request('/products/categories');
}

/** Cari produk berdasarkan keyword (server-side search, dipakai sebagai fallback). */
export function searchProductsRemote(query) {
  return request(`/products/search?q=${encodeURIComponent(query)}`);
}

/**
 * Simulasi login memakai endpoint auth DummyJSON.
 * Akun uji dari DummyJSON, contoh: username "emilys", password "emilyspass".
 */
export function loginRequest(username, password) {
  return request('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ username, password, expiresInMins: 60 }),
  });
}
