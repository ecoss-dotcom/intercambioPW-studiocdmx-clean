
export default function handler(req, res) {
  const name = req.query.name;

  const map = {"Evelyn": "Shantal", "Shantal": "Araujo", "Araujo": "Miguel", "Miguel": "David", "David": "Jorge", "Jorge": "Leoncito", "Leoncito": "Chrys", "Chrys": "Hector", "Hector": "Karime", "Karime": "Alan", "Alan": "RDL", "RDL": "Xchel", "Xchel": "Franchini", "Franchini": "Evelyn"};

  if (!map[name]) {
    return res.status(400).json({ error: "Nombre inválido" });
  }

  res.status(200).json({ assigned: map[name] });
}
