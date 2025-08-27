import { FormsModule } from '@angular/forms';
import { AuthService } from './../../../services/auth/auth.service';
import { PostLoginRequest } from './../../../services/rti-cardioperformance-api/requests/post-login-request';
import { Component, ViewChild } from '@angular/core';
import { NgStyle, CommonModule } from '@angular/common';
import { IconDirective } from '@coreui/icons-angular';
import { ContainerComponent, RowComponent, ColComponent, CardGroupComponent, TextColorDirective, CardComponent, CardBodyComponent, FormDirective, InputGroupComponent, InputGroupTextDirective, FormControlDirective, ButtonDirective, ToasterComponent, ToasterPlacement, FormModule } from '@coreui/angular';
import { AppToastComponent } from '../../notifications/toasters/toast-simple/toast.component';
import { Router } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';

@Component({
    selector: 'app-login',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.scss'],
    standalone: true,
    imports: [
      CommonModule,
    FormsModule,
    ContainerComponent,
    RowComponent,
    ColComponent,
    CardGroupComponent,
    TextColorDirective,
    CardComponent,
    CardBodyComponent,
    FormDirective,
    InputGroupComponent,
    InputGroupTextDirective,
    IconDirective,
    FormControlDirective,
    ButtonDirective,
    NgStyle
    ]
})
export class LoginComponent {

  login: PostLoginRequest = new PostLoginRequest();
  loading = false;
  errorMessage: string = '';

  constructor(private authService: AuthService, private router: Router) { }

  ngOnInit(): void { }

  async onLogin() {
    console.log('Login function called');
    this.loading = true;
    try {
      const response = await this.authService.login(this.login.login, this.login.password);
      if (response) {
        await this.router.navigate(['/dashboard']);
      } else {
        console.log('Login failed: Invalid response');
       this.errorMessage = 'Login failed: Invalid login or password.'
      }
    } catch (error) {
      console.error('Login Failed:', error);
      this.errorMessage = 'Login failed: Service is not on.'
      
    } finally {
      this.loading = false;
    }
  }
}
