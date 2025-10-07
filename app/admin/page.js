"use client";
import { useState, useEffect } from "react";

export default function AdminPage() {
  const [passcode, setPasscode] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [redirect, setRedirect] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/getData")
      .then((res) => res.json())
      .then((data) => {
        setWhatsapp(data.whatsapp);
        setRedirect(data.redirect);
      });
  }, []);

  async function handleSave() {
    const res = await fetch("/api/updateData", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ passcode, whatsapp, redirect }),
    });
    const result = await res.json();
    setMessage(result.success ? "✅ Data berhasil disimpan!" : `❌ ${result.error}`);
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-8">
      <h1 className="text-3xl font-bold mb-6">🔒 Admin Panel - Asialive88</h1>

      <div className="flex flex-col gap-4 w-full max-w-md">
        <input
          type="password"
          placeholder="Passcode"
          className="p-2 text-black rounded"
          value={passcode}
          onChange={(e) => setPasscode(e.target.value)}
        />
        <input
          type="text"
          placeholder="Nomor WhatsApp"
          className="p-2 text-black rounded"
          value={whatsapp}
          onChange={(e) => setWhatsapp(e.target.value)}
        />
        <input
          type="text"
          placeholder="Redirect Link"
          className="p-2 text-black rounded"
          value={redirect}
          onChange={(e) => setRedirect(e.target.value)}
        />
        <button
          onClick={handleSave}
          className="bg-blue-600 py-2 rounded hover:bg-blue-700 font-bold"
        >
          Simpan
        </button>
        {message && <p className="mt-4">{message}</p>}
      </div>
    </div>
  );
}
