export const getBookings = (req, res) => {
  res.json([
    { id: 1, passenger: "Subasri", flight: "AI2026" },
    { id: 2, passenger: "Kumar", flight: "AI2027" }
  ]);
};
