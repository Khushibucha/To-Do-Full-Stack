import { Schema, model } from "mongoose";
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import { USER_ROLES } from "../constants.js";

const userSchema = new Schema(
    {
      name: {
        type: String,
        required: true,
        trim: true,
      },
      email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
      },
      password: {
        type: String,
        required: true,
        minlength: 6,
        select: false
      },
      role: {
        type: String,
        enum: USER_ROLES,
        default: "USER",
      },
    },
    { timestamps: { createdAt: "created_at", updatedAt: "updated_at" } }
  );

userSchema.pre("save", async function(next){
    if(!this.isModified("password")) return next();

    this.password = await bcrypt.hash(this.password, 10)
    next();
})

userSchema.methods.isPasswordCorrect = async function(password){
    return await bcrypt.compare(password, this.password)
}

userSchema.methods.generateAccessToken = function () {
    return jwt.sign(
        {
            _id: this._id
        },
        process.env.ACCESS_TOKEN_SECRET,
        {
            expiresIn: process.env.ACCESS_TOKEN_EXPIRY
        }
    )
}

export const User = model("User", userSchema)