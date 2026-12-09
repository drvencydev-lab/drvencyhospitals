export type UserRole =
  | "super_admin"
  | "admin"
  | "hospital_administrator"
  | "hospital_manager"
  | "doctor"
  | "veterinary_doctor"
  | "surgeon"
  | "receptionist"
  | "veterinary_nurse"
  | "lab_technician"
  | "pharmacist"
  | "accountant"
  | "pet_parent";

export const ALL_HOSPITAL_ROLES: UserRole[] = [
  "super_admin",
  "hospital_administrator",
  "hospital_manager",
  "veterinary_doctor",
  "surgeon",
  "receptionist",
  "veterinary_nurse",
  "lab_technician",
  "pharmacist",
  "accountant",
  "pet_parent",
];

export const STAFF_ROLES: UserRole[] = [
  "super_admin",
  "admin",
  "hospital_administrator",
  "hospital_manager",
  "doctor",
  "veterinary_doctor",
  "surgeon",
  "receptionist",
  "veterinary_nurse",
  "lab_technician",
  "pharmacist",
  "accountant",
];

export const ADMIN_ROLES: UserRole[] = [
  "super_admin",
  "admin",
  "hospital_administrator",
  "hospital_manager",
];

export const CLINICAL_DOCTOR_ROLES: UserRole[] = [
  "super_admin",
  "admin",
  "hospital_administrator",
  "doctor",
  "veterinary_doctor",
  "surgeon",
];

export function isStaffRole(role?: string | null): role is UserRole {
  return Boolean(role && STAFF_ROLES.includes(role as UserRole));
}

export function isAdminRole(role?: string | null): role is UserRole {
  return Boolean(role && ADMIN_ROLES.includes(role as UserRole));
}

export function isClinicalDoctorRole(role?: string | null): role is UserRole {
  return Boolean(role && CLINICAL_DOCTOR_ROLES.includes(role as UserRole));
}

export function getDashboardPathForRole(role?: string | null): string {
  switch (role) {
    case "super_admin":
    case "admin":
    case "hospital_administrator":
    case "hospital_manager":
      return "/admin";
    case "doctor":
    case "veterinary_doctor":
    case "surgeon":
      return "/doctor";
    case "receptionist":
      return "/receptionist";
    case "veterinary_nurse":
    case "lab_technician":
    case "pharmacist":
    case "accountant":
      return "/vhms";
    default:
      return "/portal";
  }
}
