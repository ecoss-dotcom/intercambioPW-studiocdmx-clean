
import { useState, useEffect } from 'react';

const names = [
  "Evelyn","Shantal","Araujo","Miguel","David",
  "Jorge","Leoncito","Chrys","Hector","Karime",
  "Alan","RDL","Xchel","Franchini"
];

export default function Home() {
  const [name, setName] = useState("");
  const [assigned, setAssigned] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("my_assignment");
    if (saved) setAssigned(saved);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name) return;

    fetch(`/api/get?name=${encodeURIComponent(name)}`)
      .then(res => res.json())
      .then(data => {
        setAssigned(data.assigned);
        localStorage.setItem("my_assignment", data.assigned);
      });
  };

  return (
    <div style={{ padding: 40, fontFamily: 'Arial' }}>
      <h1>Intercambio Navideño 🎄</h1>

      {assigned ? (
        <h2>Te tocó: <strong>{assigned}</strong></h2>
      ) : (
        <>
          <p>Selecciona tu nombre para saber a quién te toca darle regalo.</p>

          <form onSubmit={handleSubmit}>
            <select 
              onChange={(e) => setName(e.target.value)} 
              defaultValue=""
              style={{ padding: 10 }}
            >
              <option value="">Selecciona tu nombre</option>
              {names.map(n => <option key={n}>{n}</option>)}
            </select>
            <button style={{ marginLeft: 10, padding: 10 }}>Ver</button>
          </form>
        </>
      )}
    </div>
  );
}
