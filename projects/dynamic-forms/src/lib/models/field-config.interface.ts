export type FieldType = 
  | 'text' 
  | 'email' 
  | 'password' 
  | 'number'
  | 'textarea'
  | 'select'
  | 'radio'
  | 'checkbox'
  | 'date';

export interface FieldConfig {
  name: string;
  type: FieldType;
  label: string;
  placeholder?: string;
  value?: any;
  disabled?: boolean;
  category?: string;
  validators?: ValidatorConfig[];
  options?: FieldOption[];
  cssClass?: string;
  showIf?: ConditionalConfig;
  isRequired?: boolean;
  errorMessage?: string;
}

export interface FieldOption {
  label: string;
  value: any;
}

export interface ValidatorConfig {
  name: string;
  value?: any;
  message?: string;
}

export interface ConditionalConfig {
  field: string;
  operator: '==' | '!=' | 'includes';
  value: any;
}
