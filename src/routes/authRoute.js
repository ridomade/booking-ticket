const express = require("express");

const router = express.Router();

router.get("/register", async (req, res) => {
    res.status(201).json({
        message: "Employee successfully registered",
    });
});

module.exports = router;
