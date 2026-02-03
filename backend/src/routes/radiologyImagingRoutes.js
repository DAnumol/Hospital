const express = require('express');
const RadiologyImagingController = require('../controllers/RadiologyImagingController');
const router = express.Router();

router.get('/', RadiologyImagingController.getAllRadiologyImaging);
router.get('/:id', RadiologyImagingController.getRadiologyImagingById);
router.post('/', RadiologyImagingController.createRadiologyImaging);
router.put('/:id', RadiologyImagingController.updateRadiologyImaging);
router.delete('/:id', RadiologyImagingController.deleteRadiologyImaging);

module.exports = router;