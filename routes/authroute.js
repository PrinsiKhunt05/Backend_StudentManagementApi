
// npm i bcrypt password mate and
//  npm i multer imgae uplode karva mate

const express = require('express');
const router = express.Router();
const multer = require('multer');
var AC = require("../controllers/authController");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./public/images");
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, file.fieldname + "-" + uniqueSuffix);
  },
});

const upload = multer({ storage });

router.get('/', AC.get);
router.post('/createdata', upload.single("image"), AC.createdata);


module.exports = router;
