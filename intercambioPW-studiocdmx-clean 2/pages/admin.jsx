
import { useState, useEffect } from 'react';

export default function Admin() {
  const [authorized, setAuthorized] = useState(false);
  const [data, setData] = useState([]);

  const check = () => {
    const pwd = prompt("Contraseña:");
    if (pwd === "navidad2024") {
      setAuthorized(true);
      fetch('/api/all')
        .then(res => res.json())
        .then(d => setData(d));
    } else {
      alert("Incorrecto");
    }
  };

  useEffect(() => { check(); }, []);

  if (!authorized) return <p>Acceso restringido...</p>;

  return (
    <div style={{ padding: 40 }}>
      <h1>Admin - Intercambio 🎅</h1>
      <ul>
        {data.map((p, i) => (
          <li key={i}><strong>{p.name}</strong> → {p.assigned}</li>
        ))}
      </ul>
    </div>
  );
}
