import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
export function maxFileSizeValidator(maxBytes: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const file = control.value as File | null;
    return file && file.size > maxBytes
      ? { maxFileSize: { maxBytes, actualBytes: file.size } }
      : null;
  };
}
