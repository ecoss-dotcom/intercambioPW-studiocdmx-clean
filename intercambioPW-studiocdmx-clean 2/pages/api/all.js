
export default function handler(req, res) {
  const data = [{"name": "Evelyn", "assigned": "Shantal"}, {"name": "Shantal", "assigned": "Araujo"}, {"name": "Araujo", "assigned": "Miguel"}, {"name": "Miguel", "assigned": "David"}, {"name": "David", "assigned": "Jorge"}, {"name": "Jorge", "assigned": "Leoncito"}, {"name": "Leoncito", "assigned": "Chrys"}, {"name": "Chrys", "assigned": "Hector"}, {"name": "Hector", "assigned": "Karime"}, {"name": "Karime", "assigned": "Alan"}, {"name": "Alan", "assigned": "RDL"}, {"name": "RDL", "assigned": "Xchel"}, {"name": "Xchel", "assigned": "Franchini"}, {"name": "Franchini", "assigned": "Evelyn"}];
  res.status(200).json(data);
}
