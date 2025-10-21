import React, { useState } from "react";

function MahasiswaItem({ mhs, onDelete, onUpdate }) {
  const [editMode, setEditMode] = useState(false);
  const [form, setForm] = useState({ nama: mhs.nama, nim: mhs.nim, prodi: mhs.prodi });

  const handleSave = () => {
    onUpdate(mhs.id, form);
    setEditMode(false);
  };

  return (
    <div style={{ marginBottom: "10px" }}>
      {editMode ? (
        <>
          <input
            value={form.nama}
            onChange={(e) => setForm({ ...form, nama: e.target.value })}
          />
          <input
            value={form.nim}
            onChange={(e) => setForm({ ...form, nim: e.target.value })}
          />
          <input
            value={form.prodi}
            onChange={(e) => setForm({ ...form, prodi: e.target.value })}
          />
          <button onClick={handleSave}>Simpan</button>
        </>
      ) : (
        <>
          <span>
            {mhs.nama} ({mhs.nim}) - {mhs.prodi}
          </span>
          <button onClick={() => setEditMode(true)}>Edit</button>
          <button onClick={() => onDelete(mhs.id)}>Hapus</button>
        </>
      )}
    </div>
  );
}

export default MahasiswaItem;
