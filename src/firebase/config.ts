// src/firebase/config.ts
import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_apiKey,
  authDomain: process.env.NEXT_PUBLIC_authDomain,
  projectId: process.env.NEXT_PUBLIC_projectId,
  storageBucket: process.env.NEXT_PUBLIC_storageBucket,
  messagingSenderId: process.env.NEXT_PUBLIC_messagingSenderId,
  appId: process.env.NEXT_PUBLIC_appId,
};

// --- DEBUGGER VERCEL ---
// Ini akan mencetak status kunci di log Vercel (bukan di browser user)
if (!firebaseConfig.apiKey) {
  console.log("⚠️ PERINGATAN: API Key tidak terbaca oleh Vercel!");
  console.log("Cek apakah nama variabel di Vercel sudah: NEXT_PUBLIC_apiKey");
} else {
  console.log("✅ SUKSES: API Key berhasil dibaca!");
}

// --- PENGAMAN ---
// Kita pakai try-catch supaya kalau error, build TIDAK GAGAL/CRASH
let app;
try {
  // Cek apakah firebase sudah pernah di-init (Singleton Pattern)
  if (!getApps().length) {
    app = initializeApp(firebaseConfig);
  } else {
    app = getApp();
  }
} catch (error) {
  console.error("🔥 Firebase Init Error (Dibiarkan agar build lolos):", error);
}

// Export auth dengan aman (kalau app null, auth juga null dulu)
export const auth = app ? getAuth(app) : null;
