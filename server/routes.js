// Express Router
const express = require("express");
const router = express.Router();

// Controllers
const userController = require("./controllers/userController");
const createUser = require("./controllers/userController");
const auth = require("./middleware/auth");

// // POST

router.post("/register", (req, res) => userController.createUser(req, res));
router.post("/login", (req, res) => userController.loginUser(req, res));
router.get("/perfil", auth, async (req, res) => {
  res.json({ msg: "Você está autenticado!", userId: req.user.id });
});

module.exports = router;
