const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// Sample car dataset (static at start, but supports CRUD)
let cars = [
  { id: 1, brand: 'Toyota', model: 'Corolla', type: 'Sedan', fuel: 'Petrol', price: 20000 },
  { id: 2, brand: 'Tesla', model: 'Model 3', type: 'Sedan', fuel: 'Electric', price: 35000 },
  { id: 3, brand: 'Ford', model: 'Mustang', type: 'Coupe', fuel: 'Petrol', price: 45000 },
];

// ---- CRUD Endpoints ---- //

// GET all cars
app.get('/api/cars', (req, res) => {
  res.json(cars);
});

// GET car by ID
app.get('/api/cars/:id', (req, res) => {
  const car = cars.find(c => c.id === parseInt(req.params.id));
  if (!car) return res.status(404).json({ message: 'Car not found' });
  res.json(car);
});

// POST: Add a new car
app.post('/api/cars', (req, res) => {
  const { brand, model, type, fuel, price } = req.body;
  if (!brand || !model || !type || !fuel || !price) {
    return res.status(400).json({ message: 'All car details are required' });
  }
  const newCar = { id: cars.length + 1, brand, model, type, fuel, price };
  cars.push(newCar);
  res.status(201).json(newCar);
});

// PUT: Update car details
app.put('/api/cars/:id', (req, res) => {
  const car = cars.find(c => c.id === parseInt(req.params.id));
  if (!car) return res.status(404).json({ message: 'Car not found' });

  const { brand, model, type, fuel, price } = req.body;
  if (brand) car.brand = brand;
  if (model) car.model = model;
  if (type) car.type = type;
  if (fuel) car.fuel = fuel;
  if (price != null) car.price = price;

  res.json(car);
});

// DELETE: Remove a car
app.delete('/api/cars/:id', (req, res) => {
  const index = cars.findIndex(c => c.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: 'Car not found' });

  const deletedCar = cars.splice(index, 1);
  res.json(deletedCar[0]);
});

// POST /api/recommend: Recommend cars based on preferences
app.post('/api/recommend', (req, res) => {
  const { type, fuel, maxPrice } = req.body;
  const recommendations = cars.filter(car => {
    return (!type || car.type === type) &&
           (!fuel || car.fuel === fuel) &&
           (!maxPrice || car.price <= maxPrice);
  });
  res.json({ count: recommendations.length, recommendations });
});

// Start server
app.listen(PORT, () => {
  console.log(`Automobile Recommendation API running at http://localhost:${PORT}`);
});
