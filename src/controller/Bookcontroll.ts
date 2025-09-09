import { Request, Response } from "express";
import { Book } from "../model/Bookmodel";
import { User } from "../model/Usermodel";

// 🟢 Create a new book (with user reference)
export const createBook = async (req: Request, res: Response) => {
  try {
    const { title, author, publishedYear, userId } = req.body;

    // check if user exists
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    const newBook = new Book({
      title,
      author,
      publishedYear,
      user: user._id,
    });

    await newBook.save();
    res.status(201).json({ message: "Book created", book: newBook });
  } catch (error: any) {
    res
      .status(500)
      .json({ message: "Error creating book", error: error.message });
  }
};


export const getBooks = async (req: Request, res: Response) => {
  try {
    const books = await Book.find().populate("user", "name email");
    res.status(200).json(books);
  } catch (error: any) {
    res
      .status(500)
      .json({ message: "Error fetching books", error: error.message });
  }
};
