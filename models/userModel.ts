import mongoose from "mongoose";

type UserSchema = {
  firebaseUid: string;
  name: string;
  email: string;
  favourites: mongoose.Types.ObjectId[];
};

const userSchema = new mongoose.Schema<UserSchema>(
  {
    firebaseUid: {
      type: String,
      required: true,
      unique: true,
    },
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    favourites: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Property",
      },
    ],
  },
  { timestamps: true },
);

const User = (mongoose.models.User as mongoose.Model<UserSchema>) || mongoose.model<UserSchema>("User", userSchema);

export default User;
