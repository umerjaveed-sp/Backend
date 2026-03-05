const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, "Email is requiired for creating a user"],
      trim: true,
      lowercase: true,
      match: [/^([\w-\.]+@([\w-]+\.)+[\w-]{2,4})?$/, "Invaled email address"],
      unique: [true, "Email already exits"],
    },
    name: {
      type: String,
      required: [true, "Name is required for creating account "],
    },
    password: {
      type: String,
      required: [true, "Password is required for creating account"],
      minlength: [6, "Passowerd should be contain more than  6 character "],
      select: false,
    },
  },
  {
    timstamps: true,
  },
);

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) {
    return next;
  }

  const hash = await bcrypt.hash(this.password, 10);

  this.password = hash;

  return next();
});

userSchema.methods.comparePassword = async function (password) {
  return await bcrypt.compare(password, this.password);
};

const userModel = mongoose.model("user", userSchema);

module.exports = userModel;
