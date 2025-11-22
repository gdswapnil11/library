# Angular Dynamic Forms Library

JSON-driven dynamic forms for Angular with Reactive Forms.

[![npm version](https://img.shields.io/npm/v/@your-org/angular-dynamic-forms.svg)](https://www.npmjs.com/package/@your-org/angular-dynamic-forms)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## Features

✅ 19+ field types | ✅ JSON config | ✅ Reactive Forms | ✅ Built-in validation | ✅ Conditional fields | ✅ TypeScript

## Install

```bash
npm install @your-org/angular-dynamic-forms
```

## Usage

### 1. Import Module

```typescript
import { DynamicFormsModule } from '@your-org/angular-dynamic-forms';

@NgModule({
  imports: [DynamicFormsModule]
})
export class AppModule { }
```

### 2. Define Form

```typescript
import { FieldConfig } from '@your-org/angular-dynamic-forms';

export class MyComponent {
  formConfig: FieldConfig[] = [
    {
      name: 'username',
      type: 'text',
      label: 'Username',
      validators: [{ name: 'required' }]
    },
    {
      name: 'email',
      type: 'email',
      label: 'Email',
      validators: [
        { name: 'required' },
        { name: 'email', message: 'Invalid email' }
      ]
    },
    {
      name: 'password',
      type: 'password',
      label: 'Password',
      validators: [
        { name: 'required' },
        { name: 'minLength', value: 8 }
      ]
    },
    {
      name: 'country',
      type: 'select',
      label: 'Country',
      options: [
        { label: 'USA', value: 'US' },
        { label: 'UK', value: 'UK' }
      ]
    },
    {
      name: 'agree',
      type: 'checkbox',
      label: 'I agree to terms',
      validators: [{ name: 'required' }]
    }
  ];

  onSubmit(data: any) {
    console.log('Form submitted:', data);
  }
}
```

### 3. Use Component

```html
<lib-dynamic-form
  [fields]="formConfig"
  [submitButtonText]="'Submit'"
  (formSubmit)="onSubmit($event)"
></lib-dynamic-form>
```

## Field Types

`text` | `email` | `password` | `number` | `tel` | `url` | `textarea` | `select` | `radio` | `checkbox` | `date` | `time` | `file`

## Validators

`required` | `email` | `minLength` | `maxLength` | `min` | `max` | `pattern`

## Conditional Fields

```typescript
{
  name: 'company',
  type: 'text',
  label: 'Company Name',
  showIf: {
    field: 'accountType',
    operator: '==',
    value: 'business'
  }
}
```

## Custom Validation Messages

```typescript
{
  name: 'email',
  type: 'email',
  label: 'Email',
  validators: [
    { name: 'required', message: 'Email is required' },
    { name: 'email', message: 'Enter valid email' }
  ]
}
```

## Complete Example

```typescript
import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FieldConfig } from '@your-org/angular-dynamic-forms';

@Component({
  selector: 'app-register',
  template: `
    <div class="container">
      <h1>Register</h1>
      <lib-dynamic-form
        [fields]="form"
        [submitButtonText]="'Register'"
        (formSubmit)="register($event)"
      ></lib-dynamic-form>
    </div>
  `
})
export class RegisterComponent {
  form: FieldConfig[] = [
    {
      name: 'name',
      type: 'text',
      label: 'Full Name',
      validators: [{ name: 'required' }]
    },
    {
      name: 'email',
      type: 'email',
      label: 'Email',
      validators: [{ name: 'required' }, { name: 'email' }]
    },
    {
      name: 'password',
      type: 'password',
      label: 'Password',
      validators: [
        { name: 'required' },
        { name: 'minLength', value: 8 }
      ]
    },
    {
      name: 'gender',
      type: 'radio',
      label: 'Gender',
      options: [
        { label: 'Male', value: 'male' },
        { label: 'Female', value: 'female' }
      ]
    },
    {
      name: 'subscribe',
      type: 'checkbox',
      label: 'Subscribe to newsletter'
    }
  ];

  constructor(private http: HttpClient) {}

  register(data: any) {
    this.http.post('/api/register', data).subscribe(
      res => console.log('Success!', res),
      err => console.error('Error', err)
    );
  }
}
```

## API

### Inputs

| Input | Type | Default |
|-------|------|---------|
| `fields` | `FieldConfig[]` | `[]` |
| `submitButtonText` | `string` | `'Submit'` |
| `resetButtonText` | `string` | `'Reset'` |
| `showResetButton` | `boolean` | `true` |

### Outputs

| Output | Emits |
|--------|-------|
| `formSubmit` | Form value (if valid) |
| `formChange` | Form value (on change) |
| `formReset` | void |

## Browser Support

Chrome | Firefox | Safari | Edge (latest versions)

## Angular Compatibility

Angular 17+ (17, 18, 19, 20)

## License

MIT

## Links

- [GitHub](https://github.com/your-username/angular-dynamic-forms)
- [NPM](https://www.npmjs.com/package/@your-org/angular-dynamic-forms)
- [Issues](https://github.com/your-username/angular-dynamic-forms/issues)

## Support

⭐ If helpful, please star the repo!

Issues? [Open an issue](https://github.com/your-username/angular-dynamic-forms/issues)
