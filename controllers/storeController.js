const pool = require("../config/db");

exports.createStore = async (req, res) => {
  try {
    const { name, email, address, owner_id } = req.body;

    const result = await pool.query(
      `INSERT INTO stores(name,email,address,owner_id)
       VALUES($1,$2,$3,$4)
       RETURNING *`,
      [name, email, address, owner_id]
    );

    res.status(201).json({
      message: "Store Created Successfully",
      store: result.rows[0]
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

exports.getStores = async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM stores"
    );

    res.json(result.rows);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};