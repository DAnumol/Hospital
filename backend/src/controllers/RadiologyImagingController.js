const { RadiologyImaging, RadiologyOrders, Employee } = require('../models');

class RadiologyImagingController {
  static async createRadiologyImaging(req, res) {
    try {
      if (!req.body.rad_order_id) {
        return res.status(400).json({
          success: false,
          message: 'Radiology order ID is required'
        });
      }
      if (!req.body.technologist_id) {
        return res.status(400).json({
          success: false,
          message: 'Technologist ID is required'
        });
      }

      // Validate image size (5MB max)
      if (req.body.images_path) {
        const imageSize = Buffer.byteLength(req.body.images_path, 'base64');
        const maxSize = 5 * 1024 * 1024; // 5MB
        if (imageSize > maxSize) {
          return res.status(400).json({
            success: false,
            message: 'Image size exceeds 5MB limit'
          });
        }
      }

      const radiologyImaging = await RadiologyImaging.create(req.body);
      const radiologyOrder = await RadiologyOrders.findByPk(req.body.rad_order_id);
      const technologist = await Employee.findByPk(req.body.technologist_id);
     
      res.status(201).json({
        success: true,
        data: {
          ...radiologyImaging.toJSON(),
          radiologyOrder: radiologyOrder ? { rad_order_id: radiologyOrder.rad_order_id, test_name: radiologyOrder.test_name } : null,
          technologist: technologist ? { id: technologist.id, name: technologist.name } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getAllRadiologyImaging(req, res) {
    try {
      const { rad_order_id } = req.query;
      const whereClause = rad_order_id ? { rad_order_id } : {};
      
      const radiologyImaging = await RadiologyImaging.findAll({ where: whereClause });
     
      const imagingWithDetails = await Promise.all(
        radiologyImaging.map(async (imaging) => {
          const radiologyOrder = await RadiologyOrders.findByPk(imaging.rad_order_id);
          const technologist = await Employee.findByPk(imaging.technologist_id);
          
          // Convert BLOB to base64 string
          const imagingData = imaging.toJSON();
          if (imagingData.images_path && Buffer.isBuffer(imagingData.images_path)) {
            imagingData.images_path = imagingData.images_path.toString('utf-8');
          }
          
          return {
            ...imagingData,
            radiologyOrder: radiologyOrder ? { rad_order_id: radiologyOrder.rad_order_id, test_name: radiologyOrder.test_name } : null,
            technologist: technologist ? { employee_id: technologist.employee_id, full_name: technologist.full_name } : null
          };
        })
      );
     
      res.json({ success: true, data: imagingWithDetails });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async getRadiologyImagingById(req, res) {
    try {
      const radiologyImaging = await RadiologyImaging.findByPk(req.params.id);
      if (!radiologyImaging) {
        return res.status(404).json({ success: false, message: 'Radiology imaging record not found' });
      }
     
      const radiologyOrder = await RadiologyOrders.findByPk(radiologyImaging.rad_order_id);
      const technologist = await Employee.findByPk(radiologyImaging.technologist_id);
      
      // Convert BLOB to base64 string
      const imagingData = radiologyImaging.toJSON();
      if (imagingData.images_path && Buffer.isBuffer(imagingData.images_path)) {
        imagingData.images_path = imagingData.images_path.toString('utf-8');
      }
     
      res.json({
        success: true,
        data: {
          ...imagingData,
          radiologyOrder: radiologyOrder ? { rad_order_id: radiologyOrder.rad_order_id, test_name: radiologyOrder.test_name } : null,
          technologist: technologist ? { employee_id: technologist.employee_id, full_name: technologist.full_name } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async updateRadiologyImaging(req, res) {
    try {
      const [updated] = await RadiologyImaging.update(req.body, {
        where: { imaging_id: req.params.id }
      });
      if (!updated) {
        return res.status(404).json({ success: false, message: 'Radiology imaging record not found' });
      }
      const updatedImaging = await RadiologyImaging.findByPk(req.params.id);
      const radiologyOrder = await RadiologyOrders.findByPk(updatedImaging.rad_order_id);
      const technologist = await Employee.findByPk(updatedImaging.technologist_id);
     
      res.json({
        success: true,
        data: {
          ...updatedImaging.toJSON(),
          radiologyOrder: radiologyOrder ? { rad_order_id: radiologyOrder.rad_order_id, test_name: radiologyOrder.test_name } : null,
          technologist: technologist ? { id: technologist.id, name: technologist.name } : null
        }
      });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }

  static async deleteRadiologyImaging(req, res) {
    try {
      const deleted = await RadiologyImaging.destroy({
        where: { imaging_id: req.params.id }
      });
      if (!deleted) {
        return res.status(404).json({ success: false, message: 'Radiology imaging record not found' });
      }
      res.json({ success: true, message: 'Radiology imaging record deleted successfully' });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  }
}

module.exports = RadiologyImagingController;