require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { sequelize } = require('./models');
const doctorRoutes = require('./routes/doctorRoutes');
const authRoutes = require('./routes/authRoutes');
const hospitalRoutes = require('./routes/hospitalRoutes');
const employeeRoutes = require('./routes/employeeRoutes');
const departmentRoutes = require('./routes/departmentRoutes');
const patientRoutes = require('./routes/patientRoutes');
const opdConsultationRoutes = require('./routes/opdConsultationRoutes');
const wardRoutes = require('./routes/wardRoutes');
const bedRoutes = require('./routes/bedRoutes');
const ipdNurseAssignmentRoutes = require('./routes/ipdNurseAssignmentRoutes');
const grnDetailRoutes = require('./routes/grnDetailRoutes');
const stockIssueRoutes = require('./routes/stockIssueRoutes');
const stockReturnRoutes = require('./routes/stockReturnRoutes');
const opdAppointmentRoutes = require('./routes/opdAppointmentRoutes');
const opdVisitRoutes = require('./routes/opdVisitRoutes');
const opdVitalRoutes = require('./routes/opdVitalRoutes');
const ipdAdmissionRoutes = require('./routes/ipdAdmissionRoutes');
const ipdProgressNoteRoutes = require('./routes/ipdProgressNoteRoutes');
const ipdDischargeSummaryRoutes = require('./routes/ipdDischargeSummaryRoutes');
const inventoryItemRoutes = require('./routes/inventoryItemRoutes');
const ipdDischargeNursingSummaryRoutes = require('./routes/ipdDischargeNursingSummaryRoutes');
const inventoryCategoryRoutes = require('./routes/inventoryCategoryRoutes');
const vendorRoutes = require('./routes/vendorRoutes');
const purchaseOrderRoutes = require('./routes/purchaseOrderRoutes');
const purchaseOrderDetailRoutes = require('./routes/purchaseOrderDetailRoutes');
const goodsReceiptNoteRoutes = require('./routes/goodsReceiptNoteRoutes');
const patientMedicalHistoryRoutes = require('./routes/PatientMedicalHistoryRoutes');
const medicineRoutes = require('./routes/medicineRoutes');
const medicinebatchRoutes = require('./routes/medicineBatchRoutes');
const patientClinicalHistory = require('./routes/patientClinicalHistoryRoutes');
const patientMedicationHistoryRoutes = require('./routes/patientMedicationHistoryRoutes');
const otRoomsRoutes = require('./routes/otRoomsRoutes');
const otBookingsRoutes = require('./routes/otBookingsRoutes');
const otPreoperativeRoutes = require('./routes/otPreOperativeRoutes');
const otintraoperativeRoutes = require('./routes/otIntraOperativeRoutes');
const otpostoperativeRoutes = require('./routes/otPostOperativeRoutes');
const opdPrescriptionRoutes = require('./routes/opdPrescriptionRoutes');
const pharmacySaleRoutes = require('./routes/pharmacySaleRoutes');
const pharmacySaleDetailRoutes = require('./routes/pharmacySaleDetailRoutes');
const labTestRoutes = require('./routes/labTestRoutes');
const labOrderRoutes = require('./routes/labOrderRoutes');
const labOrderDetailRoutes = require('./routes/labOrderDetailRoutes');
const labSampleRoutes = require('./routes/labSampleRoutes');
const labResultRoutes = require('./routes/labResultRoutes');
const labReportRoutes = require('./routes/labReportRoutes');
const equipmentRoutes = require('./routes/equipmentRoutes');
const preventiveMaintenanceRoutes = require('./routes/preventiveMaintenanceRoutes');
const maintenanceRequestRoutes = require('./routes/maintenanceRequestRoutes');
const maintenanceHistoryRoutes = require('./routes/maintenanceHistoryRoutes');
const billingEpisodeRoutes = require('./routes/billingEpisodeRoutes');
const billChargeRoutes = require('./routes/billChargeRoutes');
const billRoutes = require('./routes/billRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const paymentAdvanceRoutes = require('./routes/paymentAdvanceRoutes');
const refundRoutes = require('./routes/refundRoutes');
const chargeMasterRoutes = require('./routes/chargeMasterRoutes');
const packageRoutes = require('./routes/packageRoutes');
const otconsumablesusedRoutes = require('./routes/otConsumablesUsedRoutes');
const radiologyTestsRoutes = require('./routes/radiologyTestsRoutes');
const radiologyOrdersRoutes = require('./routes/radiologyOrdersRoutes');
const radiologyImagingRoutes = require('./routes/radiologyImagingRoutes');
const radiologyReportsRoutes = require('./routes/radiologyReportsRoutes');
const doctorSchedulesRoutes = require('./routes/doctorSchedulesRoutes');
const employeeAttendanceRoutes = require('./routes/employeeAttendanceRoutes');
const medicineCategoryRoutes = require('./routes/medicineCategoryRoutes');

 
const app = express();

// CORS middleware
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true
}));

