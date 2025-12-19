import User from "../models/user.model.js";
import bcrypt from "bcrypt";


/* GET ALL USERS */
export const getUsers = async (req, res) => {
    try {
        const users = await User.findAll();
        // res.json(users);
        res.status(201).json({ message: "Get all users", users })
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};


/* CREATE USER */
export const createUser = async (req, res) => {
    try {

        const { name, email, password, role } = req.body;
        const hashPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashPassword,
            role
        });
        res.status(201).json({ message: "User created.!", user });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

/* GET USER BY ID */
export const getuserById = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.json(user);

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

/* UPDATE USER */
export const updateUser = async (req, res) => {
    try {
        const { name, role, status } = req.body;

        const user = await User.findByPk(req.params.id);
        if (!user) return res.status(404).json({ message: "User not found" });

        await user.update({ name, role, status });

        res.json({ message: "User updated", user });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
/* DELETE USER */
export const deleteUser = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        await user.destroy();
        res.json({ message: "User deleted.!" })

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}










