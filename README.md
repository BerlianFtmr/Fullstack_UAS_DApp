# Penjelasan Project UAS Pemrograman Web
* Nama : Berlian Fatma Riyani
* Nim : 241111053
* Kelas : Infromatika 2024 B

## Tentang Project

Project ini adalah pelacak donasi berbasis bloskchain yang memungkinkan user untuk mengirim donasi dalam bentuk ETH beserta pesan personal yang akan tersimpan secara permanen di blokchain. Aplikasi ini terdiri dari 3 komponen yaitu Frontend, Backend, dan Smart Contract, dimana Frontend dibangun menggunakan React, Backend menggunakan express.js, dan Smart Contract yang ditylis dengan Solidity dan di-deploy ke jaringan testnet Sepolia.

## Fitur Utama

### Integrasi E-Wallet MetaMask
Aplikasi ini memiliki fitur untuk mengkoneksikan E-wallet MetaMask user. Stelah terhubung, pengguna dapat melihat saldo ETH yang tersedia di dompet mereka secara real time. Proses koneksi E-Wallet dilakukan melalui interface MetaMask browser extention yang meminta persetujuan dari user.

### Sistem Donasi
User dapat mengirim donasi dlaam bentuk ETH ke smart cointract yang telah di deploy. Setiap donasi dapat disertai dengan pesan personal yang akan disimpan bersama data donasi di blockchain. Sistem ini memastikan transparansi karena semua transaksi tercatat secara publik dan tidak dapat diubah.

### Pelacakan Transaksi
Aplikasi menyediakan daftar lengkap dari semua donasi yang telah dilakukan. Data transaksi diambil dari dua sumber yaitu backend API dan langsung dari smart contract. Setiap transaksi menampilkan informasi seperti alamat pengirim, jumlah donasi, pesan, dan waktu transaksi.

### Validasi Jaringan
Sebelum melakukan donasi, aplikasi akan memvalidasi bahwa pengguna terhubung ke jaringan Sepolia testnet. Jika pengguna berada di jaringan yang salah, sistem akan memberikan peringatan dan meminta pengguna untuk beralih ke jaringan yang sesuai.

### Pembaruan Real Time
Data saldo dan daftar donasi akan diperbarui secara otomatis setelah terjadi transaksi baru. Pengguna tidak perlu me-refresh halaman secara manual untuk melihat perubahan data terbaru.

### Desain Responsif
Antarmuka aplikasi dirancang untuk bekerja dengan baik pada berbagai ukuran layar, baik perangkat desktop maupun mobile. Tata letak akan menyesuaikan secara otomatis memberikan pengalaman pengguna yang optimal.

## Error Handling
Sistem memiliki mekanisme penanganan error yang komprehensif. Pesan error yang ditampilkan kepada pengguna bersifat informatif dan mudah dipahami, membantu pengguna mengidentifikasi dan mengatasi masalah yang mungkin terjadi selama proses transaksi.

## Tech yang di gunakan

### Frontend
Frontend aplikasi dibangun menggunakan React versi 18.3.1 sebagai library JavaScript utama. Vite versi 6.0.1 digunakan sebagai build tool untuk memberikan pengalaman pengembangan yang cepat dengan fitur hot module replacement. Interaksi dengan blockchain dilakukan menggunakan Ethers.js versi 6.16.0, sebuah library JavaScript yang memungkinkan komunikasi dengan Ethereum blockchain. MetaMask browser extension diintegrasikan untuk manajemen dompet dan petanganan transaksi. Styling dilakukan menggunakan CSS murni tanpa framework tambahan.

### Backend
Backend dibangun menggunakan Node.js dengan framework Express versi 5.2.1. Server menyediakan RESTful API yang dapat diakses oleh frontend. Middleware CORS diaktifkan untuk mengizinkan request dari domain yang berbeda. Data transaksi disimpan dalam format JSON dan server memiliki mekanisme error handling yang proper untuk menangani berbagai skenario error yang mungkin terjadi.

