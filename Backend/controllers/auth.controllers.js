
const signup = (req, res) => {
    const {username, email, password} = req.body;

  res.status(201).json({
    success:true,
    receivedData: {
      username,
      email,
      password,
    },
  });
};
const signin = (req, res) => {
    const {email, password} = req.body;

    

  res.status(200).json({
    success: true,
    receivedData: {
        email,
        password
    }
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
