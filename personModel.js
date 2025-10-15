// personModel.js

const mongoose = require('mongoose');

// 1️⃣ Define the Schema (the structure of your data)
const personSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  favoriteFoods: [String] // an array of strings
});

// 2️⃣ Create a Model based on the Schema
const Person = mongoose.model('Person', personSchema);

// 3️⃣ Export the model to use in other files
module.exports = Person;