### Blockchain
Smart contract ditulis menggunakan bahasa Solidity versi 0.8.19. Framework Hardhat digunakan untuk lingkungan pengembangan, kompilasi, testing, dan deployment smart contract. Library OpenZeppelin Contracts digunakan untuk memastikan implementasi smart contract yang aman dan telah teruji. Smart contract saat ini telah di-deploy ke jaringan Sepolia testnet.

## Struktur Directori

```
DAPP/
├── frontend/                    # Direktori aplikasi frontend
│   ├── src/
│   │   ├── components/          # Berisi komponen-komponen React
│   │   │   ├── WalletConnect.jsx       # Komponen koneksi MetaMask
│   │   │   ├── BalanceDisplay.jsx      # Komponen tampilan saldo
│   │   │   └── TransactionList.jsx     # Komponen daftar transaksi
│   │   ├── contracts/           # Berisi ABI smart contract
│   │   │   └── abi.json                # ABI untuk interaksi dengan smart contract
│   │   ├── App.jsx              # Komponen utama aplikasi
│   │   └── main.jsx             # Titik masuk aplikasi
│   ├── public/                  # Aset statis
│   ├── index.html               # File HTML utama
│   ├── vite.config.js           # Konfigurasi Vite
│   └── package.json             # Dependensi frontend
├── backend/                     # Direktori aplikasi backend
│   ├── routes/                  # Route API
│   │   └── transactions.js      # Route untuk transaksi
│   ├── server.js                # File server utama
│   └── package.json             # Dependensi backend
├── smart-contracts/             # Direktori smart contract
│   ├── contracts/               # Source code Solidity
│   │   └── DonationContract.sol # Smart contract utama
│   ├── scripts/                 # Script deployment
│   │   └── deploy.js            # Script deploy smart contract
│   ├── hardhat.config.js        # Konfigurasi Hardhat
│   └── package.json             # Dependensi smart contract
├── .gitignore                   # File ignore untuk Git
└── README.md                    # Dokumentasi proyek
```

## Smart Contract

Smart contract `DonationContract` telah di-deploy ke jaringan Sepolia testnet pada alamat berikut:

```
0x87F8A8Ff03d04b63031DEC5D04F488875E5416F3
```

## Panduan Instalasi

### Langkah 1 - Menyiapkan Lingkungan Pengembangan

Sebelum memulai instalasi, pastikan komputer telah memiliki software berikut:

1. **Node.js** - Download dan install Node.js versi 18 atau lebih tinggi dari website resmi nodejs.org. Untuk memeriksa apakah Node.js sudah terinstall, buka terminal dan jalankan perintah:
   ```bash
   node --version
   ```
   Versi Node.js harus 18 atau lebih tinggi.

2. **npm** - npm biasanya sudah terinstall bersamaan dengan Node.js. Untuk memeriksanya, jalankan:
   ```bash
   npm --version
   ```

3. **MetaMask Browser Extension** - Install MetaMask extension pada browser (Chrome, Firefox, Brave, atau Edge). MetaMask diperlukan untuk mengelola dompet Ethereum dan metangani transaksi.

4. **Sepolia Testnet ETH** - Untuk melakukan testing, memerlukan ETH di jaringan Sepolia testnet. ETH testnet dapat diperoleh secara gratis dari faucet seperti sepoliafaucet.com.

### Langkah 2 - Mendapatkan Source Code Proyek

Jika mengclone dari repository Git, jalankan perintah berikut di terminal:

```bash
git clone <repository-url>
cd web3-dapp-uas
```

Jika memiliki file proyek secara langsung, pastikan berada di direktori root proyek.

### Langkah 3 - Menginstal Dependensi Frontend

Frontend menggunakan React dan Vite sebagai teknologi utamanya. Berikut adalah langkah-langkah untuk menginstal semua dependensi yang diperlukan:

