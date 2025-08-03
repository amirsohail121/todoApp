//external modules
const express = require("express");
const { default: mongoose } = require("mongoose");

// loacal module 
const errorController = require("./Controllers/errorsController")

// MongoDB connection string
const DB_PATH =
  "mongodb+srv://sohail2456a:amirsohail2456@learningmongodb.nkejgwd.mongodb.net/todo?retryWrites=true&w=majority&appName=LearningMongoDB";



const app = express();


app.use(express.urlencoded()); // Parse URL-encoded bodies (form dat)
app.use(express.static(path.join(rootDir, "public")));


// Handle 404 errors
app.use(errorController.pageNotFound);

const PORT = 3000;


mongoose
  .connect(DB_PATH)
  .then(() => {
    console.log("Connected to MongoDB successfully!");
    app.listen(PORT, () => {
      console.log(`Server is running on address http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.log("Error connecting to MongoDB:", err);
  });