app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/hospitals', hospitalRoutes);
app.use('/api/doctors', doctorRoutes);
app.use('/api/employees', employeeRoutes);
app.use('/api/departments', departmentRoutes);
app.use('/api/patients', patientRoutes);
app.use('/api/opd-consultations', opdConsultationRoutes);
app.use('/api/wards', wardRoutes);
app.use('/api/beds', bedRoutes);
app.use('/api/ipd-nurse-assignments', ipdNurseAssignmentRoutes);
app.use('/api/grn-details', grnDetailRoutes);
app.use('/api/stock-issues', stockIssueRoutes);
app.use('/api/stock-returns', stockReturnRoutes);
app.use('/api/opd-appointments', opdAppointmentRoutes);
app.use('/api/opd-visits', opdVisitRoutes);
app.use('/api/opd-vitals', opdVitalRoutes);
app.use('/api/ipd-admissions', ipdAdmissionRoutes);
app.use('/api/ipd-progress-notes', ipdProgressNoteRoutes);
app.use('/api/ipd-discharge-summary', ipdDischargeSummaryRoutes);
app.use('/api/inventory-items', inventoryItemRoutes);
app.use('/api/ipd-discharge-nursing-summary', ipdDischargeNursingSummaryRoutes);
app.use('/api/inventory-categories', inventoryCategoryRoutes);
app.use('/api/vendors', vendorRoutes);
app.use('/api/purchase-orders', purchaseOrderRoutes);
app.use('/api/purchase-order-details', purchaseOrderDetailRoutes);
app.use('/api/goods-receipt-notes', goodsReceiptNoteRoutes);
app.use('/api/patient-medical-history', patientMedicalHistoryRoutes);
app.use('/api/medicine', medicineRoutes);
app.use('/api/medicine-batch', medicinebatchRoutes);
app.use('/api/patient-clinical-history', patientClinicalHistory);
app.use('/api/patient-medication-history', patientMedicationHistoryRoutes);
app.use('/api/ot-rooms', otRoomsRoutes);
app.use('/api/ot-bookings', otBookingsRoutes);
app.use('/api/ot-pre-operative', otPreoperativeRoutes);
app.use('/api/ot-intra-operative', otintraoperativeRoutes);
app.use('/api/ot-post-operative', otpostoperativeRoutes);
app.use('/api/opd-prescriptions', opdPrescriptionRoutes);
app.use('/api/pharmacy-sales', pharmacySaleRoutes);
app.use('/api/pharmacy-sale-details', pharmacySaleDetailRoutes);
app.use('/api/lab-tests', labTestRoutes);
app.use('/api/lab-orders', labOrderRoutes);
app.use('/api/lab-order-details', labOrderDetailRoutes);
app.use('/api/lab-samples', labSampleRoutes);
app.use('/api/lab-results', labResultRoutes);
app.use('/api/lab-reports', labReportRoutes);
app.use('/api/equipment', equipmentRoutes);
app.use('/api/preventive-maintenance', preventiveMaintenanceRoutes);
app.use('/api/maintenance-requests', maintenanceRequestRoutes);
app.use('/api/maintenance-history', maintenanceHistoryRoutes);
app.use('/api/billing-episodes', billingEpisodeRoutes);
app.use('/api/bill-charges', billChargeRoutes);
app.use('/api/bills', billRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/payment-advances', paymentAdvanceRoutes);
app.use('/api/refunds', refundRoutes);
app.use('/api/charge-master', chargeMasterRoutes);
app.use('/api/packages', packageRoutes);
app.use('/api/ot-consumables-used', otconsumablesusedRoutes);
app.use('/api/radiology-tests', radiologyTestsRoutes);
app.use('/api/radiology-orders', radiologyOrdersRoutes);
app.use('/api/radiology-imaging', radiologyImagingRoutes);
app.use('/api/radiology-reports', radiologyReportsRoutes);
app.use('/api/doctor-schedules', doctorSchedulesRoutes);
app.use('/api/employee-attendance', employeeAttendanceRoutes);
app.use('/api/medicine_category', medicineCategoryRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Hospital Management System SaaS API is running' });
});

// Test database connection
sequelize.authenticate()
  .then(() => console.log('Database connected successfully'))
  .catch(err => console.error('Database connection failed:', err));

module.exports = app;