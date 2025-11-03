var express = require('express');
var router = express.Router();
const petsControllers = require ('../controllers/petsControllers');
const uploadImage = require('../middlewares/uploadImage');

// router.get('/addpet/:id', petsControllers.renderAddPet);
// router.post('/addpet/:id',uploadImage("pets"), petsControllers.addPet);

router.get('/addpet', petsControllers.renderAddPet);
router.post('/addpet',uploadImage("pets"), petsControllers.addPet);

router.get("/deletePet/:pet_id", petsControllers.deletePet);

router.get("/editpet/:pet_id", petsControllers.renderEditPet);
router.post("/editpet/:pet_id", uploadImage("pets"), petsControllers.editPet);

module.exports = router;



