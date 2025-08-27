import { RtiCardioperformanceApiService } from './../rti-cardioperformance-api/rti-cardioperformance-api.service';
import { Injectable } from '@angular/core';
import { PostLoginRequest } from '../rti-cardioperformance-api/requests/post-login-request';
import { PostLoginResponse } from '../rti-cardioperformance-api/responses/post-login-response';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private loggedIn = false;

  constructor(
    private rtiCardioperformanceApi: RtiCardioperformanceApiService
  ) {
    const currentUser = localStorage.getItem('currentUser');
    this.loggedIn = !!currentUser;
  }

  async login(login: string, password: string): Promise<PostLoginResponse | null> {
    const request: PostLoginRequest = { login, password };
    try {
      const response: PostLoginResponse = await this.rtiCardioperformanceApi.postLogin(request);
      if (response) {
        localStorage.setItem('currentUser', JSON.stringify(response));
        this.loggedIn = true;
        return response;
      }
      return null;
    } catch (error) {
      console.error('Login failed:', error);
      return null;
    }
  }

  logout(): void {
    localStorage.removeItem('currentUser');
    this.loggedIn = false;
  }

  isLoggedIn(): boolean {
    return this.loggedIn;
  }


}
