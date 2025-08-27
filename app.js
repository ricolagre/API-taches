// Importer Express
const express = require("express");
const app = express();

// Middleware pour lire le JSON dans le corps des requêtes
app.use(express.json());

// Stockage en mémoire (tableau vide au départ)
let tasks = [];

// Route GET /tasks -> retourne toutes les tâches
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

// Route POST /tasks -> ajoute une nouvelle tâche
app.post("/tasks", (req, res) => {
  const task = req.body; // Exemple attendu: { "title": "Faire les courses" }

  // Vérification : une tâche doit avoir un "title"
  if (!task.title) {
    return res.status(400).json({ error: "La tâche doit avoir un titre" });
  }

  tasks.push(task);
  res.status(201).json(task);
});

// Lancer le serveur
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
});
