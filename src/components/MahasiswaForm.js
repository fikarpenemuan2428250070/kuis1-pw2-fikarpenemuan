import React, { useState } from "react";

function MahasiswaForm({ onSubmit }) {
  const [nama, setNama] = useState("");
  const [nim, setNim] = useState("");
  const [prodi, setProdi] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ nama, nim, prodi });
    setNama("");
    setNim("");
    setProdi("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input
        placeholder="Nama"
        value={nama}
        onChange={(e) => setNama(e.target.value)}
        required
      />
      <input
        placeholder="NIM"
        value={nim}
        onChange={(e) => setNim(e.target.value)}
        required
      />
      <input
        placeholder="Prodi"
        value={prodi}
        onChange={(e) => setProdi(e.target.value)}
        required
      />
      <button type="submit">Tambah</button>
    </form>
  );
}

export default MahasiswaForm;
