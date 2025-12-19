import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";


const User = sequelize.define("users", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    name: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    email: {
        type: DataTypes.STRING(150),
        unique: true,
        allowNull: false
    },
    password: {
        type: DataTypes.STRING(150),
        allowNull: false
    },
    role: {
        type: DataTypes.ENUM("user", "provider", "admin"),
        allowNull: false,
        defaultValue: "user"
    },
    status: {
        type: DataTypes.ENUM("active", "inactive"),
        allowNull: false,
        defaultValue: "active"
    }
}, {
    timestamps: false
});

export default User;