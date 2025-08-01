const User = require("../modules/user");

const SignUp = async (req, res) => {
  const { name, email, password } = req.body;
  try {
    const exitingUser = await User.findOne({ email });
    if (exitingUser) {
      return res.status(400).json({ message: "Email already in use" });
    }

    const user = new User({ name, email, password });
    await user.save();
    res.status(201).json({ message: "User is registrated", user });
  } catch (error) {
    res.status(500).json({
      message: "Error SignUp product",
      error: err.message,
    });
  }
};

const SingIn = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password))) {
      return res.status(400).json({ message: "Invalid Email or Password" });
    }
    res.status(201).json({ message: "Login successful" });
  } catch (error) {
    res.status(500).json({ message: "Error SingIn", error: error.message });
  }
};

module.exports = { SignUp, SingIn };
