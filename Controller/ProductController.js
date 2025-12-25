const Product = require("../Model/ProductModel");  // ← CHANGE THIS LINE

const AddProduct = async (req, res) => {
  try {
    const { pname, pdesc, pprice, pqty, catid } = req.body;
    const UserImage = req.file ? req.file.filename : null;

    const newProduct = new Product({
      pname,
      pdesc,
      pprice,
      pimage: UserImage,
      pqty,
      catid,
    });

    await newProduct.save();
    res.status(201).json({ message: "Product is added", newProduct });
    console.log("✅ Product is added!!");
  } catch (error) {
    res.status(500).json({ message: "internal server error", error: error.message });
    console.log("error in AddProduct", error);
  }
};

const Getproduct = async (req, res) => {
  try {
    const getproduct = await Product.find().populate('catid', 'category_name');
    res.status(200).json({ message: "all Product fetched", getproduct });
    console.log(getproduct);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
    console.log(error);
  }
};

const GetproductById = async (req, res) => {
  try {
    const { pid } = req.params;
    const oneproduct = await Product.findById(pid).populate('catid', 'category_name');

    if (!oneproduct) {
      return res.status(404).json({ message: "product not found" });
    }
    console.log(oneproduct);
    return res.status(200).json({ message: "product found", oneproduct });
  } catch (error) {
    res.status(500).json({ message: "server error", error: error.message });
  }
};

const Updateproduct = async (req, res) => {
  try {
    const { pid } = req.params;
    const { pname, pdesc, pprice, pqty, catid } = req.body;
    
    const updateData = {
      pname,
      pdesc,
      pprice,
      pqty,
      catid
    };

    if (req.file) {
      updateData.pimage = req.file.filename;
    }

    const updatedproduct = await Product.findByIdAndUpdate(
      pid,
      updateData,
      { new: true, runValidators: true }
    );

    if (!updatedproduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({ message: "Product updated", updatedproduct });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "server error", error: error.message });
  }
};

const Deleteproduct = async (req, res) => {
  try {
    const { pid } = req.params;
    const deleteproduct = await Product.findByIdAndDelete(pid);
    
    if (!deleteproduct) {
      return res.status(404).json({ message: "Product not found" });
    }
    
    res.status(200).json({ message: "Product deleted", deleteproduct });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "server error", error: error.message });
  }
};

module.exports = { AddProduct, Getproduct, GetproductById, Updateproduct, Deleteproduct };