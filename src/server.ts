import app from "./app";
import config from "./config";

const port = config.port;

// ================= SERVER =================
app.listen(port, () => {
  // console.log(`Backend server running on port ${port}`);
});