import app from "./src/app.js";
import connectDB from "./src/config/mongoDB.js";

const PORT = process.env.PORT || 9001;

connectDB();

app.listen(PORT, () => {
  console.log(`✅ Server is running on port ${PORT}`);
});
