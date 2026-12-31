
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true
    },

    useremail: {
        type: String,
        required: true,
        unique: true
    },

    userpswd: {
        type: String,
        required: true
    },

    contact: {
        type: String,
        required: true
    }
});

// Hash password before saving user
userSchema.pre("save", async function () {
    if (!this.isModified("userpswd")) return;

    this.userpswd = await bcrypt.hash(this.userpswd, 10);
});

const User = mongoose.model("User", userSchema);

module.exports = User;
