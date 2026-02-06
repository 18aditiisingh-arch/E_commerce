
const port = 4000;
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const multer = require("multer");
const path = require("path");
const cors = require("cors");

app.use(express.json());
app.use(cors());

// =====================
// Database Connection
// =====================
mongoose.connect("mongodb://127.0.0.1:27017/e-commerce", {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log("✅ MongoDB Connected Successfully"))
.catch(err => console.log("❌ MongoDB Connection Error:", err));

// =====================
// Schema & Model
// =====================
const productSchema = new mongoose.Schema({
    name: String,
    price: Number,
    description: String,
    image: String,
    createdAt: { type: Date, default: Date.now }
});

const Product = mongoose.model("Product", productSchema);

// =====================
// API Creation
// =====================
app.get("/", (req, res) => {
    res.send("🚀 Express App is Running with MongoDB Compass");
});

// Create Product API
app.post("/addproduct", async (req, res) => {
    try {
        const product = new Product(req.body);
        await product.save();
        res.json({ success: true, message: "✅ Product saved successfully", product });
    } catch (error) {
        res.status(500).json({ success: false, message: "❌ Error saving product", error });
    }
});

// Get All Products
app.get("/products", async (req, res) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (error) {
        res.status(500).json({ success: false, message: "❌ Error fetching products", error });
    }
});

// =====================
// Image Upload
// =====================
const storage = multer.diskStorage({
    destination: './upload/images',
    filename: (req, file, cb) => {
        return cb(null, `${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`);
    }
});
const upload = multer({ storage: storage });

app.use('/images', express.static('upload/images'));

app.post("/upload", upload.single('product'), (req, res) => {
    res.json({
        success: 1,
        image_url: `http://localhost:${port}/images/${req.file.filename}`
    });
});

// =====================
// User Schema & Model
// =====================
const userSchema = new mongoose.Schema({
    name: String,
    email: { type: String, unique: true },
    password: String,
    createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model("User", userSchema);

// =====================
// Signup Route
// =====================
app.post("/signup", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ success: false, message: "User already exists" });
        }

        // save new user
        const newUser = new User({ name, email, password });
        await newUser.save();

        res.json({ success: true, message: "✅ User registered successfully", user: newUser });
    } catch (error) {
        res.status(500).json({ success: false, message: "❌ Error registering user", error });
    }
});


// =====================
// User Schema & Model
// =====================
// const loginSchema = new mongoose.Schema({
//     email: { type: String, unique: true },
//     password: String,
// });

// const User = mongoose.model("User", userSchema);

app.post('/login', async(req, res)=>{
    const {email, password} = req.body;

    const userExists = await User.findOne({email:email});
    
    if(userExists?.password === password) {
        res.status(200).json({
        success:true,
        msg:"Success login"
        });
    }
    
    res.status(200).json({
        success:false,
        msg:"Login filed"
    });
});


// =====================
// Start Server
// =====================
app.listen(port, (error) => {
    if (!error) {
        console.log("✅ Server Running on port " + port);
    } else {
        console.log("❌ Error: " + error);
    }
});
