import { Sequelize, DataTypes } from "sequelize";

const sequelize = new Sequelize("examples_contacts_0309", "examples_contacts_0309_user", "L51uICQ3QhZrNrWyg8SyJsGXfP9ppzIG", {
  host: "dpg-d4lkro7pm1nc73djcb2g-a.oregon-postgres.render.com",
  port: 5432,
  dialect: "postgres",
  logging: false,
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false
    }
  }
});

sequelize
    .authenticate()
    .then(() => {
      console.log("Database connection successful");
    })
    .catch((err) => {
      console.error("Unable to connect to the database:", err);
      process.exit(1);
    });


export const Contact = sequelize.define("contact", {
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
});

await sequelize.sync();

export default sequelize;
