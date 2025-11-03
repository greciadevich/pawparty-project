var express = require('express');
var router = express.Router();
const ownersControllers = require ('../controllers/ownersControllers');
const uploadImage = require('../middlewares/uploadImage')

router.get('/register', ownersControllers.renderRegister);

router.get('/login',ownersControllers.renderLogin);

router.post('/register',uploadImage("owners"), ownersControllers.register);
 
router.get('/allowners', ownersControllers.allOwners);

router.post('/login', ownersControllers.login)

router.get('/oneOwner/:id', ownersControllers.oneOwner)

module.exports = router;



