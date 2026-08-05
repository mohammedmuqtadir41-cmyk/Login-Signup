const User = require("../models/User")

const profile = async(req, res ) => {
    const user =  await User.findById(req.user.id);

    return res.status(200).json ({
        success: true,
        data: user
    })

}

module.exports = profile;