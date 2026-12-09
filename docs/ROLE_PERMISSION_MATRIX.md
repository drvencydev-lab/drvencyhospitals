# Role & Permission Matrix (11 Hospital Roles)

| Role | Public CMS | Appointments | Patients & EMR | Prescriptions | Lab & Diagnostics | Surgery | Wards & MAR | Pharmacy | Billing | Users & RBAC |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `super_admin` | Full | Full | Full | Full | Full | Full | Full | Full | Full | Full |
| `hospital_administrator` | Full | Full | Full | Read/Audit | Full | Full | Full | Full | Full | Full |
| `hospital_manager` | Full | Full | Read | Read | Read | Read | Read | Full | Full | Assign Staff |
| `veterinary_doctor` | Read | Assigned | Create/Amend | Create/Sign | Request/Review | Book/Assist | Rounds/MAR | Issue Rx | View | — |
| `surgeon` | Read | Assigned | Create/Amend | Create/Sign | Request/Review | Full OT/Notes | Rounds/MAR | Issue Rx | View | — |
| `receptionist` | Read | Full | Register | — | View Status | Schedule | Check-In | — | Collect | — |
| `veterinary_nurse` | Read | View | Vitals/Notes | View | Sample Collect | Pre-Op Checklist | Full MAR/Notes | Request | — | — |
| `lab_technician` | Read | View | View | — | Enter Results | — | — | — | — | — |
| `pharmacist` | Read | — | View Allergies | View Rx | — | — | — | Full Stock/GRN | View | — |
| `accountant` | Read | View | — | — | — | — | View | View Cost | Full Ledger | — |
| `pet_parent` | Read | Own Pets | Own Approved | Own Approved | Own Approved | Own Summary | Own Updates | — | Own Invoices | — |
