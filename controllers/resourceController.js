const { Resource } = require('../models');
const { Op } = require('sequelize');

exports.getAllResources = async (req, res) => {
  try {
    const { category, search } = req.query;
    let whereClause = {};

    if (category) {
      whereClause.category = category;
    }
    if (search) {
      whereClause.title = { [Op.like]: `%${search}%` };
    }

    const resources = await Resource.findAll({ where: whereClause });
    res.json({ success: true, data: resources });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getSingleResource = async (req, res) => {
  try {
    const resource = await Resource.findByPk(req.params.id);
    if (!resource) {
      return res.status(404).json({ success: false, message: 'Resource not found' });
    }
    res.json({ success: true, data: resource });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.createResource = async (req, res) => {
  try {
    const { title, description, category, icon, content } = req.body;
    const newResource = await Resource.create({
      title, description, category, icon, content
    });
    res.status(201).json({ success: true, data: newResource });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.updateResource = async (req, res) => {
  try {
    const resource = await Resource.findByPk(req.params.id);
    if (!resource) {
      return res.status(404).json({ success: false, message: 'Resource not found' });
    }

    const { title, description, category, icon, content } = req.body;
    await resource.update({ title, description, category, icon, content });
    
    res.json({ success: true, data: resource });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.deleteResource = async (req, res) => {
  try {
    const resource = await Resource.findByPk(req.params.id);
    if (!resource) {
      return res.status(404).json({ success: false, message: 'Resource not found' });
    }

    await resource.destroy();
    res.json({ success: true, message: 'Resource deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
