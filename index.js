export default async ({ req, res, log, error }) => {
  log("HAMBAA function started");

  if (req.method === "GET" && req.path === "/api/health") {
    return res.json({
      success: true,
      message: "HAMBAA Backend is running!"
    });
  }

  return res.json({
    success: false,
    message: "Route not found"
  }, 404);
};