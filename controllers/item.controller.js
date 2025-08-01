const Product = require("../modules/Product");

const AddItem = async (req, res) => {
  const {
    type,
    name,
    brand,
    price,
    people,
    location,
    year,
    descriptionOne,
    descriptionTwo,
    descriptionThree,
  } = req.body;

  if (!type || !name || !brand || !price || !people || !location || !year) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  try {
    const product = new Product({
      type,
      name,
      brand,
      price,
      people,
      location,
      year,
      descriptionOne,
      descriptionTwo,
      descriptionThree,
    });

    await product.save();

    res.status(201).json({ message: "Product added successfully", product });
  } catch (err) {
    res.status(500).json({
      message: "Error adding product",
      error: err.message,
    });
  }
};

const GetAllItems = async (req, res) => {
  try {
    const products = await Product.find();

    res.status(201).json(products);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error getting all products", error: err.message });
  }
};
const GetItemById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not Fount" });
    }
    res.json(product);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error get product list", error: err.message });
  }
};

const EditItem = async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!updated) {
      return res.status(404).json({ message: "Product not Fount" });
    }
    res.json({ message: "Product updated", product: updated });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error updating product", error: err.message });
  }
};

const DeleteItem = async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Product not Fount" });
    }
    res.json({ message: "Product deleted", product: deleted });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error Delete product", error: err.message });
  }
};

const UploadImage = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No File Uploaded" });
    }
    res.status(201).json({
      message: "File Uploaded successfully",
      filename: req.file.filename,
      fileUrl: `${req.file.filename}`,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error Uploading Image", error: err.message });
  }
};

module.exports = {
  AddItem,
  GetItemById,
  EditItem,
  DeleteItem,
  GetAllItems,
  UploadImage,
};
