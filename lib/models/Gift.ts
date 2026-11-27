import { Schema, model, models } from "mongoose";

const GiftSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    images: { type: [String], default: [] },
    petType: { type: String, required: true, index: true },
    active: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

export default models.Gift || model("Gift", GiftSchema);
