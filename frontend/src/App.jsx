import React, { useEffect, useState } from 'react' // <--- Asegúrate de que diga React aquí

function App() {
  const [data, setData] = useState(null)

  useEffect(() => {
    // Truco para que funcione en la URL de GitHub Codespaces
    const backendUrl = window.location.origin.replace('5173', '8000')
    
    fetch(backendUrl + '/')
      .then(res => res.json())
      .then(json => setData(json))
      .catch(err => console.error("Error conectando al backend:", err))
  }, [])

  return (
    <div style={{ padding: '40px', fontFamily: 'Arial, sans-serif', textAlign: 'center' }}>
      <h1 style={{ color: '#61dafb' }}>¡App Fullstack UCE lista! 🚀</h1>
      <div style={{ marginTop: '20px', border: '1px solid #ccc', borderRadius: '8px', padding: '20px' }}>
        <h3>Estado de la Infraestructura:</h3>
        {data ? (
          <div style={{ textAlign: 'left', display: 'inline-block' }}>
            <p>✅ <strong>Backend:</strong> En línea</p>
            <p>✅ <strong>Base de Datos:</strong> {data.database}</p>
            <p>📦 <strong>Datos del Backend:</strong> {data.mensaje}</p>
          </div>
        ) : (
          <p>⏳ Conectando con los servicios distribuidos...</p>
        )}
      </div>
    </div>
  )
}

export default App