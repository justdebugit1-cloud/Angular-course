import { AbstractControl, ValidationErrors } from '@angular/forms';

export function notInPast(control: AbstractControl<string>): ValidationErrors | null {
  if (!control.value) return null;
  const today = new Date().toLocaleDateString('en-CA'); // local date, YYYY-MM-DD
  return control.value < today ? { pastDate: true } : null;
}
