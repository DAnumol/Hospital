'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const { DataTypes } = require('sequelize');
    await queryInterface.addColumn('medicine_batches', 'grn_id', {
      type: DataTypes.INTEGER,
      allowNull: true,
      after: 'po_id'
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeColumn('medicine_batches', 'grn_id');
  }
};