1. Buka terminal dan arahkan ke direktori frontend:
   ```bash
   cd frontend
   ```

2. Jalankan perintah untuk menginstal semua dependensi:
   ```bash
   npm install
   ```

3. Tunggu proses instalasi selesai. npm akan mengunduh semua package yang diperlukan sesuai yang terdefinisi dalam file package.json. Package utama yang diinstal meliputi React, Vite, Ethers.js, dan dependensi pendukung lainnya.

### Langkah 4 - Menginstal Dependensi Backend

Backend menggunakan Express.js sebagai framework utamanya. Ikuti langkah-langkah berikut:

1. Dari direktori root proyek, arahkan ke direktori backend:
   ```bash
   cd ../backend
   ```

2. Jalankan perintah instalasi dependensi:
   ```bash
   npm install
   ```

3. Tunggu proses instalasi selesai. Package yang diinstal meliputi Express, CORS, dotenv, dan nodemon untuk development.

### Langkah 5 - Menginstal Dependensi Smart Contract

Untuk pengembangan dan deployment smart contract, diperlukan dependensi khusus:

1. Arahkan ke direktori smart-contracts:
   ```bash
   cd ../smart-contracts
   ```

2. Jalankan perintah instalasi:
   ```bash
   npm install
   ```

3. Package yang diinstal meliputi Hardhat, Ethers.js, dan OpenZeppelin Contracts.

### Langkah 6 - Konfigurasi Environment Variables

Environment variables digunakan untuk menyimpan konfigurasi yang sensitif atau spesifik lingkungan:

1. Buat file baru bernama `.env` di direktori root proyek (sejajar dengan folder frontend, backend, dan smart-contracts).

2. Tambahkan konfigurasi berikut ke dalam file `.env`:
   ```env
   # Alamat Smart Contract di jaringan Sepolia Testnet
   VITE_CONTRACT_ADDRESS=0x87F8A8Ff03d04b63031DEC5D04F488875E5416F3

   # Port untuk backend server
   PORT=5000

   # Mode environment (development atau production)
   NODE_ENV=development
   ```

3. Simpan file `.env`. File ini tidak akan di-commit ke Git karena sudah diexclude di file .gitindex.

### Langkah 7 - Verifikasi Instalasi

Setelah semua langkah di atas selesai, verifikasi bahwa instalasi berhasil dengan memeriksa apakah folder node_modules telah dibuat di setiap direktori (frontend, backend, dan smart-contracts).

## Panduan Penggunaan

### Menjalankan Aplikasi

#### Memulai Backend Server

Backend server harus dijalankan terlebih dahulu karena frontend akan memanggil API yang disediakan oleh backend:

1. Buka terminal dan arahkan ke direktori backend:
   ```bash
   cd backend
   ```

2. Jalankan server dalam mode development:
   ```bash
   npm run dev
   ```

3. Jika berhasil, akan melihat pesan bahwa server berjalan pada port 5000 dengan pesan seperti "Server running on port 5000".

4. Biarkan terminal ini tetap terbuka. Jangan tutup terminal ini selama proses development karena server akan berhenti jika terminal ditutup.

#### Memulai Frontend Development Server

Setelah backend berjalan, buka terminal baru untuk menjalankan frontend:

1. Buka terminal baru dan arahkan ke direktori frontend:
   ```bash
   cd frontend
   ```

2. Jalankan development server:
   ```bash
   npm run dev
   ```

3. Vite akan menampilkan pesan yang berisi URL lokal. Biasanya akan berjalan pada `http://localhost:5173`.

4. Buka browser dan akses URL tersebut untuk melihat aplikasi.

5. Server development Vite memiliki fitur hot module replacement, sehingga perubahan yang lakukan pada kode akan otomatis ter-refrehs di browser tanpa perlu refresh manual.

### Menghubungkan Dompet MetaMask

Sebelum dapat menggunakan fitur donasi, perlu menghubungkan dompet MetaMask:

1. Pastikan ekstensi MetaMask telah terinstall pada browser. Jika belum, install terlebih dahulu dari Chrome Web Store atau Firefox Add-ons.

2. Buka MetaMask dan buat dompet baru atau login ke dompet yang sudah ada.

3. Di MetaMask, pastikan terhubung ke jaringan **Sepolia Testnet**. Jika jaringan ini belum tersedia, tambahkan jaringan Sepolia dengan mengklik dropdown jaringan di MetaMask dan pilih "Add Network" atau "Show/hide test networks".

4. Setelah berada di jaringan Sepolia, pastikan dompet memiliki ETH testnet. Jika belum, dapatkan secara gratis dari faucet Sepolia.

5. Kembali ke aplikasi web yang berjalan di browser. Klik tombol "Connect Wallet" yang tersedia di halaman.

6. MetaMask akan membuka popup yang meminta persetujuan untuk menghubungkan dompet dengan aplikasi. Klik "Connect" atau "Next" dan kemudian "Connect" lagi untuk mengkonfirmasi.

7. Setelah berhasil, tombol "Connect Wallet" akan berubah menampilkan alamat dompet dan saldo ETH akan ditampilkan di aplikasi.

### Melakukan Donasi

Setelah dompet terhubung, dapat melakukan donasi:

1. Pastikan dompet MetaMask terhubung dan saldo ETH mencukupi.

2. Pada aplikasi, cari formulir donasi yang tersedia.

3. Masukkan jumlah ETH yang ingin donasikan. Perhatikan bahwa ini menggunakan jaringan testnet sehingga ETH yang digunakan bukan ETH asli.

4. Opsional, tulis pesan yang ingin sertakan bersama donasi. Pesan ini akan tersimpan secara permanen di blockchain.

5. Klik tombol "Donate" untuk memulai transaksi.

6. MetaMask akan membuka popup transaksi. Periksa detail transaksi termasuk jumlah ETH dan alamat tujuan (smart contract).

7. Klik "Confirm" untuk menyetujui transaksi.

8. Tunggu beberapa detik hingga transaksi dikonfirmasi dan di-mining oleh jaringan Ethereum.

9. Setelah transaksi berhasil, donasi akan muncul di daftar transaksi pada aplikasi.

10. Saldo ETH di dompet akan berkurang sesuai jumlah donasi ditambah biaya gas (gas fee) untuk transaksi.

### Melihat Riwayat Transaksi

Daftar transaksi menampilkan semua donasi yang pernah dilakukan ke smart contract:

1. Setelah halaman dimuat, aplikasi akan mengambil data transaksi dari smart contract.

2. Daftar transaksi akan menampilkan informasi untuk setiap donasi:
   - Alamat dompet donatur (dipersingkat untuk readability)
   - Jumlah ETH yang didonasikan
   - Pesan yang disertakan (jika ada)
   - Waktu transaksi

3. Transaksi ditampilkan dalam urutan kronologis dari yang terbaru ke yang terlama.

4. Jika telah terhubung dengan dompet, transaksi akan dii atau ditampilkan berbeda dengan transaksi dari pengguna lain.

## Endpoint API

Backend menyediakan RESTful API dengan endpoint berikut:

### Transactions API

Endpoint API untuk mengelola data transaksi:

| Metode | Endpoint | Deskripsi |
|--------|----------|-----------|
| GET | `/api/transactions` | Mengambil semua data transaksi dari database backend |
| POST | `/api/transactions` | Membuat record transaksi baru di backend |
| GET | `/api/transactions/:id` | Mengambil data transaksi spesifik berdasarkan ID |

Setiap endpoint mengembalikan respons dalam format JSON dengan struktur yang konsisten. Untuk request yang berhasil, respons akan berisi status code 200 dan data yang diminta. Untuk error, respons akan berisi status code error dan pesan error yang menjelaskan masalah yang terjadi.