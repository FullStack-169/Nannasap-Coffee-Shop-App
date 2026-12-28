
import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    orderNumber: {
        type: String,
        required: true,
        unique: true,
    },
    customerName: {
      type: String,
      required: true,
      trim: true,
    },
    drinkId: {
      type: String,
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
    note: {
      type: String,
      default: "",
      trim: true,
    },
    status: {
      type: String,
      enum: ["Pending", "Preparing", "Completed"],
      default: "Pending",
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        ret.id = ret._id.toString();
        delete ret._id;
        delete ret.__v;
      },
    },
  }
);

const Order = mongoose.model("Order", orderSchema);

export default Order;
