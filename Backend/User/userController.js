



export const userLogin=async (req,res)=>{
    console.log("in")
const { phoneNumber } = req.body;

  try {
    // Check if user exists
    const userResult = await pool.query(
      "SELECT * FROM users WHERE phone_number = $1",
      [phoneNumber]
    );

    let user;
    if (userResult.rows.length === 0) {
      // Create new user if not exists
      const insertResult = await pool.query(
        "INSERT INTO users (phone_number, name) VALUES ($1, $2) RETURNING *",
        [phoneNumber || null]
      );
      user = insertResult.rows[0];
    } else {
      user = userResult.rows[0];
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: user.id, phone_number: user.phone_number },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    // Send response
    res.json({ token, user: { id: user.id, phone_number: user.phone_number, name: user.name } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

