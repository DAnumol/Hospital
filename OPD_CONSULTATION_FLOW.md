# 🏥 OPD CONSULTATION COMPLETE FLOW

## 📊 DATABASE STRUCTURE

### **4 Separate Tables:**

```
1. opd_consultations
   ├── consultation_id (PK)
   ├── visit_id
   ├── patient_id
   ├── doctor_id
   ├── chief_complaints
   ├── clinical_notes
   ├── diagnosis_code
   ├── treatment_plan
   └── follow_up_date

2. opd_prescriptions
   ├── prescription_id (PK)
   ├── consultation_id (FK) ← Links to consultation
   ├── visit_id
   ├── patient_id
   ├── medicine_id (FK) ← Links to medicines table
   ├── medicine_name
   ├── dosage
   ├── frequency
   ├── route
   ├── duration
   ├── quantity
   └── instructions

3. lab_orders
   ├── order_id (PK)
   ├── patient_id
   ├── visit_id
   ├── ordered_by (doctor_id)
   ├── order_date
   └── status

   lab_order_details (Child table)
   ├── detail_id (PK)
   ├── order_id (FK) ← Links to lab_orders
   ├── test_id (FK) ← Links to lab_tests table
   ├── test_name
   ├── sample_type
   ├── charge
   └── status

4. radiology_orders
   ├── rad_order_id (PK)
   ├── patient_id
   ├── visit_id
   ├── rad_test_id (FK) ← Links to radiology_tests table
   ├── test_name
   ├── modality
   ├── clinical_info
   ├── ordered_by (doctor_id)
   ├── order_date
   └── status
```

---

## 🔄 COMPLETE WORKFLOW

### **When Doctor Clicks "Consult" Button:**

```
Frontend Form Shows 4 Sections:
├── 1. Consultation Details (Text fields)
├── 2. Prescription (Multiple medicines - Array)
├── 3. Lab Orders (Select tests from dropdown - Array)
└── 4. Radiology Orders (Select tests from dropdown - Array)
```

### **Data Saving Flow:**

```javascript
// STEP 1: Save Consultation
POST /api/opd-consultations
{
  visit_id: 1,
  patient_id: 1,
  doctor_id: 1,
  chief_complaints: "Fever and headache",
  clinical_notes: "Patient has viral fever",
  diagnosis_code: "A90",
  treatment_plan: "Rest and medication",
  follow_up_date: "2024-02-05",
  hospital_id: 1
}
Response: { consultation_id: 101 }

// STEP 2: Save Prescriptions (Multiple)
POST /api/opd-prescriptions (Call multiple times or bulk)
[
  {
    consultation_id: 101, ← From Step 1
    visit_id: 1,
    patient_id: 1,
    medicine_id: 1, ← From medicines dropdown
    medicine_name: "Paracetamol 500mg",
    dosage: "500mg",
    frequency: "3 times a day",
    route: "Oral",
    duration: "5 days",
    quantity: 15,
    instructions: "After meals",
    prescribed_by: 1,
    hospital_id: 1
  },
  {
    consultation_id: 101,
    medicine_id: 2,
    medicine_name: "Amoxicillin 250mg",
    ...
  }
]

// STEP 3: Save Lab Orders
// 3a. Create Lab Order Header
POST /api/lab-orders
{
  patient_id: 1,
  visit_id: 1,
  visit_type: "OPD",
  ordered_by: 1,
  order_date: "2024-01-27",
  status: "Ordered",
  hospital_id: 1
}
Response: { order_id: 201 }

// 3b. Create Lab Order Details (Multiple tests)
POST /api/lab-order-details (Call multiple times)
[
  {
    order_id: 201, ← From Step 3a
    test_id: 1, ← From lab_tests dropdown
    test_name: "Complete Blood Count",
    sample_type: "Blood",
    charge: 300,
    status: "Pending",
    hospital_id: 1
  },
  {
    order_id: 201,
    test_id: 2,
    test_name: "Liver Function Test",
    ...
  }
]

// STEP 4: Save Radiology Orders (Multiple)
POST /api/radiology-orders (Call multiple times)
[
  {
    patient_id: 1,
    visit_id: 1,
    visit_type: "OPD",
    rad_test_id: 1, ← From radiology_tests dropdown
    test_name: "X-Ray Chest",
    modality: "X-Ray",
    clinical_info: "Check for pneumonia",
    ordered_by: 1,
    order_date: "2024-01-27",
    status: "Ordered",
    hospital_id: 1
  }
]

// STEP 5: Update Appointment Status
PUT /api/opd-appointments/:id
{
  status: "Consulted"
}
```

---

## 💻 FRONTEND IMPLEMENTATION

### **Form Structure:**

