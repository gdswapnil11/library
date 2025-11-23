import { Component, signal, OnInit } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { FieldConfig, DynamicForm } from 'dynamic-forms';

@Component({
  selector: 'app-root',
  imports: [DynamicForm, JsonPipe],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  protected readonly title = signal('demo');
  protected currentFormValue = signal<any>({});
  protected initialFormValue = signal<any>({});
  protected formDiff = signal<any>({});
  protected view = signal<'full' | 'diff'>('full');
  
  ngOnInit(): void {
    const initial = this.buildInitialValue();
    this.initialFormValue.set(initial);
    this.currentFormValue.set(initial);
  }
  
  formConfig: FieldConfig[] = [
    {
      name: 'firstName',
      type: 'text',
      label: 'First Name',
      placeholder: 'Given name',
      category: 'Personal',
      validators: [
        { name: 'required', message: 'First name is required' }, 
        { name: 'minLength', value: 2, message: 'Minimum 2 characters' }]
    },
    {
      name: 'lastName',
      type: 'text',
      label: 'Last Name',
      placeholder: 'Family name',
      category: 'Personal',
      validators: [
        { name: 'required', message: 'Last name is required' },
        { name: 'minLength', value: 2, message: 'Minimum 2 characters' }]
    },
    {
      name: 'email',
      type: 'email',
      label: 'Email Address',
      placeholder: 'you@example.com',
      validators: [
        { name: 'required', message: 'Email is required' },
        { name: 'email', message: 'Enter a valid email' }
        ],
      },
    {
      name: 'phone',
      type: 'text',
      label: 'Phone',
      placeholder: '+1 555 555 5555',
      category: 'Contact',
      validators: [{ name: 'pattern', value: '^\\+?[0-9 \\\-()]{7,25}$', message: 'Invalid phone number' }]
    },
    {
      name: 'accountType',
      type: 'select',
      label: 'Account Type',
      category: 'Office Info',
      options: [
        { label: 'Personal', value: 'personal' },
        { label: 'Business', value: 'business' }
      ],
      value: 'personal'
    },
    {
      name: 'companyName',
      type: 'text',
      label: 'Company Name',
      category: 'Office Info',
      placeholder: 'Your company',
      showIf: { field: 'accountType', operator: '==', value: 'business' }
    },
    {
      name: 'address1',
      type: 'text',
      label: 'Address Line 1',
      category: 'Address',
      placeholder: 'Street address'
    },
    {
      name: 'address2',
      type: 'text',
      label: 'Address Line 2',
      category: 'Address',
      placeholder: 'Apt, suite, etc. (optional)'
    },
    {
      name: 'city',
      type: 'text',
      label: 'City',
      category: 'Address'
    },
    {
      name: 'state',
      type: 'text',
      label: 'State / Province',
      category: 'Address'
    },
    {
      name: 'zip',
      type: 'text',
      label: 'ZIP / Postal Code',
      category: 'Address'
    },
    {
      name: 'country',
      type: 'select',
      label: 'Country',
      category: 'Address',
      options: [
        { label: 'United States', value: 'US' },
        { label: 'Canada', value: 'CA' },
        { label: 'United Kingdom', value: 'UK' },
        { label: 'India', value: 'IN' }
      ],
      validators: [{ name: 'required', message: 'Country is required' }]
    },
    {
      name: 'dob',
      type: 'date',
      label: 'Date of Birth',
      category: 'Personal'
    },
    {
      name: 'preferredContact',
      type: 'radio',
      label: 'Preferred Contact',
      category: 'Contact',
      options: [
        { label: 'Email', value: 'email' },
        { label: 'Phone', value: 'phone' }
      ],
      value: 'email'
    },
    {
      name: 'contactTime',
      type: 'text',
      label: 'Best Contact Time',
      category: 'Contact',
      placeholder: 'e.g. Weekdays 9am-5pm',
      showIf: { field: 'preferredContact', operator: '==', value: 'phone' }
    },
    {
      name: 'newsletter',
      type: 'checkbox',
      label: 'Subscribe to newsletter',
      category: 'Preferences',
      value: true
    },
    {
      name: 'notes',
      type: 'textarea',
      label: 'Additional Notes',
      category: 'Notes',
      placeholder: 'Anything we should know?',
      validators: [{ name: 'maxLength', value: 500, message: 'Maximum 500 characters' },
        { name: 'minLength', value: 10, message: 'Minimum 10 characters' }
      ]
    },
    {
      name: 'educationLevel',
      type: 'select',
      label: 'Education Level',
      category: 'Education',
      options: [
        { label: 'High School', value: 'hs' },
        { label: 'Bachelors', value: 'bachelors' },
        { label: 'Masters', value: 'masters' },
        { label: 'PhD', value: 'phd' }
      ]
    },
    {
      name: 'university',
      type: 'text',
      label: 'University',
      category: 'Education',
      showIf: { field: 'educationLevel', operator: '!=', value: '' }
    }
  ];
    
  onSubmit(formValue: any): void {
    console.log('Form Submitted:', formValue);
    alert('Form submitted! Check console.');
    const nested = this.groupFlatToNested(formValue);
    this.currentFormValue.set(nested);
    this.formDiff.set(this.computeDiff(this.initialFormValue(), nested));
  }

  onChange(formValue: any): void {
    const nested = this.groupFlatToNested(formValue);
    this.currentFormValue.set(nested);
    this.formDiff.set(this.computeDiff(this.initialFormValue(), nested));
  }

  private buildInitialValue(): any {
    const grouped: any = {};
    this.formConfig.forEach((f: any) => {
      const cat = f.category || 'General';
      if (!grouped[cat]) grouped[cat] = {};
      const name = f.name;
      if (!name) return;

      if (f.value !== undefined) {
        grouped[cat][name] = f.value;
        return;
      }

      switch (f.type) {
        case 'checkbox':
          grouped[cat][name] = false;
          break;
        case 'radio':
        case 'select':
          grouped[cat][name] = '';
          break;
        case 'number':
          grouped[cat][name] = null;
          break;
        case 'date':
          grouped[cat][name] = null;
          break;
        default:
          grouped[cat][name] = '';
      }
    });
    return grouped;
  }

  private groupFlatToNested(flat: any): any {
    const grouped: any = {};
    this.formConfig.forEach((f: any) => {
      const cat = f.category || 'General';
      if (!grouped[cat]) grouped[cat] = {};
      const name = f.name;
      if (!name) return;
      if (flat && flat[name] !== undefined) grouped[cat][name] = flat[name];
      else if (f.value !== undefined) grouped[cat][name] = f.value;
      else {
        switch (f.type) {
          case 'checkbox':
            grouped[cat][name] = false;
            break;
          case 'radio':
          case 'select':
            grouped[cat][name] = '';
            break;
          case 'number':
            grouped[cat][name] = null;
            break;
          case 'date':
            grouped[cat][name] = null;
            break;
          default:
            grouped[cat][name] = '';
        }
      }
    });
    return grouped;
  }

  private computeDiff(base: any, current: any): any {
    const diff: any = {};
    const cats = new Set([...Object.keys(base || {}), ...Object.keys(current || {})]);
    cats.forEach((cat) => {
      const aCat = base ? base[cat] || {} : {};
      const bCat = current ? current[cat] || {} : {};
      const keys = new Set([...Object.keys(aCat), ...Object.keys(bCat)]);
      keys.forEach((k) => {
        const a = aCat ? aCat[k] : undefined;
        const b = bCat ? bCat[k] : undefined;
        if (JSON.stringify(a) !== JSON.stringify(b)) {
          if (!diff[cat]) diff[cat] = {};
          diff[cat][k] = { from: a, to: b };
        }
      });
    });
    return diff;
  }
  
  onReset(): void {
    console.log('Form Reset');
  }
}
