# OPD Complete Workflow Story - From New Patient to Discharge

## 🆕 Scenario: Brand New Patient (First Time Visit)

### Complete Journey: Registration → Consultation → Discharge

```
═══════════════════════════════════════════════════════════════════
                    DAY 1: FIRST TIME PATIENT
═══════════════════════════════════════════════════════════════════

🕐 8:45 AM - PATIENT ARRIVES AT HOSPITAL
═══════════════════════════════════════════════════════════════════

Patient: Sarah Johnson (28 years old)
Problem: Severe headache for 2 days
Status: Never visited this hospital before (NEW PATIENT)

Patient: Walks into hospital reception
Patient: "Hello, I need to see a doctor"
Receptionist: "Good morning! Have you visited our hospital before?"
Patient: "No, this is my first time"
Receptionist: "No problem! Let me register you first"


🔷 STEP 1: PATIENT REGISTRATION (8:45 AM - 8:55 AM)
═══════════════════════════════════════════════════════════════════

Receptionist: Opens Patient Registration page (/patients)
Receptionist: Clicks "Add New Patient" button

System: Opens Patient Registration Form

Receptionist: "I need some details. May I have your ID proof?"
Patient: Gives Aadhar card

Receptionist fills form:

┌─────────────────────────────────────────────────────────────┐
│              PATIENT REGISTRATION FORM                       │
├─────────────────────────────────────────────────────────────┤
│ First Name: Sarah                                           │
│ Last Name: Johnson                                          │
│ Date of Birth: 15/03/1996                                   │
│ Age: 28 years (auto-calculated)                             │
│ Gender: Female                                              │
│ Blood Group: O+                                             │
│ Phone: +91 9876543210                                       │
│ Email: sarah.j@email.com                                    │
│ Address: 123, MG Road, Bangalore                            │
│ Emergency Contact: John Johnson (Father)                    │
│ Emergency Phone: +91 9876543211                             │
│ Aadhar Number: 1234-5678-9012                               │
└─────────────────────────────────────────────────────────────┘

Receptionist: Clicks "Save Patient"

System: Creates patient record
System: Generates UHID (Unique Hospital ID): HMS-2024-001234
System: Shows success message

Receptionist: "Your hospital ID is HMS-2024-001234"
Receptionist: "Please remember this for future visits"
Patient: "Okay, thank you"

✓ Patient Registration Complete
✓ UHID Generated: HMS-2024-001234


🔷 STEP 2: REGISTER OPD VISIT (8:55 AM - 9:00 AM)
═══════════════════════════════════════════════════════════════════

Receptionist: "Now let me register your visit"
Receptionist: Opens OPD Visits page (/opd/visits)
Receptionist: Clicks "Register Visit" button

System: Opens Visit Registration Form

Receptionist: "Which doctor would you like to see?"
Patient: "I have headache. Which doctor should I see?"
Receptionist: "You should see Dr. Priya Sharma, our General Physician"
Patient: "Okay"

Receptionist fills form:

┌─────────────────────────────────────────────────────────────┐
│              VISIT REGISTRATION FORM                         │
├─────────────────────────────────────────────────────────────┤
│ Patient: Sarah Johnson (HMS-2024-001234)                    │
│ Visit Type: Walk-in                                         │
│ Doctor: Dr. Priya Sharma                                    │
│ Department: General Medicine                                │
│ Visit Date: Today (auto-filled)                             │
│ Hospital: City Hospital                                     │
└─────────────────────────────────────────────────────────────┘

Receptionist: Clicks "Submit"

System: Generates Token Number: #8
System: Creates visit record
System: Status: "Registered"

Receptionist: Prints token slip
Receptionist: "Your token number is 8"
Receptionist: "Please wait in the waiting area"
Receptionist: "Nurse will call you for vitals check"
Patient: Takes token slip, goes to waiting area

✓ Visit Registered
✓ Token Number: #8
✓ Status: Registered


🔷 STEP 3: VITALS RECORDING (9:05 AM - 9:15 AM)
═══════════════════════════════════════════════════════════════════

Nurse: Checks visit list on screen
Nurse: Sees Token #8 - Sarah Johnson - Status: Registered
Nurse: Calls "Token number 8, please come!"

Patient: Hears announcement
Patient: Goes to vitals room

Nurse: "Good morning! Please sit"
Nurse: "I'll check your basic health parameters"
Patient: "Okay"

Nurse: Opens OPD Visits page (/opd/visits)
Nurse: Finds Token #8 in list
Nurse: Clicks "Record Vitals" button

System: Opens Vitals Recording Form
System: Shows patient details:
  - Name: Sarah Johnson
  - UHID: HMS-2024-001234
  - Token: #8

Nurse: Measures vitals:

┌─────────────────────────────────────────────────────────────┐
│                  VITALS RECORDING                            │
├─────────────────────────────────────────────────────────────┤
│ Blood Pressure: 125/82 mmHg                                 │
│   (Nurse uses BP machine)                                   │
│                                                             │
│ Pulse Rate: 78 bpm                                          │
│   (Nurse checks pulse on wrist)                             │
│                                                             │
│ Temperature: 98.4°F                                         │
│   (Nurse uses digital thermometer)                          │
│                                                             │
│ Respiratory Rate: 16 breaths/min                            │
│   (Nurse observes breathing)                                │
│                                                             │
│ SpO2: 98%                                                   │
│   (Nurse uses pulse oximeter on finger)                     │
│                                                             │
│ Weight: 62 kg                                               │
│   (Patient stands on weighing scale)                        │
│                                                             │
│ Height: 165 cm                                              │
│   (Nurse measures height)                                   │
│                                                             │
│ BMI: 22.8 (Auto-calculated)                                 │
│   Status: Normal ✓                                          │
└─────────────────────────────────────────────────────────────┘

Nurse: Reviews all vitals
Nurse: Clicks "Save Vitals"

System: Saves vitals
System: Changes status: "Registered" → "Checked-in"
System: Adds patient to doctor's queue
System: Shows success message

Nurse: "All done! Your vitals are normal"
Nurse: "Please go back to waiting area"
Nurse: "Doctor will call you soon"
Patient: "Thank you"
Patient: Returns to waiting area

✓ Vitals Recorded
✓ Status: Checked-in
✓ Added to Queue


🔷 STEP 4: QUEUE MANAGEMENT (9:20 AM)
═══════════════════════════════════════════════════════════════════

Nurse: Opens Queue Management page (/opd/queue)
Nurse: Sees current queue:

┌─────────────────────────────────────────────────────────────┐
│                    OPD QUEUE - DR. PRIYA SHARMA             │
├──────┬────────┬─────────────────┬──────────┬───────────────┤
│Queue │ Token  │ Patient         │ Status   │ Wait Time     │
├──────┼────────┼─────────────────┼──────────┼───────────────┤
│  1   │  #5    │ Raj Kumar       │Completed │ -             │
│  2   │  #6    │ Meena Patel     │In-consult│ 15 min        │
│  3   │  #7    │ Amit Singh      │Checked-in│ 20 min        │
│  4   │  #8    │ Sarah Johnson   │Checked-in│ 5 min ← NEW   │
└──────┴────────┴─────────────────┴──────────┴───────────────┘

Statistics showing:
- Total in Queue: 4
- Waiting: 2 (Token #7, #8)
- In Consultation: 1 (Token #6)
- Completed: 1 (Token #5)

Doctor: Finishes with Token #6
Doctor: "I'm ready for next patient"

Nurse: Clicks "Call Patient" for Token #7 (Amit Singh)
System: Changes Token #7 status to "In-consultation"
Nurse: Announces "Token 7, please come to Room 2"

[After 15 minutes, Token #7 consultation completes]

Doctor: "Next patient please"
Nurse: Clicks "Call Patient" for Token #8 (Sarah Johnson)

System: Changes status: "Checked-in" → "In-consultation"
Display Board: Shows "Token 8 - Room 2"

Nurse: Announces "Token 8, Sarah Johnson, please come to Room 2!"
Patient: Hears announcement
Patient: Stands up and walks to Room 2

✓ Patient Called
✓ Status: In-consultation


🔷 STEP 5: DOCTOR CONSULTATION (9:40 AM - 9:55 AM)
═══════════════════════════════════════════════════════════════════

Patient: Knocks on door
Doctor: "Come in, please sit"
Patient: Enters and sits

Doctor: Opens Queue page (/opd/queue)
Doctor: Sees Token #8 with status "In-consultation"
Doctor: Clicks "Start Consultation"

System: Opens Consultation Form
System: Shows patient information:
  - Name: Sarah Johnson
  - UHID: HMS-2024-001234
  - Age: 28 years
  - Gender: Female
  - Token: #8
  - Vitals: All recorded (can view)

Doctor: "Good morning Sarah! What brings you here today?"
Patient: "I have severe headache for 2 days"
Patient: "It's mostly on the right side"
Patient: "Also feeling nauseous"

Doctor: "When did it start?"
Patient: "Day before yesterday evening"

Doctor: "Any fever?"
Patient: "No fever"

Doctor: "Any vision problems?"
Patient: "No"

Doctor: "Are you taking any medicines?"
Patient: "No, nothing"

Doctor: Examines patient:
  - Checks eyes with light
  - Checks blood pressure (from vitals: 125/82 - normal)
  - Checks neck stiffness
  - Checks reflexes

Doctor: "It seems like migraine headache"
Doctor: "Nothing serious, but we'll do some tests to be sure"

Doctor: Fills consultation form:

┌─────────────────────────────────────────────────────────────┐
│           CONSULTATION FORM - SECTION 1                      │
├─────────────────────────────────────────────────────────────┤
│ Chief Complaints:                                           │
│ "Severe headache on right side for 2 days, nausea"         │
│                                                             │
│ Clinical Notes:                                             │
│ "Patient presents with unilateral headache, right-sided,   │
│  throbbing in nature. Associated with nausea. No fever,    │
│  no vision changes. BP: 125/82 mmHg (normal). Neurological │
│  examination normal. Likely migraine."                      │
│                                                             │
│ Diagnosis Code:                                             │
│ "G43.1" (Migraine with aura)                                │
│                                                             │
│ Treatment Plan:                                             │
│ "Pain management with analgesics, rest in dark room,       │
│  avoid triggers (stress, bright lights). Follow up if      │
│  symptoms persist or worsen."                               │
│                                                             │
│ Follow-up Date:                                             │
│ 7 days later (if needed)                                    │
└─────────────────────────────────────────────────────────────┘

Doctor: "I'm prescribing some medicines for you"
Doctor: Clicks "Add Medicine" button

┌─────────────────────────────────────────────────────────────┐
│           CONSULTATION FORM - SECTION 2: PRESCRIPTIONS       │
├─────────────────────────────────────────────────────────────┤
│ Medicine 1:                                                 │
│   Medicine: Paracetamol 650mg                               │
│   Dosage: 650mg                                             │
│   Frequency: 3 times a day                                  │
│   Duration: 3 days                                          │
│   Quantity: 9 tablets                                       │
│   Route: Oral                                               │
│   Instructions: "After meals with water"                    │
│                                                             │
│ [Doctor clicks "Add Medicine" again]                        │
│                                                             │
│ Medicine 2:                                                 │
│   Medicine: Domperidone 10mg (for nausea)                  │
│   Dosage: 10mg                                              │
│   Frequency: 3 times a day                                  │
│   Duration: 3 days                                          │
│   Quantity: 9 tablets                                       │
│   Route: Oral                                               │
│   Instructions: "30 minutes before meals"                   │
│                                                             │
│ [Doctor clicks "Add Medicine" again]                        │
│                                                             │
│ Medicine 3:                                                 │
│   Medicine: Sumatriptan 50mg (migraine specific)           │
│   Dosage: 50mg                                              │
│   Frequency: When needed (max 2 per day)                    │
│   Duration: 5 days                                          │
│   Quantity: 5 tablets                                       │
│   Route: Oral                                               │
│   Instructions: "Take at onset of headache"                 │
└─────────────────────────────────────────────────────────────┘

Doctor: "Let's also do some blood tests"
Doctor: Opens "Select Lab Tests" dropdown

┌─────────────────────────────────────────────────────────────┐
│           CONSULTATION FORM - SECTION 3: LAB ORDERS          │
├─────────────────────────────────────────────────────────────┤
│ Selected Tests:                                             │
│   ☑ CBC (Complete Blood Count) - ₹300                      │
│   ☑ ESR (Erythrocyte Sedimentation Rate) - ₹150            │
│   ☑ Blood Sugar (Fasting) - ₹100                           │
│                                                             │
│ Total Lab Charges: ₹550                                     │
└─────────────────────────────────────────────────────────────┘

Doctor: "No need for X-ray or scan right now"
Doctor: Leaves Radiology section empty

Doctor: Reviews entire form
Doctor: Clicks "Save Consultation"

System: Processing...
  ✓ Consultation saved
  ✓ 3 prescriptions created
  ✓ Lab order created with 3 tests
  ✓ Lab department notified
  ✓ Pharmacy notified
  ✓ Patient status: "In-consultation" → "Completed"
  ✓ Success message displayed

Doctor: "Sarah, you have migraine"
Doctor: "Take these medicines for 3 days"
Doctor: "Rest in a dark, quiet room"
Doctor: "Avoid bright lights and loud sounds"
Doctor: "Also, go to the lab for blood tests"
Doctor: "If headache doesn't improve in 3 days, come back"

Patient: "Okay doctor, thank you"
Doctor: "Take care!"

✓ Consultation Complete
✓ Status: Completed
✓ Time: 15 minutes


🔷 STEP 6: PHARMACY (10:00 AM - 10:10 AM)
═══════════════════════════════════════════════════════════════════

Patient: Goes to pharmacy counter
Patient: "I need medicines"

Pharmacist: "May I have your token number?"
Patient: "Token 8"

Pharmacist: Opens Prescriptions page (/opd/prescriptions)
Pharmacist: Searches "Sarah Johnson" or "Token 8"
Pharmacist: Finds today's prescription
Pharmacist: Clicks "View" button

System: Shows prescription details:

┌─────────────────────────────────────────────────────────────┐
│                    PRESCRIPTION DETAILS                      │
├─────────────────────────────────────────────────────────────┤
│ Patient: Sarah Johnson (HMS-2024-001234)                    │
│ Doctor: Dr. Priya Sharma                                    │
│ Date: Today                                                 │
│                                                             │
│ Medicines:                                                  │
│ 1. Paracetamol 650mg - 9 tablets                           │
│    Take 3 times daily after meals                          │
│                                                             │
│ 2. Domperidone 10mg - 9 tablets                            │
│    Take 3 times daily, 30 min before meals                 │
│                                                             │
│ 3. Sumatriptan 50mg - 5 tablets                            │
│    Take when needed at onset of headache                   │
│    (Maximum 2 tablets per day)                             │
└─────────────────────────────────────────────────────────────┘

Pharmacist: Prepares medicines
Pharmacist: Counts tablets
Pharmacist: Puts in medicine bags
Pharmacist: Labels each bag

Pharmacist: "Here are your medicines"
Pharmacist: Shows each medicine
Pharmacist: "This is Paracetamol - take 1 tablet 3 times after meals"
Pharmacist: "This is Domperidone - take 1 tablet 3 times, 30 minutes before meals"
Pharmacist: "This is Sumatriptan - take only when headache starts, maximum 2 per day"

Patient: "Okay, thank you"

Pharmacist: Prints medicine bill:
  - Paracetamol 650mg x 9 = ₹45
  - Domperidone 10mg x 9 = ₹90
  - Sumatriptan 50mg x 5 = ₹250
  - Total: ₹385

Patient: Receives medicines and bill

✓ Medicines Dispensed
✓ Medicine Bill: ₹385


🔷 STEP 7: LABORATORY (10:15 AM - 10:25 AM)
═══════════════════════════════════════════════════════════════════

Patient: Goes to laboratory
Patient: "I need to give blood sample"

Lab Technician: "Token number?"
Patient: "Token 8"

Lab Tech: Opens Lab Orders system
Lab Tech: Searches "Sarah Johnson" or "Token 8"
Lab Tech: Sees order:

┌─────────────────────────────────────────────────────────────┐
│                    LAB ORDER DETAILS                         │
├─────────────────────────────────────────────────────────────┤
│ Patient: Sarah Johnson (HMS-2024-001234)                    │
│ Ordered by: Dr. Priya Sharma                                │
│ Date: Today                                                 │
│                                                             │
│ Tests Ordered:                                              │
│ 1. CBC (Complete Blood Count)                               │
│ 2. ESR (Erythrocyte Sedimentation Rate)                     │
│ 3. Blood Sugar (Fasting)                                    │
│                                                             │
│ Status: Pending                                             │
└─────────────────────────────────────────────────────────────┘

Lab Tech: "Please sit, I'll collect blood sample"
Patient: Sits on chair
Lab Tech: Ties band on arm
Lab Tech: Cleans area with alcohol swab
Lab Tech: Inserts needle
Lab Tech: Collects blood in 3 tubes
Lab Tech: Removes needle, applies cotton

Lab Tech: Labels tubes:
  - Tube 1: CBC
  - Tube 2: ESR
  - Tube 3: Blood Sugar

Lab Tech: "All done!"
Lab Tech: "Results will be ready in 4 hours"
Lab Tech: "You can collect report after 2 PM"
Lab Tech: "Or we can send on WhatsApp"

Patient: "Please send on WhatsApp"
Lab Tech: "Sure, we'll send to +91 9876543210"

Lab Tech: Updates system:
  - Sample collected: ✓
  - Collection time: 10:20 AM
  - Expected result: 2:00 PM

Patient: Receives lab bill:
  - CBC: ₹300
  - ESR: ₹150
  - Blood Sugar: ₹100
  - Total: ₹550

✓ Blood Sample Collected
✓ Lab Bill: ₹550


🔷 STEP 8: BILLING & PAYMENT (10:30 AM - 10:40 AM)
═══════════════════════════════════════════════════════════════════

Patient: Goes to billing counter
Patient: "I need to pay"

Billing Staff: "Token number?"
Patient: "Token 8"

Billing Staff: Opens billing system
Billing Staff: Searches "Sarah Johnson" or "Token 8"
Billing Staff: System shows all charges:

┌─────────────────────────────────────────────────────────────┐
│                    FINAL BILL                                │
├─────────────────────────────────────────────────────────────┤
│ Patient: Sarah Johnson                                      │
│ UHID: HMS-2024-001234                                       │
│ Token: #8                                                   │
│ Date: Today                                                 │
│ Doctor: Dr. Priya Sharma                                    │
│                                                             │
│ CHARGES:                                                    │
│ ─────────────────────────────────────────────────────────  │
│ 1. Registration Fee (New Patient)      ₹100                │
│ 2. Consultation Fee                    ₹500                │
│ 3. Medicines                           ₹385                │
│ 4. Lab Tests                           ₹550                │
│ ─────────────────────────────────────────────────────────  │
│                                                             │
│ SUBTOTAL:                              ₹1,535              │
│ GST (5%):                              ₹77                 │
│ ─────────────────────────────────────────────────────────  │
│ TOTAL AMOUNT:                          ₹1,612              │
└─────────────────────────────────────────────────────────────┘

Billing Staff: "Total amount is ₹1,612"
Patient: "Can I pay by card?"
Billing Staff: "Yes, we accept card, UPI, cash"

Patient: Pays ₹1,612 by card
Billing Staff: Processes payment
Billing Staff: Prints receipt

Receipt includes:
  - All charges breakdown
  - Payment method: Card
  - Receipt number: RCP-2024-001234
  - Date and time
  - Hospital stamp

Billing Staff: "Here's your receipt"
Billing Staff: "Keep it safe for insurance claims"
Patient: "Thank you"

✓ Payment Complete
✓ Receipt Generated


🔷 STEP 9: PATIENT DISCHARGE (10:45 AM)
═══════════════════════════════════════════════════════════════════

Patient has received:
  ✓ Medicines (with instructions)
  ✓ Lab sample collected
  ✓ Prescription copy
  ✓ Payment receipt
  ✓ Follow-up date noted

Patient: Leaves hospital
Patient: Goes home

Doctor's Instructions to follow:
  1. Take medicines as prescribed
  2. Rest in dark, quiet room
  3. Avoid bright lights
  4. Drink plenty of water
  5. Collect lab reports after 2 PM
  6. Come back if headache worsens
  7. Follow-up after 7 days if needed

✓ Patient Discharged Successfully


═══════════════════════════════════════════════════════════════════
                    LATER SAME DAY: LAB RESULTS
═══════════════════════════════════════════════════════════════════

🕐 2:15 PM - LAB RESULTS READY
═══════════════════════════════════════════════════════════════════

Lab Technician: Completes all tests
Lab Technician: Enters results in system
Lab Technician: Doctor reviews and approves
Lab Technician: Generates report

System: Sends WhatsApp message to patient
Message: "Your lab reports are ready. Download link: [link]"

Patient: Receives message
Patient: Downloads report
Patient: All results normal ✓

✓ Lab Results Delivered


═══════════════════════════════════════════════════════════════════
                    DAY 4: FOLLOW-UP VISIT (IF NEEDED)
═══════════════════════════════════════════════════════════════════

If patient still has headache after 3 days:

Patient: Calls hospital
Patient: "I want to see Dr. Priya again"
Receptionist: "Do you have your UHID?"
Patient: "Yes, HMS-2024-001234"
Receptionist: "Great! Let me book appointment"

Receptionist: Opens /appointments/book
Receptionist: Selects existing patient (Sarah Johnson)
Receptionist: Selects doctor (Dr. Priya Sharma)
Receptionist: Selects date and time
Receptionist: Visit Type: "Follow-up"
Receptionist: Books appointment

Patient: Comes on appointment day
[Same process: Vitals → Queue → Consultation]

Doctor: Sees previous consultation history
Doctor: "How are you feeling now?"
Patient: "Much better, headache is gone"
Doctor: "Good! Continue avoiding triggers"
Doctor: "No need for more medicines"

✓ Follow-up Complete


═══════════════════════════════════════════════════════════════════
                    SUMMARY OF COMPLETE WORKFLOW
═══════════════════════════════════════════════════════════════════

TOTAL TIME: ~2 hours (8:45 AM - 10:45 AM)

STEPS COMPLETED:
1. ✓ Patient Registration (New patient, UHID generated)
2. ✓ Visit Registration (Token generated)
3. ✓ Vitals Recording (All parameters measured)
4. ✓ Queue Management (Patient called)
5. ✓ Doctor Consultation (Diagnosis, prescription, tests ordered)
6. ✓ Pharmacy (Medicines dispensed)
7. ✓ Laboratory (Blood sample collected)
8. ✓ Billing (Payment done)
9. ✓ Discharge (Patient goes home)
10. ✓ Lab Results (Sent via WhatsApp)

PEOPLE INVOLVED:
- Receptionist (Registration, Visit)
- Nurse (Vitals, Queue)
- Doctor (Consultation)
- Pharmacist (Medicine dispensing)
- Lab Technician (Sample collection)
- Billing Staff (Payment)

DOCUMENTS GENERATED:
- Patient Registration Form
- UHID Card
- Token Slip
- Vitals Record
- Consultation Notes
- Prescription (3 medicines)
- Lab Order (3 tests)
- Medicine Bill
- Lab Bill
- Final Receipt
- Lab Reports

TOTAL COST: ₹1,612
- Registration: ₹100
- Consultation: ₹500
- Medicines: ₹385
- Lab Tests: ₹550
- GST: ₹77

═══════════════════════════════════════════════════════════════════
                    END OF COMPLETE WORKFLOW
═══════════════════════════════════════════════════════════════════
```

**This is the complete end-to-end workflow for a brand new patient!**
**Every step, every role, every detail included!**
