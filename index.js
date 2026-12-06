if(process.env.NODE_ENV != "production"){
    require("dotenv").config();
}

const express = require("express");
const app = express();
const port = 8080;
const mongoose = require("mongoose");
const url = process.env.URL;
const path = require("path");
const {MongoStore} = require("connect-mongo"); 
const session = require("express-session");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");
const AuthRoute = require("./routes/authRoute.js");
const NoteRoute = require("./routes/noteRoute.js");
const flash = require("connect-flash");
const cors = require("cors");

main().then(()=>{
    console.log("Database Connection Established");
})
.catch(err => console.log(err));

async function main(){
    await mongoose.connect(url);
}

const store = MongoStore.create({
    mongoUrl: url,
    crypto: {
        secret: process.env.SECRET,
    },
    touchAfter: 24 * 3600
});

store.on("error", (err) => {
    console.log("ERROR IN MONGO SESSION STORE", err);
});

const sessionOptions = {
    store,
    secret: process.env.SECRET,
    resave: false,
    saveUninitialized: true,
    cookie: {
        expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true,
    }
};


app.use(express.urlencoded({extended: true}));
app.use(express.json());
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));


app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use("/", AuthRoute);
app.use("/", NoteRoute);

app.get("/", (req, res)=>{
    res.send("Hello World!");
})

app.listen(port, ()=>{
    console.log(`App is listening on port ${port}`);
})