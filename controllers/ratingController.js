const pool = require("../config/db");

exports.submitRating = async (req, res) => {
  try {
    const { user_id, store_id, rating } = req.body;

    const result = await pool.query(
      `INSERT INTO ratings(user_id, store_id, rating)
       VALUES($1,$2,$3)
       ON CONFLICT (user_id, store_id)
       DO UPDATE SET rating = EXCLUDED.rating
       RETURNING *`,
      [user_id, store_id, rating]
    );

    res.status(200).json({
      message: "Rating Submitted Successfully",
      rating: result.rows[0]
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

exports.getStoreRatings = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
      store_id,
      ROUND(AVG(rating)::numeric, 2) AS average_rating
      FROM ratings
      GROUP BY store_id
    `);

    res.json(result.rows);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};