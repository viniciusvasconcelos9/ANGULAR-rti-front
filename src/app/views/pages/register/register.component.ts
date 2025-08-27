import { RtiCardioperformanceApiService } from './../../../services/rti-cardioperformance-api/rti-cardioperformance-api.service';
import { Component } from '@angular/core';
import { IconDirective } from '@coreui/icons-angular';
import { ContainerComponent, RowComponent, ColComponent, TextColorDirective, CardComponent, CardBodyComponent, FormDirective, InputGroupComponent, InputGroupTextDirective, FormControlDirective, ButtonDirective } from '@coreui/angular';
import { CommonModule, NgStyle } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth/auth.service';
import { PostNewUserRequest } from 'src/app/services/rti-cardioperformance-api/requests/post-new-user-request';

@Component({
    selector: 'app-register',
    templateUrl: './register.component.html',
    styleUrls: ['./register.component.scss'],
    standalone: true,
    imports: [
      CommonModule,FormsModule,ContainerComponent, RowComponent, ColComponent, TextColorDirective, CardComponent, CardBodyComponent, FormDirective, InputGroupComponent, InputGroupTextDirective, IconDirective, FormControlDirective, ButtonDirective, NgStyle]
})
export class RegisterComponent {

  newUser: PostNewUserRequest = new PostNewUserRequest();
  loading = false;
  errorMessage: string = '';

  constructor(private rtiService: RtiCardioperformanceApiService, private router: Router) { }

  async postUser(){
    console.log('Create User function called');
    this.loading = true;
    try {
      const response = await this.rtiService.postUser(this.newUser);
      if (response) {
        this.loading = false;
        await this.router.navigate(['/login']);
      } else {
        this.loading = false;
       this.errorMessage = 'Create user failed: Invalid user.'
      }
    } catch (error) {
      this.loading = false;
      console.error('Login Failed:', error);
      this.errorMessage = 'Login failed: Service is not on.'
      
    } finally {
      this.loading = false;
    }
  }

}
