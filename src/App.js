import React, { useState, useEffect } from "react";
import API from "./api";
import MahasiswaForm from "./components/MahasiswaForm";
import MahasiswaList from "./components/MahasiswaList";

function App() {
  const [mahasiswa, setMahasiswa] = useState([]);

  const fetchData = async () => {
    const res = await API.get("/mahasiswa");
    setMahasiswa(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const addMahasiswa = async (newData) => {
    await API.post("/mahasiswa", newData);
    fetchData();
  };

  const updateMahasiswa = async (id, updatedData) => {
    await API.put(`/mahasiswa/${id}`, updatedData);
    fetchData();
  };

  const deleteMahasiswa = async (id) => {
    await API.delete(`/mahasiswa/${id}`);
    fetchData();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Aplikasi Daftar Mahasiswa</h1>
      <MahasiswaForm onSubmit={addMahasiswa} />
      <MahasiswaList
        mahasiswa={mahasiswa}
        onDelete={deleteMahasiswa}
        onUpdate={updateMahasiswa}
      />
    </div>
  );
}

export default App;
