import Users from "../models/users.model.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"; 

export const SignUpUser = async (req, res) => {
    try {
        const { name, role, email, password } = req.body;
        
        const alreadyAUser = await Users.findOne({ email });
        if (alreadyAUser) {
            return res.status(400).json({ message: "Already a User" })
        }
        
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new Users({ name, role, email, password: hashedPassword })
        await newUser.save();

        const token = jwt.sign(
            { userId: newUser._id, userEmail: newUser.email },
            process.env.JWT_SECRET || "myname",
            { expiresIn: "7d" }
        )

        res.status(201).json({
            message: "User Created Successfully",
            user: {
                id: newUser._id,
                email: newUser.email,
                name: newUser.name,
                role: newUser.role
            },
            token
        })
    } catch (error) {
        console.error("Error from catch block:", error.message);
        res.status(500).json({ message: "Server Error", error: error.message });
    }
}

export const LoginUser = async (req, res) => {
    try {
        // Fixed: Added password to destructuring
        const { email, password } = req.body;
        
        if (!email || !password) {
            return res.status(400).json({ message: "Invalid email or password" })
        }
        
        // Fixed: Added await
        const alreadyAUser = await Users.findOne({ email })
        if (!alreadyAUser) {
            return res.status(400).json({ message: "User not found" })
        }

        const isMatch = await bcrypt.compare(password, alreadyAUser.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials" })
        }
        
        const token = jwt.sign(
            { userId: alreadyAUser._id, userEmail: alreadyAUser.email, role: alreadyAUser.role },
            process.env.JWT_SECRET || "myname",
            { expiresIn: "7d" }
        )

        res.status(200).json({
            message: "Login successful",
            user: {
                id: alreadyAUser._id,
                email: alreadyAUser.email,
                name: alreadyAUser.name,
                role: alreadyAUser.role,
            },
            token,
        });

    } catch (error) {
        console.error("Login error:", error.message);
        res.status(500).json({ message: "Server Error", error: error.message });
    }
}