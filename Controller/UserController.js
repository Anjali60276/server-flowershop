const bcrypt = require("bcryptjs");
const Users = require("../Model/UserModel");
const jwt = require('jsonwebtoken');

const SECRET_KEY = "mernstack";

const Adduser = async (req, res) => {
  try {
    console.log("Request Body:", req.body); // Add this line
    
    const { uname, uemail, upassword, uaddress, uphoneno } = req.body;
    const hashpassword = await bcrypt.hash(upassword, 10);
    
    console.log("Creating user with:", { uname, uemail, uaddress, uphoneno }); // Add this line
    
    const newuser = new Users({
      name: uname,
      email: uemail,
      password: hashpassword,
      address: uaddress,
      phone: uphoneno,
    });
    
    await newuser.save();
    console.log("User saved successfully:", newuser._id); // Add this line
    
    res.status(201).json({ message: "user Created", newuser });
  } catch (err) {
    console.log("Error in Adduser:", err.message); // Add this line
    res.status(500).json({ message: "server error", error: err.message });
  }
};

const Getuser = async (req, res) => {
  try {
    const getusers = await Users.find();
    res.status(200).json({ message: "all users fetched", getusers });
  } catch (error) {
    res.status(500).json({ message: "server error", error });
  }
};

const GetuserById = async (req, res) => {
  try {
    const { uid } = req.params;
    const oneuser = await Users.findById(uid);
    if (!oneuser) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: "user found", oneuser });
  } catch (error) {
    res.status(500).json({ message: "server error", error });
  }
};

const Deleteusers = async (req, res) => {
  try {
    const { uid } = req.params;
    const deleteuser = await Users.findByIdAndDelete(uid);
    res.status(200).json({ message: "user deleted", deleteuser });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "server error", error });
  }
};

const Login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const matcheduser = await Users.findOne({ email });

    if (!matcheduser) {
      return res.json({ success: false, message: "invalid user" });
    }

    const checkpass = await bcrypt.compare(password, matcheduser.password);
    if (!checkpass) {
      return res.json({ success: false, message: "invalid credential!!" });
    }

    const Token = jwt.sign({ id: matcheduser._id }, SECRET_KEY);

    // ✅ Added role here
    res.json({
      success: true,
      message: "Login successfully",
      Token,
      role: matcheduser.role, // <-- This line added
    });

  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "server error" });
  }
};


const GetProfile = async (req, res) => {
  try {
    const iduser = req.userId; // Fixed: should be req.userId (not req.userId.id)
    const user = await Users.findById(iduser);
    if (!user) {
      return res.status(404).json({ message: "user not found" });
    }
    res.status(200).json({ message: "user found!", user });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "server error", error });
  }
};

const UpdateProfile = async (req, res) => {
  try {
    const iduser = req.userId; // Fixed: should be req.userId (not req.userId.id)
    
    const user = await Users.findById(iduser);
    if (!user) {
      return res.status(404).json({ message: "user not found" });
    }

    const updateData = {
      name: req.body.uname,
      email: req.body.uemail,
      phone: req.body.uphoneno,
      address: req.body.uaddress,
    };

    const updateprofile = await Users.findByIdAndUpdate(iduser, updateData, { new: true });
    res.status(200).json({ message: "profile updated successfully", users: updateprofile });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "server error", error });
  }
};

module.exports = { Adduser, Getuser, GetuserById, Login, Deleteusers, GetProfile, UpdateProfile };