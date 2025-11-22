import { Injectable } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ValidatorFn } from '@angular/forms';
import { FieldConfig, ValidatorConfig } from '../models/field-config.interface';

@Injectable({
  providedIn: 'root'
})
export class DynamicFormBuilderService {
  constructor(private fb: FormBuilder) {}
  
  buildForm(fields: FieldConfig[]): FormGroup {
    const group: any = {};
    
    fields.forEach(field => {
      const validators = this.buildValidators(field.validators || []);
      
      group[field.name] = [
        { value: field.value || null, disabled: field.disabled || false },
        validators
      ];
    });
    
    return this.fb.group(group);
  }
  
  private buildValidators(validatorConfigs: ValidatorConfig[]): ValidatorFn[] {
    return validatorConfigs.map(config => {
      switch (config.name) {
        case 'required':
          return Validators.required;
        case 'email':
          return Validators.email;
        case 'minLength':
          return Validators.minLength(config.value);
        case 'maxLength':
          return Validators.maxLength(config.value);
        case 'min':
          return Validators.min(config.value);
        case 'max':
          return Validators.max(config.value);
        case 'pattern':
          return Validators.pattern(config.value);
        default:
          return Validators.nullValidator;
      }
    });
  }
  
  getErrorMessage(field: FieldConfig, errors: any): string {
    if (!errors) return '';
    
    const validatorConfig = field.validators?.find(v => errors[v.name]);
    if (validatorConfig?.message) {
      return validatorConfig.message;
    }
    
    if (errors['required']) return `${field.label} is required`;
    if (errors['email']) return `${field.label} must be a valid email`;
    if (errors['minLength']) return `${field.label} must be at least ${errors['minLength'].requiredLength} characters`;
    if (errors['maxLength']) return `${field.label} must not exceed ${errors['maxLength'].requiredLength} characters`;
    if (errors['min']) return `${field.label} must be at least ${errors['min'].min}`;
    if (errors['max']) return `${field.label} must not exceed ${errors['max'].max}`;
    if (errors['pattern']) return `${field.label} format is invalid`;
    
    return 'Invalid value';
  }
}
