import { User, UserRoles } from "@/store/types";

const NAME_REGEX = /^[A-Za-z ]{2,}$/;
const EMAIL_REGEX = /^[\w-.]+@([\w-]+\.)+[\w-]{2,}$/;

export type ValidationErrors = Partial<Record<keyof User, string>>;

export const validateUser = (input: User): ValidationErrors => {
  const errors: ValidationErrors = {};
  const trimmedFullName = input.fullName.trim();
  const trimmedEmail = input.email.trim();

  if (!trimmedFullName) {
    errors.fullName = "Full name is required.";
  } else if (!NAME_REGEX.test(trimmedFullName)) {
    errors.fullName = "Use only letters/spaces, min 2 characters.";
  }

  if (!trimmedEmail) {
    errors.email = "Email is required.";
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = "Enter a valid email address.";
  }

  if (!input.role || !Object.values(UserRoles).includes(input.role)) {
    errors.role = "Select a role.";
  }

  if (input.department && input.department.length > 50) {
    errors.department = "Max 50 characters.";
  }

  return errors;
};
