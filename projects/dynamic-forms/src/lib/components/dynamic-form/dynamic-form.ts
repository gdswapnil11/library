import { Component, Input, Output, EventEmitter, OnInit, OnDestroy } from '@angular/core';
import { FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { FieldConfig } from '../../models/field-config.interface';
import { DynamicFormBuilderService } from '../../services/form-builder.service';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatRadioModule } from '@angular/material/radio';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';

@Component({
  selector: 'lib-dynamic-form',
  imports: [ReactiveFormsModule, FormsModule, CommonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatRadioModule,
    MatCheckboxModule,
    MatButtonModule,
    MatDatepickerModule,
    MatNativeDateModule
  ],
  templateUrl: './dynamic-form.html',
  styleUrl: './dynamic-form.css',
})
export class DynamicForm {
  @Input() fields: FieldConfig[] = [];
  @Input() submitButtonText = 'Submit';
  @Input() resetButtonText = 'Reset';
  @Input() showResetButton = true;

  @Output() formSubmit = new EventEmitter<any>();
  @Output() formChange = new EventEmitter<any>();
  @Output() formReset = new EventEmitter<void>();

  form!: FormGroup;
  private destroy$ = new Subject<void>();

  constructor(private formBuilder: DynamicFormBuilderService) {}

  ngOnInit(): void {
    this.form = this.formBuilder.buildForm(this.fields);

    this.form.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe((value) => this.formChange.emit(value));

    this.setupConditionalFields();
    this.preProcessFieldVadidators();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onSubmit(): void {
    if (this.form.valid) {
      this.formSubmit.emit(this.form.value);
    } else {
      this.markFormGroupTouched(this.form);
    }
  }

  onReset(): void {
    this.form.reset();
    this.formReset.emit();
  }

  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach((key) => {
      formGroup.get(key)?.markAsTouched();
    });
  }

  private setupConditionalFields(): void {
    this.fields.forEach((field) => {
      if (field.showIf) {
        const watchField = this.form.get(field.showIf.field);
        const targetControl = this.form.get(field.name);

        if (watchField && targetControl) {
          watchField.valueChanges.pipe(takeUntil(this.destroy$)).subscribe((value) => {
            const shouldShow = this.evaluateCondition(
              value,
              field.showIf!.operator,
              field.showIf!.value
            );

            if (shouldShow) {
              targetControl.enable();
            } else {
              targetControl.disable();
              targetControl.reset();
            }
          });
        }
      }
    });
  }

  private evaluateCondition(fieldValue: any, operator: string, compareValue: any): boolean {
    switch (operator) {
      case '==':
        return fieldValue === compareValue;
      case '!=':
        return fieldValue !== compareValue;
      case 'includes':
        return Array.isArray(fieldValue) && fieldValue.includes(compareValue);
      default:
        return false;
    }
  }

  isFieldVisible(field: FieldConfig): boolean {
    if (!field.showIf) return true;
    const watchControl = this.form.get(field.showIf.field);
    if (!watchControl) return true;
    return this.evaluateCondition(watchControl.value, field.showIf.operator, field.showIf.value);
  }

  preProcessFieldVadidators() {
    this.fields = this.fields.map((field) => ({
      ...field,
      isRequired: field.validators?.some((v) => v.name === 'required') ?? false,
    }));
  }

  getControl(fieldName: string) {
    return this.form.get(fieldName);
  }

  groupedFields() {
    const groups: { name: string; fields: FieldConfig[] }[] = [];
    const map = new Map<string, FieldConfig[]>();
    (this.fields || []).forEach((f) => {
      const key = (f as any).category || 'General';
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(f);
    });
    map.forEach((fields, name) => groups.push({ name, fields }));
    return groups;
  }

  // track collapsed state for categories
  collapsedGroups: Record<string, boolean> = {};

  toggleGroup(name: string) {
    this.collapsedGroups[name] = !this.collapsedGroups[name];
  }
}
