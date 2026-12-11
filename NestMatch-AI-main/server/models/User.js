const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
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

    age: {
      type: Number,
      default: null,
    },

    gender: {
      type: String,
      default: "",
    },

    occupation: {
      type: String,
      default: "",
    },

    city: {
      type: String,
      default: "",
    },

    profileImage: {
      type: String,
      default: "",
    },

    bio: {
      type: String,
      default: "",
    },

    preferences: {
      budget: {
        type: Number,
        default: 0,
      },

      smoking: {
        type: Boolean,
        default: false,
      },

      pets: {
        type: Boolean,
        default: false,
      },

      food: {
        type: String,
        default: "",
      },

      sleepSchedule: {
        type: String,
        default: "",
      },

      cleanliness: {
        type: String,
        default: "",
      },

      preferredGender: {
        type: String,
        default: "Any",
      },
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("User", userSchema);