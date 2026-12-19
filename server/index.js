const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

// Temporary in-memory storage (resets if the server restarts)
let favorites = [];
let userSettings = {
  name: 'Quincy',
  dietaryFilters: ['Vegetarian'],
  notifications: true,
  measurementUnit: 'imperial',
  theme: 'dark',
  mealPlanMode: false,
};

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Milestone 3 server running' });
});

// Favorites routes
app.get('/api/favorites', (req, res) => {
  res.json(favorites);
});

app.post('/api/favorites', (req, res) => {
  const recipe = req.body;
  if (!recipe || (!recipe.idMeal && !recipe.recipe)) {
    return res.status(400).json({ message: 'Missing recipe data' });
  }

  const exists = favorites.find(
    (item) => String(item.idMeal) === String(recipe.idMeal)
  );
  if (!exists) {
    favorites.push(recipe);
  }
  res.status(201).json(favorites);
});

app.delete('/api/favorites/:id', (req, res) => {
  favorites = favorites.filter((item) => item.idMeal !== req.params.id);
  res.json(favorites);
});

// User settings routes
app.get('/api/settings', (req, res) => {
  res.json(userSettings);
});

app.put('/api/settings', (req, res) => {
  userSettings = { ...userSettings, ...req.body };
  res.json(userSettings);
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});