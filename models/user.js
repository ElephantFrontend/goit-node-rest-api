import { DataTypes } from "sequelize";
import { sequelizeData } from "../db/sequelizeData.js";

export const User = sequelizeData.define(
    "user",
    {
        password: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
        },
        subscription: {
            type: DataTypes.ENUM("starter", "pro", "business"),
            defaultValue: "starter",
        },
        avatarURL: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        token: {
            type: DataTypes.STRING,
            defaultValue: null,
        },
        verify: {
            type: DataTypes.BOOLEAN,
            defaultValue: false,
        },
        verificationToken: {
            type: DataTypes.STRING,
            allowNull: true,
            defaultValue: null,
        },
    },
    {
        tableName: "users",
        underscored: true,
        timestamps: true,
    }
);