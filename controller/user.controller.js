import bcrypt from "bcryptjs";
import User from "../model/user.model.js";

export const register = async(req, res) => {
    // taking input from user
    const { username, email, password } = req.body;
    // check is there any empty field-
    if (!username || !email || !password) {
        return res.status(404).json({ success: false, message: "all fieids are mandtory..." })
    }

    try {
        // check is user already exists in database
        const isUserExist = await User.findOne({ email });
        if (isUserExist) {
            return res.json({ success: false, message: "user already exist..." })
        }
        //  hash your password using bcryptjs-
        const hashedPassword = await bcrypt.hash(password, 10);
        // register/create new user-
        const newUser = new User({ username, email, password: hashedPassword })
        await newUser.save()
        return res.json({ message: "success", message: "user registered successfully..", user: newUser })

    } catch (error) {
        return res.json({ success: false, message: error.message })
    }
}


export const login = (req, res) => {
    res.send("hello from login controller")
}

export const logOut = (req, res) => {
    res.send("logout successfully...")
}