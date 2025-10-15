// server.js
require('dotenv').config(); // load MONGO_URI from .env
const mongoose = require('mongoose');
const Person = require('./personModel'); // our model

// 1) Connect to MongoDB Atlas
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

/* ========== CREATE: single document ========== */
// Create a single person instance and save it to the DB
async function createAndSavePerson() {
  try {
    // Create a new document using the Person model (constructor)
    const person = new Person({
      name: 'John Doe',
      age: 25,
      favoriteFoods: ['Pizza', 'Burger']
    });

    // save() persists the document to the DB
    const saved = await person.save();
    console.log('Saved person:', saved);
    return saved;
  } catch (err) {
    console.error('Error in createAndSavePerson:', err);
    throw err;
  }
}

/* ========== CREATE: many documents (Model.create) ========== */
// Use Model.create to insert multiple documents at once
async function createManyPeople(arrayOfPeople) {
  try {
    const created = await Person.create(arrayOfPeople);
    console.log(`Created ${created.length} people`);
    return created;
  } catch (err) {
    console.error('Error in createManyPeople:', err);
    throw err;
  }
}

/* ========== READ: Model.find() ========== */
// Find all people with a certain name
async function findPeopleByName(personName) {
  try {
    const results = await Person.find({ name: personName });
    console.log(`Found ${results.length} people with name ${personName}`);
    return results;
  } catch (err) {
    console.error('Error in findPeopleByName:', err);
    throw err;
  }
}

/* ========== READ: Model.findOne() ========== */
// Find one person who has a certain food in favoriteFoods
async function findOneByFood(food) {
  try {
    const person = await Person.findOne({ favoriteFoods: food });
    console.log('Found person with food:', person);
    return person;
  } catch (err) {
    console.error('Error in findOneByFood:', err);
    throw err;
  }
}

/* ========== READ: Model.findById() ========== */
async function findPersonById(personId) {
  try {
    const person = await Person.findById(personId);
    console.log('Found by id:', person);
    return person;
  } catch (err) {
    console.error('Error in findPersonById:', err);
    throw err;
  }
}

/* ========== UPDATE: Find -> Edit -> Save ========== */
// Find by id, push 'hamburger' into favoriteFoods, save document
async function findEditThenSave(personId) {
  try {
    const person = await Person.findById(personId);
    if (!person) {
      console.log('No person found with id:', personId);
      return null;
    }
    // modify the array
    person.favoriteFoods.push('hamburger');
    // save will persist the change
    const updated = await person.save();
    console.log('Updated person (push & save):', updated);
    return updated;
  } catch (err) {
    console.error('Error in findEditThenSave:', err);
    throw err;
  }
}

/* ========== UPDATE: findOneAndUpdate (new: true to return updated doc) ========== */
// Find a person by name and set age to 20, returning the updated document.
async function findAndUpdate(personName) {
  try {
    const updated = await Person.findOneAndUpdate(
      { name: personName },    // search
      { age: 20 },             // update
      { new: true }            // return the updated doc
    );
    console.log('findOneAndUpdate result:', updated);
    return updated;
  } catch (err) {
    console.error('Error in findAndUpdate:', err);
    throw err;
  }
}

/* ========== DELETE: findByIdAndRemove ========== */
async function removeById(personId) {
  try {
    const removed = await Person.findByIdAndRemove(personId);
    console.log('Removed document:', removed);
    return removed;
  } catch (err) {
    console.error('Error in removeById:', err);
    throw err;
  }
}

/* ========== DELETE: removeMany / deleteMany ========== */
// Delete all documents with name "Mary"
async function removeManyPeople() {
  try {
    const res = await Person.deleteMany({ name: 'Mary' });
    // deleteMany returns an object with deletedCount
    console.log('deleteMany result:', res);
    return res;
  } catch (err) {
    console.error('Error in removeManyPeople:', err);
    throw err;
  }
}

/* ========== CHAINING: Query helpers ========== */
// Find people who like burritos, sort by name, limit to 2 docs, hide age
async function queryChain() {
  try {
    const results = await Person.find({ favoriteFoods: 'burritos' })
      .sort({ name: 1 })   // 1 ascending, -1 descending
      .limit(2)
      .select('-age')      // exclude the age field
      .exec();             // execute the query
    console.log('queryChain results:', results);
    return results;
  } catch (err) {
    console.error('Error in queryChain:', err);
    throw err;
  }
}

/* ========== UTILITY: drop DB or drop collection (use carefully) ========== */
// Drop the entire database (DESTRUCTIVE)
async function dropDatabase() {
  try {
    await mongoose.connection.dropDatabase();
    console.log('Dropped the database.');
  } catch (err) {
    console.error('Error dropping database:', err);
    throw err;
  }
}

// Drop only the "people" collection
async function dropPeopleCollection() {
  try {
    await mongoose.connection.dropCollection('people');
    console.log('Dropped "people" collection.');
  } catch (err) {
    if (err && err.code === 26) {
      console.log('"people" collection does not exist.');
    } else {
      console.error('Error dropping "people" collection:', err);
      throw err;
    }
  }
}

/* ===========================
   How to run functions below
   ===========================
   To use any function, uncomment the call you want and run:
     node server.js

   Example:
     createAndSavePerson();

   IMPORTANT: After running one of these and verifying results, comment it back out,
   otherwise it will run every time you start the script.
*/

// EXAMPLES (uncomment one at a time to test)

// createAndSavePerson();
// createManyPeople([{ name: 'Alice', age: 23, favoriteFoods: ['burritos', 'salad'] }, { name: 'Mary', age: 30, favoriteFoods: ['sushi'] }]);
// findPeopleByName('Alice');
// findOneByFood('burritos');
// findPersonById('PUT_ID_HERE');  // replace with an actual ID you saw in your DB
// findEditThenSave('PUT_ID_HERE');
// findAndUpdate('John Doe');
// removeById('PUT_ID_HERE');
// removeManyPeople();
// queryChain();
// dropPeopleCollection();
// dropDatabase();

// Keep Node process alive for the connection to close gracefully after operations complete.
// If you just run a function that completes, node will exit naturally. You can also force close:
// mongoose.connection.close();
