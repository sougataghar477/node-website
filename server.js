const express = require("express");
const session = require("express-session");
const MongoDBStore = require("connect-mongodb-session")(session);
const cookieParser = require("cookie-parser");
const path = require("path");

const dbPromise = require("./db");
const app = express();

app.use(cookieParser());
app.use(express.json());

// Serve ALL frontend files (HTML/CSS/JS)
app.use(express.static(path.join(__dirname, "public")));

let store = new MongoDBStore({
    uri: "mongodb+srv://sougataghar47:sitonmeloba69@cluster0.fllgfxo.mongodb.net/crud",
    collection: "sessions"
});

app.use(session({
    secret: "This is a secret",
    resave: false,
    saveUninitialized: false,
    store,
    cookie: {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        maxAge: 1000 * 60
    }
}));

// ---------- ROUTES ----------

app.post("/login", async (req, res) => {
    const db = await dbPromise;
    const users = db.collection("users");

    const { username, password } = req.body;
    const user = await users.findOne({ username });

    if (!user) return res.json({ error: "User not found" });
    if (user.password !== password) return res.json({ error: "Wrong password" });

    req.session.user = { id: user._id, username: user.username };
    res.json({ msg: "Login successful" });
});

app.get("/profile", (req, res) => {
    if (!req.session.user) return res.json({ error: "Not logged in" });
    res.json({ user: req.session.user });
});

// ---------- START SERVER ----------

app.listen(5000, () => console.log("Server running on http://localhost:5000"));
