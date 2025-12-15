import { User } from "./user.js";
import { Contact } from "./contact.js";

User.hasMany(Contact, {
    as: "contacts",
    foreignKey: "owner",
    onDelete: "CASCADE",
});
Contact.belongsTo(User, { as: "ownerUser", foreignKey: "owner" });

export { User, Contact };