import mongoose from "mongoose";
import crypto from "crypto";

function generateApplicationId(): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = crypto.randomUUID().substring(0, 8).toUpperCase();
  return `LN-${timestamp}-${random}`;
}

const loanSchema = new mongoose.Schema(
  {
    borrower: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    applicationId: {
      type: String,
      default: generateApplicationId,
    },

    fullName: String,
    pan: String,
    dob: String,
    monthlySalary: Number,
    employmentMode: String,

    amount: Number,
    tenure: Number,
    interestRate: Number,
    interest: Number,
    totalRepayment: Number,

    salarySlip: String,
    documents: [String],

    status: {
      type: String,
      enum: [
        "DRAFT",
        "PENDING",
        "SANCTIONED",
        "DISBURSED",
        "CLOSED",
        "REJECTED",
      ],
      default: "DRAFT",
    },
    rejectionReason: String,
    paidAmount: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Drop the unique index on applicationId if it exists (to prevent E11000 duplicate key errors)
loanSchema.index({ applicationId: 1 });

export default mongoose.model("Loan", loanSchema);