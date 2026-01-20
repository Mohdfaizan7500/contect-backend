const express = require('express');
const { getAllContacts ,createContact,getContact,updateContect,deleteContect} = require('../controllers/customerController.js');
const { verifyToken } = require('../middleware/tokenHandler.js');
const router = express.Router();

router.use(verifyToken);
router.route('/').get(getAllContacts).post(createContact);
router.route('/:id').get(getContact).put(updateContect).delete(deleteContect);



module.exports = router;