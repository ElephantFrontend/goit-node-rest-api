import { DataTypes } from "sequelize";
import { sequelizeData } from "../db/sequelizeData.js";

export const Contact = sequelizeData.define(
    "contact",
    {
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        phone: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        favorite: {
            type: DataTypes.BOOLEAN,
            defaultValue: false,
        },
        owner: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
    },
    {
        tableName: "contacts",
        underscored: true,
        timestamps: true,
    }
);