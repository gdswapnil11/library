import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
    beforeEach(async () => {
      await TestBed.configureTestingModule({
        imports: [App],
        providers: [provideZonelessChangeDetection()]
      }).compileComponents();
    });

    it('should create the app', () => {
      const fixture = TestBed.createComponent(App);
      const app = fixture.componentInstance;
      expect(app).toBeTruthy();
    });

    it('should render title', () => {
      const fixture = TestBed.createComponent(App);
      fixture.detectChanges();
      const compiled = fixture.nativeElement as HTMLElement;
      expect(compiled.querySelector('h1')?.textContent).toContain('Hello, demo');
    });

    it('should have default title signal value "demo"', () => {
      const fixture = TestBed.createComponent(App);
      const app = fixture.componentInstance as any;
      // title is a signal; call it to get the value
      expect(typeof app.title).toBe('function');
      expect(app.title()).toBe('demo');
    });

    it('should expose a formConfig with expected fields', () => {
      const fixture = TestBed.createComponent(App);
      const app = fixture.componentInstance as any;
      const cfg = app.formConfig as Array<any>;
      expect(Array.isArray(cfg)).toBeTrue();
      expect(cfg.find((f: any) => f.name === 'username')).toBeTruthy();
      const emailField = cfg.find((f: any) => f.name === 'email');
      expect(emailField).toBeTruthy();
      expect(emailField.type).toBe('email');
      const countryField = cfg.find((f: any) => f.name === 'country');
      expect(countryField).toBeTruthy();
      expect(Array.isArray(countryField.options)).toBeTrue();
      expect(countryField.options.length).toBe(4);
    });

    it('onSubmit should log and alert', () => {
      const fixture = TestBed.createComponent(App);
      const app = fixture.componentInstance as any;
      const logSpy = spyOn(console, 'log');
      const alertSpy = spyOn(window as any, 'alert');
      const payload = { username: 'tester' };
      app.onSubmit(payload);
      expect(logSpy).toHaveBeenCalledWith('Form Submitted:', payload);
      expect(alertSpy).toHaveBeenCalledWith('Form submitted! Check console.');
    });

    it('onChange should log changes', () => {
      const fixture = TestBed.createComponent(App);
      const app = fixture.componentInstance as any;
      const logSpy = spyOn(console, 'log');
      const change = { email: 'a@b.com' };
      app.onChange(change);
      expect(logSpy).toHaveBeenCalledWith('Form Changed:', change);
    });

    it('onReset should log reset', () => {
      const fixture = TestBed.createComponent(App);
      const app = fixture.componentInstance as any;
      const logSpy = spyOn(console, 'log');
      app.onReset();
      expect(logSpy).toHaveBeenCalledWith('Form Reset');
    });
  });
