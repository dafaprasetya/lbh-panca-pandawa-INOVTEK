"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function AOSInit() {
  useEffect(() => {
    AOS.init({
      duration: 700,
      easing: "ease-out",
      once: true,
      offset: 80,
      disable: () =>
        window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });

    // Hitung ulang posisi setelah komponen siap, lalu aktifkan AOS.
    // Selama kelas ini belum ada, fallback CSS menjaga konten tetap terlihat.
    AOS.refreshHard();
    document.documentElement.classList.add("aos-active");

    // Hitung ulang lagi setelah semua aset (gambar/font) selesai dimuat,
    // dan sekali lagi setelah jeda singkat untuk mengantisipasi salah hitung posisi.
    const onLoad = () => AOS.refresh();
    window.addEventListener("load", onLoad);
    const timer = window.setTimeout(() => AOS.refresh(), 600);
    return () => {
      window.removeEventListener("load", onLoad);
      window.clearTimeout(timer);
    };
  }, []);

  return null;
}
