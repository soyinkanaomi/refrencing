import mongoose, { Document, Schema } from "mongoose";
import { IUser } from "./Usermodel";

export interface IBook extends Document {
  title: string;
  author: string;
  publishedYear: number;
  user: IUser["_id"]; // reference user
}

const bookSchema = new Schema<IBook>(
  {
    title: { type: String, required: true },
    author: { type: String, required: true },
    publishedYear: { type: Number, required: true },
    user: { type: Schema.Types.ObjectId, ref: "User", required: true }, // reference
  },
  { timestamps: true }
);

export const Book = mongoose.model<IBook>("Book", bookSchema);
