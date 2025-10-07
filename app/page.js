"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [data, setData] = useState({ whatsapp: "", redirect: "" });

  useEffect(() => {
    fetch("/api/getData")
      .then((res) => res.json())
      .then((d) => setData(d));
  }, []);

  return (
    <div style={{ backgroundColor: "#b80039", minHeight: "100vh" }}>
      <div className="py-4 flex justify-center items-center" style={{ backgroundColor: "#030001" }}>
        <a href={data.redirect || "#"}>
          <img src="/asialive88.png" alt="Asialive88 Logo" className="h-12" />
        </a>
      </div>

      <div className="max-w-6xl mx-auto py-8 text-center text-white">
        <h1 className="text-3xl font-bold mb-6">Daftar & Dapatkan Bonus Deposit Pertamamu!</h1>
        <a href={data.redirect || "#"}>
          <img
            src="https://images.9mbr.com/lp/banner/october-2025/3/dewacasino.png"
            className="block mx-auto w-full max-w-6xl rounded-lg"
            alt="Banner"
          />
        </a>

        <h2 className="text-2xl font-bold my-6">Claim Bonus Pertamamu Sekarang Juga!</h2>
        <a
          href={data.redirect || "#"}
          className="bg-gradient-to-b from-[#1a479e] to-[#102d64] text-white font-bold py-3 px-8 rounded-full ring-2 ring-white inline-block"
        >
          Daftar Sekarang
        </a>

        <p className="mt-8 text-xl font-bold">
          <a href={`https://wa.me/${data.whatsapp}`} className="text-white underline">
            Klaim dengan WhatsApp {data.whatsapp}
          </a>
        </p>

        <footer className="text-sm text-white mt-10">© 2025 Asialive88. All rights reserved.</footer>
      </div>
    </div>
  );
}
