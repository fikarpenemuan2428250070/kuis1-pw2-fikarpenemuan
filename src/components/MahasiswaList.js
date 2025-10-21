import React from "react";
import MahasiswaItem from "./MahasiswaItem";

function MahasiswaList({ mahasiswa, onDelete, onUpdate }) {
  return (
    <div>
      {mahasiswa.map((mhs) => (
        <MahasiswaItem
          key={mhs.id}
          mhs={mhs}
          onDelete={onDelete}
          onUpdate={onUpdate}
        />
      ))}
    </div>
  );
}

export default MahasiswaList;
