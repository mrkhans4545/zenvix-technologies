export type Enquiry = {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
};
export const validPhone = (value: string) =>
  /^[+()\d\s.-]{7,20}$/.test(value) &&
  value.replace(/\D/g, "").length >= 7 &&
  value.replace(/\D/g, "").length <= 15;
export function validateEnquiry(form: Enquiry, options: string[]) {
  const errors: Partial<Enquiry> = {};
  if (form.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
    errors.email = "Enter a valid email address.";
  if (form.phone.trim() && !validPhone(form.phone.trim()))
    errors.phone = "Enter a valid phone number.";
  if (!options.includes(form.service))
    errors.service = "Please choose a service.";
  if (form.message.trim().length < 15)
    errors.message = "Please share at least 15 characters about your project.";
  return errors;
}
export const configured = (...values: (string | undefined)[]) =>
  values.every(
    (value) => Boolean(value?.trim()) && !/^your_/i.test(value!.trim()),
  );
