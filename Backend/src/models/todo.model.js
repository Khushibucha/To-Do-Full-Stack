import { Schema, model } from "mongoose";
import { TODO_STATUS } from "../constants.js";

const todoSchema = new Schema(
    {
      user_id: {
        type: Schema.Types.ObjectId,
        ref: "User", 
        required: true,
      },
      description: {
        type: String,
        required: true,
        trim: true,
      },
      due_date: {
        type: Date,
      },
      status: {
        type: String,
        enum: TODO_STATUS,
        default: "PENDING",
      },
    },
    { timestamps: { createdAt: "created_at", updatedAt: "updated_at" } }
  );


export const Todo = model("Todo", todoSchema)