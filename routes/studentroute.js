const express = require ('express');
const router = express.Router();
const multer = require('multer');
var SC = require ('../controllers/StudentController');


const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./public/images");
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, file.fieldname + "-" + uniqueSuffix);
  },
});

const upload = multer({ storage: storage });

router.get('/',SC.get);
router.post('/screatedata',SC.screatedata);
router.delete('/:id', SC.sdelete);
router.patch('/:id', SC.seditdata);
module.exports = router;
