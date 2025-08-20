const express = require("express");
const router = express.Router();

const usersLogic = require("../logic-layer/users-logic");

router.post("/register", async (req, res) => {
    try {
        const result = await usersLogic.registerUser(req.body);
        res.send(result);
    } catch (error) {
        res.status(500).send("Server error: " + error.message);
    }
});

router.post("/login", async (req, res) => {
    try {
        const result = await usersLogic.loginUser(req.body);
        res.send(result);
    } catch (error) {
        res.status(401).send("Login failed: " + error.message);
    }
});


module.exports = router;
