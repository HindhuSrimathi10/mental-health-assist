import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {
  name: string = '';
  email: string = '';
  password: string = '';

  constructor(private router: Router) {}

  onRegister() {
    if (this.name && this.email && this.password) {
      // ✅ Call your AuthService here
      console.log('User registered:', this.name, this.email);

      // Redirect to login after successful registration
      this.router.navigate(['/auth/login']);
    }
  }
}
