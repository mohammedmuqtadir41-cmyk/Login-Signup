const User = require("../models/User");
const bcrypt = require("bcrypt");

const signup = async (req, res) => {
  const { username, email, password } = req.body;

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    return res.status(409).json({
      success: false,
      msg: "Email already exists ",
    });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    const user = await User.create({
      username,
      email,
      password: hashedPassword,
    });
    res.status(201).json({
      success: true,
      msg: "User Resigistered Successfully",
      receivedData: {
        id: user._id,
        username,
        email,
        // password,
      },
    });
  } catch (err) {
    res.status(500).json({
      msg: err.message,
      success: false,
    });
  }
};
const signin = async (req, res) => {
  const { email, password } = req.body;

  const existingUser = await User.findOne({ email });
  console.log("User found:", existingUser);

  if (!existingUser) {
    return res.status(404).json({
      success: false,
      msg: "Invalid email or password",
    });
  }

  const isMatch = await bcrypt.compare(password, existingUser.password);
  console.log("password", password);
  console.log("Existing Password", existingUser.password);
  console.log(isMatch);

  if (!isMatch) {
    return res.status(401).json({
      success: false,
      msg: "Invalid email or password",
    });
  }

  res.status(200).json({
    success: true,
    msg: "Login Successful",
    receivedData: {
      email,
      // password,
    },
  });
};
const reset = (req, res) => {
  res.status(201).json({
    success: true,
    msg: "reset link successfull",
  });
};
const forgot = (req, res) => {
  res.status(201).json({
    success: true,
    msg: "forgot password set successfull",
  });
};

module.exports = {
  signup,
  signin,
  forgot,
  reset,
};
