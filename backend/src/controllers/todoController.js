const pool = require("../db");

exports.getTodos = async (req, res) => {
  const result = await pool.query("SELECT * FROM todos ORDER BY id DESC");
  res.json(result.rows);
};

exports.addTodo = async (req, res) => {
  const { title } = req.body;
  const result = await pool.query(
    "INSERT INTO todos (title) VALUES ($1) RETURNING *",
    [title]
  );
  res.json(result.rows[0]);
};

exports.toggleTodo = async (req, res) => {
  const { id } = req.params;
  await pool.query(
    "UPDATE todos SET completed = NOT completed WHERE id = $1",
    [id]
  );
  res.json({ message: "Updated" });
};

exports.deleteTodo = async (req, res) => {
  const { id } = req.params;
  await pool.query("DELETE FROM todos WHERE id = $1", [id]);
  res.json({ message: "Deleted" });
};
