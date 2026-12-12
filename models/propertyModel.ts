import mongoose from "mongoose";

type PropertySchema = {
  title: string;
  ownerId: mongoose.Schema.Types.ObjectId;
  price: number;
  address: string;
  listingType: "Buy" | "Rent";
  bedrooms: number;
  bathrooms: number;
  constructionStatus: "Ready to Move" | "Under Construction";
  furnishingStatus: "Unfurnished" | "Furnished" | "Semi-furnished";
  availabilityStatus: "Available" | "Sold" | "Rented";
  latitude: number;
  longitude: number;
  images: string[];
};

const propertySchema = new mongoose.Schema<PropertySchema>(
  {
    title: { type: String, required: true },
    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    price: { type: Number, required: true },
    address: { type: String, required: true },
    listingType: {
      type: String,
      enum: ["Buy", "Rent"],
      required: true,
    },
    bedrooms: { type: Number, required: true },
    bathrooms: { type: Number, required: true },
    constructionStatus: {
      type: String,
      enum: ["Ready to Move", "Under Construction"],
      required: true,
    },
    furnishingStatus: {
      type: String,
      enum: ["Unfurnished", "Furnished", "Semi-furnished"],
      required: true,
    },
    availabilityStatus: {
      type: String,
      enum: ["Available", "Sold", "Rented"],
      default: "Available",
    },
    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true },
    images: { type: [String], required: true },
  },
  { timestamps: true },
);

const Property =
  (mongoose.models.property as mongoose.Model<PropertySchema>) ||
  mongoose.model<PropertySchema>("Property", propertySchema);

export default Property;
