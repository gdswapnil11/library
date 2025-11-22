import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DynamicForm } from './dynamic-form';
import { FormGroup, FormControl, Validators } from '@angular/forms';

describe('DynamicForm', () => {
  let component: DynamicForm;
  let fixture: ComponentFixture<DynamicForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DynamicForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DynamicForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });
  describe('DynamicForm', () => {
    let component: DynamicForm;
    let fixture: ComponentFixture<DynamicForm>;

    beforeEach(async () => {
      await TestBed.configureTestingModule({
        imports: [DynamicForm]
      })
      .compileComponents();

      fixture = TestBed.createComponent(DynamicForm);
      component = fixture.componentInstance;
      fixture.detectChanges();
    });

    it('should create', () => {
      expect(component).toBeTruthy();
    });

    it('should emit formSubmit when form is valid', () => {
      component.form = new FormGroup({
        test: new FormControl('value'),
      });

      const spy = spyOn(component.formSubmit, 'emit');
      component.onSubmit();
      expect(spy).toHaveBeenCalledWith({ test: 'value' });
    });

    it('should mark controls as touched when form is invalid on submit', () => {
      component.form = new FormGroup({
        requiredField: new FormControl('', Validators.required),
      });

      const control = component.form.get('requiredField')!;
      expect(control.valid).toBeFalse();

      component.onSubmit();
      expect(control.touched).toBeTrue();
    });

    it('should reset the form and emit formReset on onReset', () => {
      component.form = new FormGroup({
        a: new FormControl('abc'),
      });

      const resetSpy = spyOn(component.formReset, 'emit');
      component.onReset();

      expect(component.form.value).toEqual({ a: null });
      expect(resetSpy).toHaveBeenCalled();
    });

    it('should enable/disable conditional target control based on watch field value', () => {
      component.fields = [
        { name: 'watch' } as any,
        {
          name: 'target',
          showIf: { field: 'watch', operator: '==', value: 'yes' },
        } as any,
      ];

      component.form = new FormGroup({
        watch: new FormControl('no'),
        target: new FormControl({ value: 't', disabled: true }),
      });

      // call private method
      (component as any).setupConditionalFields();

      // initially should be disabled
      const target = component.form.get('target')!;
      expect(target.disabled).toBeTrue();

      // change watch to matching value
      component.form.get('watch')!.setValue('yes');
      expect(target.enabled).toBeTrue();

      // change back to non-matching value -> should disable and reset
      component.form.get('watch')!.setValue('no');
      expect(target.disabled).toBeTrue();
      expect(target.value).toBeNull();
    });

    it('preProcessFieldVadidators should set isRequired flag when required validator present', () => {
      component.fields = [
        { name: 'f1', validators: [{ name: 'required' }] } as any,
        { name: 'f2', validators: [{ name: 'min' }] } as any,
      ];

      (component as any).preProcessFieldVadidators();
      expect(component.fields[0].isRequired).toBeTrue();
      expect(component.fields[1].isRequired).toBeFalse();
    });
  });
});
