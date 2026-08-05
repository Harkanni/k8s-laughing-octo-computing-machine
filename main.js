const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

const restaurants = [
  {
    id: 1,
    name: "Ocean Grill",
    owner: "John Doe",
    imgUrl: "https://example.com/images/ocean-grill.jpg",
    opened: true,
    address: "12 Marina Road, Lagos",
    menu: [
      "Grilled Fish",
      "Jollof Rice",
      "Pepper Soup",
      "Fried Plantain",
    ],
    staffs: [
      "Sarah Johnson",
      "Michael Lee",
      "David Brown",
      "Grace Adams",
    ],
    openingHours: "08:00 AM",
    closingHours: "10:00 PM",
  },
  {
    id: 2,
    name: "Sunrise Kitchen",
    owner: "Mary Smith",
    imgUrl: "https://example.com/images/sunrise-kitchen.jpg",
    opened: false,
    address: "25 Admiralty Way, Lekki",
    menu: [
      "Pancakes",
      "Omelette",
      "Coffee",
      "Chicken Sandwich",
    ],
    staffs: [
      "James Wilson",
      "Ruth King",
      "Daniel Peters",
    ],
    openingHours: "07:00 AM",
    closingHours: "09:00 PM",
  },
  {
    id: 3,
    name: "Bella Pasta",
    owner: "Sophia Rossi",
    imgUrl: "https://example.com/images/bella-pasta.jpg",
    opened: true,
    address: "45 Victoria Island, Lagos",
    menu: [
      "Spaghetti Bolognese",
      "Lasagna",
      "Garlic Bread",
      "Caesar Salad",
    ],
    staffs: [
      "Emma Stone",
      "Luca Romano",
      "Chris Evans",
    ],
    openingHours: "11:00 AM",
    closingHours: "11:00 PM",
  },
];

app.get("/", (req, res) => {
  res.send("Welcome to the Restaurant API!");
});

// Health Route
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    message: "Server is running",
  });
});

// Restaurants Route
app.get("/restaurants", (req, res) => {
  const data = restaurants.map(
    ({ id, name, owner, imgUrl, opened }) => ({
      id,
      name,
      owner,
      imgUrl,
      opened,
    })
  );

  res.json(data);
});

// Specific Restaurant Route
app.get("/restaurants/:id", (req, res) => {
  const id = Number(req.params.id);

  const restaurant = restaurants.find((r) => r.id === id);

  if (!restaurant) {
    return res.status(404).json({
      message: "Restaurant not found",
    });
  }

  res.json({
    id: restaurant.id,
    name: restaurant.name,
    address: restaurant.address,
    owner: restaurant.owner,
    imgUrl: restaurant.imgUrl,
    menu: restaurant.menu,
    staffs: restaurant.staffs,
    openingHours: restaurant.openingHours,
    closingHours: restaurant.closingHours,
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});