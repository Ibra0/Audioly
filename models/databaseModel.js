const mongoose = require("mongoose");
const User = require("./usersModel");
const Review = require("./reviewModel");
const slugify = require("slugify");

const ListingSchema = new mongoose.Schema(
  {
    pragraphNumber: {
      type: Number,
      unique: true,
    },
    paragraph: {
      type: String,
      index: {
        unique: true,
      },
    },
    translation: {
      type: String,
      index: {
        unique: true,
      },
    },
    user: [
      {
        type: mongoose.Schema.ObjectId,
        ref: "User",
        select: false,
      },
    ],
  },
  {
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

mongoose.set("autoIndex", false);

ListingSchema.set("autoIndex", false);

ListingSchema.virtual("reviews", {
  ref: "Review",
  foreignField: "data",
  localField: "_id",
});

ListingSchema.pre("save", async function (next) {
  const usersPromises = this.user.map(async (id) => await User.findById(id));
  this.users = await Promise.all(usersPromises);
  next();
});

const Audiocontent = mongoose.model("Audiodata", ListingSchema, "Audiodata");

module.exports = Audiocontent;
