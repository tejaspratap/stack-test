const router = require("express").Router();
const controller = require("../controllers/todoController");

router.get("/", controller.getTodos);
router.post("/", controller.addTodo);
router.put("/:id", controller.toggleTodo);
router.delete("/:id", controller.deleteTodo);

module.exports = router;
