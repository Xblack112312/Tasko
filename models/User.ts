import { Document, Schema, models, model } from "mongoose";

// TypeScript interface for the User document
export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
}

// Define the Mongoose schema
const userSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

// Prevent model overwrite in development
const User = models.User || model<IUser>("User", userSchema);

export default User;
