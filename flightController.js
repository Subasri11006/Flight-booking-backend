export const getFlights = (req, res) => {
  res.json([
    { id: "AI2026", origin: "Chennai", destination: "Delhi" },
    { id: "AI2027", origin: "Chennai", destination: "Mumbai" }
  ]);
};
