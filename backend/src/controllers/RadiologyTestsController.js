const { RadiologyTests } = require('../models');

class RadiologyTestsController {
  static async createRadiologyTest(req, res) {
    try {
      if (!req.body.test_code) {
        return res.status(400).json({
          success: false,
          message: 'Test code is required'
        });
      }
      if (!req.body.test_name) {
        return res.status(400).json({
          success: false,
          message: 'Test name is required'
        });
      }

      const radiologyTest = await RadiologyTests.create(req.body);
     
      res.status(201).json({
        success: true,
        data: radiologyTest
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getAllRadiologyTests(req, res) {
    try {
      const radiologyTests = await RadiologyTests.findAll();
      res.json({ success: true, data: radiologyTests });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getRadiologyTestById(req, res) {
    try {
      const radiologyTest = await RadiologyTests.findByPk(req.params.id);
      if (!radiologyTest) {
        return res.status(404).json({ success: false, message: 'Radiology test not found' });
      }
     
      res.json({
        success: true,
        data: radiologyTest
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async updateRadiologyTest(req, res) {
    try {
      const [updated] = await RadiologyTests.update(req.body, {
        where: { rad_test_id: req.params.id }
      });
      if (!updated) {
        return res.status(404).json({ success: false, message: 'Radiology test not found' });
      }
      const updatedTest = await RadiologyTests.findByPk(req.params.id);
     
      res.json({
        success: true,
        data: updatedTest
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async deleteRadiologyTest(req, res) {
    try {
      const deleted = await RadiologyTests.destroy({
        where: { rad_test_id: req.params.id }
      });
      if (!deleted) {
        return res.status(404).json({ success: false, message: 'Radiology test not found' });
      }
      res.json({ success: true, message: 'Radiology test deleted successfully' });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}

module.exports = RadiologyTestsController;