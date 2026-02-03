'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    try {
      await queryInterface.addColumn('grn_details', 'grn_id', {
        type: Sequelize.INTEGER,
        allowNull: false,
        after: 'grn_detail_id'
      });
      
      await queryInterface.addConstraint('grn_details', {
        fields: ['grn_id'],
        type: 'foreign key',
        name: 'fk_grn_details_grn_id',
        references: {
          table: 'goods_receipt_notes',
          field: 'grn_id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
      });
    } catch (error) {
      // Column might already exist, ignore error
      console.log('Column might already exist:', error.message);
    }
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeConstraint('grn_details', 'fk_grn_details_grn_id');
    await queryInterface.removeColumn('grn_details', 'grn_id');
  }
};
