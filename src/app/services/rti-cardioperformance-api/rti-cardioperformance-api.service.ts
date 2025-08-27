import { Monitoring } from './../../models/monitoring';
import { UpdateMonitoringRequest } from './requests/update-monitoring-request';
import { UpdateMetricsRequest } from './requests/update-metrics-request';
import { PostNewUserRequest } from './requests/post-new-user-request';
import { PostMonitoringRequest } from './requests/post-monitoring-request';
import { PostMetricsRequest } from './requests/post-metrics-request';
import { GetMetricsByClientIdRequest } from './requests/get-metrics-byclientid-request';
import { GetAllMonitoringsByIdPaginatedRequest } from './requests/get-monitoring-byid-paginated-request';
import { GetAllMonitoringsByIdPaginatedResponse } from './responses/get-all-monitorings-byid-paginated-response';
import { GetAllClientsPaginatedRequest } from './requests/get-client-paginated-request';
import { GetAllClientsPaginatedResponse } from './responses/get-client-paginated-response';
import { PostClientRequest } from './requests/post-client-request';
import { PostLoginRequest } from './requests/post-login-request';
import { PostLoginResponse } from './responses/post-login-response';
import { RtiCardioperformanceApiResponseBase } from './../responses/rti-cardioperformance-api-response-base';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from './../../../environments/environment';
import { Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs'
import { Cliente } from './../../models/cliente';
import { Metrics } from './../../models/metrics';
import { update } from 'lodash-es';

@Injectable({
  providedIn: 'root'
})
export class RtiCardioperformanceApiService {

  private baseUrl = environment.rtiCardioperformanceApi;

  constructor(private http: HttpClient) { }

  private getAuthHeaders(): HttpHeaders {
    const currentUser = localStorage.getItem('currentUser');
    let token: string | null = null;
    let headers = new HttpHeaders();

    if (currentUser) {
      try {
        token = JSON.parse(localStorage.getItem('currentUser')!);
      } catch (e) {
        console.error('Error parsing token from localStorage', e);
      }
    }

    if (token) {
      headers = headers.set('Authorization', 'Bearer ' + token);
    } else {
      return new HttpHeaders();
    }
    return headers;
  }

  async postLogin(request: PostLoginRequest): Promise<PostLoginResponse> {
    try {
      const response = await firstValueFrom(
        this.http.post<RtiCardioperformanceApiResponseBase<PostLoginResponse>>(`${this.baseUrl}/Login`, request)
      );
      if (response.success) {
        return response.data;
      } else {
        throw new Error(response.message);
      }
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  }

  async postClient(request: PostClientRequest): Promise<string> {
    try {
      const headers = this.getAuthHeaders();
      const response = await firstValueFrom(
        this.http.post<RtiCardioperformanceApiResponseBase<string>>(`${this.baseUrl}/Client`, request, { headers })
      );
      if (response.success) {
        return response.data;
      } else {
        throw new Error(response.message);
      }
    } catch (error) {
      console.error('Falha ao criar cliente:', error);
      throw error;
    }
  }

  async getAllClientsPaginated(request: GetAllClientsPaginatedRequest): Promise<GetAllClientsPaginatedResponse> {
    try {
      const headers = this.getAuthHeaders();
      let url = `${this.baseUrl}/client/paginated?pageIndex=${request.pageIndex}&pageSize=${request.pageSize}`;

      if (request.searchTerm) {
        url += `&searchTerm=${encodeURIComponent(request.searchTerm)}`;
      }

      if (request.active !== null && request.active !== undefined) {
        url += `&active=${request.active}`;
      }

      const response = await firstValueFrom(
        this.http.get<RtiCardioperformanceApiResponseBase<GetAllClientsPaginatedResponse>>(url, { headers })
      );

      if (response.success) {
        return response.data;
      } else {
        throw new Error(response.message);
      }
    } catch (error) {
      console.error('Falha ao buscar os clientes:', error);
      throw error;
    }
  }


  async getClientById(request: string,): Promise<Cliente> {
    try {
      const headers = this.getAuthHeaders();
      const url = `${this.baseUrl}/Client/${request}`;
      const response = await firstValueFrom(
        this.http.get<RtiCardioperformanceApiResponseBase<Cliente>>(url, { headers })
      );
      if (response.success) {
        return response.data
      } else {
        throw new Error(response.message);
      }
    } catch (error) {
      console.error('Falha ao buscar o cliente:', error);
      throw error;
    }
  }

  async updateClient(id: string, updates: Partial<Cliente>): Promise<Cliente> {
    try {
      const headers = this.getAuthHeaders();
      const url = `${this.baseUrl}/Client/${id}`;
      const response = await firstValueFrom(
        this.http.put<RtiCardioperformanceApiResponseBase<Cliente>>(url, updates, { headers })
      );
      if (response.success) {
        return response.data;
      } else {
        throw new Error(response.message);
      }
    } catch (error) {
      console.error('Falha ao atualizar o cliente:', error);
      throw error;
    }
  }

  async getAllMonitoringsByIdPaginated(request: GetAllMonitoringsByIdPaginatedRequest): Promise<GetAllMonitoringsByIdPaginatedResponse> {
    try {
      const headers = this.getAuthHeaders();
      const url = `${this.baseUrl}/monitoring/paged?clientId=${request.clientId}&pageIndex=${request.pageIndex}&pageSize=${request.pageSize}`;
      const response = await firstValueFrom(
        this.http.get<RtiCardioperformanceApiResponseBase<GetAllMonitoringsByIdPaginatedResponse>>(url, { headers })
      );
      if (response.success) {
        return response.data
      } else {
        throw new Error(response.message);
      }
    } catch (error) {
      console.error('Falha ao buscar os monitoramentos do cliente:', error);
      throw error;
    }
  }
  async getMetricsByClientId(request: string,): Promise<Metrics> {
    try {
      const headers = this.getAuthHeaders();
      const url = `${this.baseUrl}/metrics/client/${request}`;
      const response = await firstValueFrom(
        this.http.get<RtiCardioperformanceApiResponseBase<Metrics>>(url, { headers })
      );
      if (response.success) {
        return response.data
      } else {
        throw new Error(response.message);
      }
    } catch (error) {
      console.error('Falha ao buscar o Metrics:', error);
      throw error;
    }
  }




  async postMonitoring(request: PostMonitoringRequest): Promise<string> {
    try {
      const headers = this.getAuthHeaders();
      const response = await firstValueFrom(
        this.http.post<RtiCardioperformanceApiResponseBase<string>>(`${this.baseUrl}/monitoring?clientId=${request.clientId}`, request, { headers })
      );
      if (response.success) {
        return response.data;
      } else {
        throw new Error(response.message);
      }
    } catch (error) {
      console.error('Falha ao criar monitoramento:', error);
      throw error;
    }
  }

  async postMetrics(request: PostMetricsRequest): Promise<string> {
    try {
      const headers = this.getAuthHeaders();
      const response = await firstValueFrom(
        this.http.post<RtiCardioperformanceApiResponseBase<string>>(`${this.baseUrl}/metrics?clientId=${request.clientId}`, request, { headers })
      );
      if (response.success) {
        return response.data;
      } else {
        throw new Error(response.message);
      }
    } catch (error) {
      console.error('Falha ao criar Metrics:', error);
      throw error;
    }
  }

  async postUser(request: PostNewUserRequest): Promise<string> {
    try {
      const headers = this.getAuthHeaders();
      const response = await firstValueFrom(
        this.http.post<RtiCardioperformanceApiResponseBase<string>>(`${this.baseUrl}/User`, request, { headers })
      );
      if (response.data) {
        return response.data;
      } else {
        throw new Error(response.message);
      }
    } catch (error) {
      console.error('falha ao criar Usuario: ', error);
      throw error;
    }
  }

  async updateMonitoring(id: string, request: UpdateMonitoringRequest): Promise<RtiCardioperformanceApiResponseBase<Monitoring>> {
    const headers = this.getAuthHeaders();
    return await firstValueFrom(this.http.put<RtiCardioperformanceApiResponseBase<Monitoring>>(`${this.baseUrl}/Monitoring?id=${id}`, request, { headers }));
  }

  async updateMetrics(id: string, request: UpdateMetricsRequest): Promise<RtiCardioperformanceApiResponseBase<Metrics>> {
    const headers = this.getAuthHeaders();
    return await firstValueFrom(this.http.put<RtiCardioperformanceApiResponseBase<Metrics>>(`${this.baseUrl}/metrics?id=${id}`, request, { headers }));
  }

}


