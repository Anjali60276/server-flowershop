const mongoose = require("mongoose");
const Users = require("./Model/UserModel"); // adjust path if needed
const bcrypt = require("bcryptjs");

const MONGO_URL = "mongodb://127.0.0.1:27017/flowers"; // your DB

mongoose.connect(MONGO_URL)
  .then(() => console.log("DB Connected"))
  .catch(err => console.log(err));

const createAdmin = async () => {
  try {
    const existingAdmin = await Users.findOne({ uemail: "Sulu23@gmail.com" });

    if (existingAdmin) {
      console.log("Admin already exists!");
      process.exit();
    }

    const hashedPassword = await bcrypt.hash("admin123", 10); // change password if needed
    const admin = new Users({
      name: "SuperAdmin",       // match your schema required field
      uemail: "Sulu23@gmail.com",
      upassword: hashedPassword,
      uaddress: "Admin Street",
      uphoneno: "9999999999",
      role: "admin"             // important!
    });

    await admin.save();
    console.log("Admin created successfully!");
    process.exit();

  } catch (err) {
    console.log(err);
    process.exit();
  }
};

createAdmin();
