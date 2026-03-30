import React, { useState } from 'react';
import axios from 'axios';

function App() {
  const [formData, setFormData] = useState({ tecnico: '', usuario: '', equipo: '', observaciones: '' });
  const [mensaje, setMensaje] = useState('');

  const enviarDatos = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append('tecnico', formData.tecnico);
    data.append('usuario', formData.usuario);
    data.append('equipo', formData.equipo);
    data.append('observaciones', formData.observaciones);

    try {
      const res = await axios.post('http://localhost:8000/finalizar-mantenimiento', data);
      setMensaje(res.data.message);
    } catch (err) {
      setMensaje("Error conectando con el servidor");
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '500px', margin: 'auto', fontFamily: 'sans-serif' }}>
      <h2>Mantenimiento ACODER 2026</h2>
      <form onSubmit={enviarDatos} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <input placeholder="Técnico" onChange={e => setFormData({...formData, tecnico: e.target.value})} />
        <input placeholder="Usuario" onChange={e => setFormData({...formData, usuario: e.target.value})} />
        <input placeholder="Equipo" onChange={e => setFormData({...formData, equipo: e.target.value})} />
        <textarea placeholder="Observaciones" onChange={e => setFormData({...formData, observaciones: e.target.value})} />
        <button type="submit" style={{ padding: '10px', background: '#003e6b', color: 'white', border: 'none', cursor: 'pointer' }}>
          Finalizar y Enviar Correo
        </button>
      </form>
      {mensaje && <p style={{ marginTop: '20px', color: 'blue' }}>{mensaje}</p>}
    </div>
  );
}

export default App;