```jsx
<Form onFinish={handleSubmit}>
  {/* Section 1: Consultation */}
  <Card title="Consultation Details">
    <TextArea name="chief_complaints" />
    <TextArea name="clinical_notes" />
    <Input name="diagnosis_code" />
    <TextArea name="treatment_plan" />
    <DatePicker name="follow_up_date" />
  </Card>

  {/* Section 2: Prescriptions */}
  <Card title="Prescriptions">
    <Form.List name="prescriptions">
      {(fields, { add, remove }) => (
        <>
          {fields.map(field => (
            <Row key={field.key}>
              <Select name="medicine_id" /> {/* From medicines table */}
              <Input name="dosage" />
              <Input name="frequency" />
              <Input name="duration" />
              <InputNumber name="quantity" />
              <Button onClick={() => remove(field.name)}>Remove</Button>
            </Row>
          ))}
          <Button onClick={() => add()}>Add Medicine</Button>
        </>
      )}
    </Form.List>
  </Card>

  {/* Section 3: Lab Orders */}
  <Card title="Lab Orders">
    <Select 
      mode="multiple" 
      name="lab_tests"
      options={labTests} {/* From lab_tests table */}
    />
  </Card>

  {/* Section 4: Radiology Orders */}
  <Card title="Radiology Orders">
    <Select 
      mode="multiple" 
      name="radiology_tests"
      options={radiologyTests} {/* From radiology_tests table */}
    />
  </Card>

  <Button type="primary" htmlType="submit">
    Save Consultation
  </Button>
</Form>
```

### **Submit Handler:**

```javascript
const handleSubmit = async (values) => {
  try {
    // 1. Save Consultation
    const consultRes = await opdConsultationService.create({
      visit_id: appointmentId,
      patient_id: appointment.patient_id,
      doctor_id: appointment.doctor_id,
      chief_complaints: values.chief_complaints,
      clinical_notes: values.clinical_notes,
      diagnosis_code: values.diagnosis_code,
      treatment_plan: values.treatment_plan,
      follow_up_date: values.follow_up_date,
      hospital_id: 1
    });
    
    const consultationId = consultRes.data.consultation_id;

    // 2. Save Prescriptions (Loop)
    for (const prescription of values.prescriptions) {
      await opdPrescriptionService.create({
        consultation_id: consultationId,
        visit_id: appointmentId,
        patient_id: appointment.patient_id,
        medicine_id: prescription.medicine_id,
        dosage: prescription.dosage,
        frequency: prescription.frequency,
        duration: prescription.duration,
        quantity: prescription.quantity,
        prescribed_by: appointment.doctor_id,
        hospital_id: 1
      });
    }

    // 3. Save Lab Orders
    if (values.lab_tests?.length > 0) {
      // Create lab order header
      const labOrderRes = await labOrderService.create({
        patient_id: appointment.patient_id,
        visit_id: appointmentId,
        visit_type: 'OPD',
        ordered_by: appointment.doctor_id,
        order_date: new Date(),
        hospital_id: 1
      });
      
      const orderId = labOrderRes.data.order_id;
      
      // Create lab order details
      for (const testId of values.lab_tests) {
        const test = labTests.find(t => t.test_id === testId);
        await labOrderDetailService.create({
          order_id: orderId,
          test_id: testId,
          test_name: test.test_name,
          sample_type: test.sample_type,
          charge: test.price,
          hospital_id: 1
        });
      }
    }

    // 4. Save Radiology Orders (Loop)
    for (const radTestId of values.radiology_tests || []) {
      const test = radiologyTests.find(t => t.rad_test_id === radTestId);
      await radiologyOrderService.create({
        patient_id: appointment.patient_id,
        visit_id: appointmentId,
        visit_type: 'OPD',
        rad_test_id: radTestId,
        test_name: test.test_name,
        modality: test.modality,
        ordered_by: appointment.doctor_id,
        order_date: new Date(),
        hospital_id: 1
      });
    }

    // 5. Update appointment status
    await opdAppointmentService.update(appointmentId, {
      status: 'Consulted'
    });

    message.success('Consultation saved successfully!');
    navigate('/opd');
  } catch (error) {
    message.error('Failed to save consultation');
  }
};
```

---

## 📝 SUMMARY

### **Where Data Saves:**

1. **Consultation Details** → `opd_consultations` table
2. **Each Medicine** → `opd_prescriptions` table (multiple rows)
3. **Lab Tests** → 
   - Header: `lab_orders` table (1 row)
   - Details: `lab_order_details` table (multiple rows, one per test)
4. **Radiology Tests** → `radiology_orders` table (multiple rows, one per test)

### **Dropdowns Data From:**
- Medicines → `medicines` table
- Lab Tests → `lab_tests` table
- Radiology Tests → `radiology_tests` table

### **Key Points:**
- ✅ Consultation saved first to get `consultation_id`
- ✅ Prescriptions link to `consultation_id`
- ✅ Lab orders have 2 tables (header + details)
- ✅ Radiology orders are direct (no details table)
- ✅ All link to same `visit_id` and `patient_id`

---

**Ready to implement!** Need me to create the complete OPD Consultation page?
