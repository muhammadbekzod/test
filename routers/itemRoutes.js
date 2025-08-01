const express = require("express");
const multer = require("multer");
const path = require("path");
const {
  AddItem,
  GetItemById,
  EditItem,
  DeleteItem,
  GetAllItems,
  UploadImage,
} = require("../controllers/item.controller");
const { SignUp, SingIn } = require("../controllers/auth.controller");

const router = express.Router();

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1000);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({ storage });
router.post("/upload", upload.single("image"), UploadImage);
router.post("/add", AddItem);
router.get("/product-list", GetAllItems);
router.get("/product-list/:id", GetItemById);
router.put("/product/:id", EditItem);
router.delete("/product/:id", DeleteItem);

router.post("/sign-up", SignUp);
router.post("/sign-in", SingIn);

module.exports = router;

//POST /api/item/add-new-item => add product
//GET /api/item/product-list => Get all products
//GET /api/item/product-list/:id => Get product detail
//PUT /api/item/:id => EDIT product
//DELETE /api/item/:id => DELETE product
