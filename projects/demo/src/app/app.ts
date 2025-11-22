import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FieldConfig, DynamicForm } from 'dynamic-forms';

@Component({
  selector: 'app-root',
  imports: [DynamicForm],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('demo');
formConfig: FieldConfig[] =  [
    {
      "name": "user",
      "type": "text",
      "label": "User",
      "placeholder": "Enter your user",
      "validators": [
        { "name": "required", "message": "Username is required" },
        { "name": "minLength", "value": 3 }
      ]
    },
    {
      "name": "email",
      "type": "email",
      "label": "Email",
      "placeholder": "Enter your email",
      "validators": [
        { "name": "required" },
        { "name": "email" }
      ]
    },
    {
      "name": "password",
      "type": "password",
      "label": "Password",
      "validators": [
        { "name": "required" },
        { "name": "minLength", "value": 8 }
      ]
    },
    {
      "name": "country",
      "type": "select",
      "label": "Country",
      "validators": [{ "name": "required" }],
      "options": [
        { "label": "United States", "value": "US" },
        { "label": "United Kingdom", "value": "UK" },
        { "label": "India", "value": "IN" },
        { "label": "Canada", "value": "CA" }
      ]
    },
    {
      "name": "Date of Birth",
      "type": "date",
      "label": "DOB",
      "validators": [{ "name": "required" }]
    },
    {
      "name": "gender",
      "type": "radio",
      "label": "Gender",
      "validators": [{ "name": "required" }],
      "options": [
        { "label": "Male", "value": "male" },
        { "label": "Female", "value": "female" },
        { "label": "Other", "value": "other" }
      ]
    },
    {
      "name": "agreeToTerms",
      "type": "checkbox",
      "label": "I agree to the Terms and Conditions",
      "validators": [{ "name": "required" }]
    }
  ]
    
  onSubmit(formValue: any): void {
    console.log('Form Submitted:', formValue);
    alert('Form submitted! Check console.');
  }
  
  onChange(formValue: any): void {
    console.log('Form Changed:', formValue);
  }
  
  onReset(): void {
    console.log('Form Reset');
  }
}
