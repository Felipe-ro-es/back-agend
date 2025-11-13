const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const controller = require("../controllers/schedulesController");

router.post("/", auth, controller.create);
router.get("/", auth, controller.list);

module.exports = router;
