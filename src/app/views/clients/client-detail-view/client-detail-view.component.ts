import { CommonModule } from '@angular/common';
import { RtiCardioperformanceApiService } from './../../../services/rti-cardioperformance-api/rti-cardioperformance-api.service';
import { Component, OnInit, ViewChild } from '@angular/core';
import { ButtonModule, CardBodyComponent, CardComponent, CardHeaderComponent, ColComponent, ModalModule, PageItemDirective, PageLinkDirective, PaginationComponent, RowComponent, TableModule, Tabs2Module, ToasterComponent, ToasterPlacement } from '@coreui/angular';
import { Cliente } from '../../../models/cliente';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { BiologicalSexEnumDescriptions, ClassificationEnumDescriptions, EducationLevelEnumDescriptions, MaritalStatusEnumDescriptions, RecommendationEnumDescriptions, StatusClientEnumDescriptions, ClassificationEnum } from '../../../enums/enums';
import { AppToastComponent } from '../../notifications/toasters/toast-simple/toast.component';
import { Monitoring } from '../../../models/monitoring';
import { GetAllMonitoringsByIdPaginatedRequest } from '../../../services/rti-cardioperformance-api/requests/get-monitoring-byid-paginated-request';
import { format } from 'date-fns';
import { RouterLink } from '@angular/router';
import { PostMetricsRequest } from '../../../services/rti-cardioperformance-api/requests/post-metrics-request';
import { PostMonitoringRequest } from '../../../services/rti-cardioperformance-api/requests/post-monitoring-request';
import { UpdateMonitoringRequest } from '../../../services/rti-cardioperformance-api/requests/update-monitoring-request';
import { UpdateMetricsRequest } from '../../../services/rti-cardioperformance-api/requests/update-metrics-request';
import { Metrics } from '../../../models/metrics';



@Component({
  selector: 'app-client-detail-view',
  standalone: true,
  imports: [PaginationComponent, CardHeaderComponent,
    PageItemDirective,
    PageLinkDirective,
    ReactiveFormsModule,
    RouterLink, TableModule, CardBodyComponent, ColComponent, CardComponent, RowComponent, Tabs2Module, CommonModule, ButtonModule, FormsModule, ModalModule, ToasterComponent],
  templateUrl: './client-detail-view.component.html',
  styleUrl: './client-detail-view.component.scss'
})
export class ClientDetailViewComponent implements OnInit {

  @ViewChild(ToasterComponent) toaster!: ToasterComponent;
  placement = ToasterPlacement.TopEnd;

  client: Cliente | null = null;
  metrics: Metrics | null = null;
  originalClient: Cliente | null = null;
  monitoring: Monitoring | null = null;
  monitorings?: any[] = [];
  errorMessage: string = '';
  loading = false;
  loadingUpdateClient = false;
  public updateMonitoringVisible = false;
  public updateMetricsVisible = false;
  public createMonitoringVisible = false;
  public createMetricsVisible = false;
  loadingUpdateMonitoring = false;
  loadingCreateMonitoring = false;
  loadingCreateMetrics = false;
  loadingUpdateMetrics = false;

  selectedMonitoring: any;
  selectedMetrics: any;

  editMonitoringForm: FormGroup;
  editMetricsForm: FormGroup;

  constructor(private rtiCardioperformanceApi: RtiCardioperformanceApiService, private fb: FormBuilder) {
    this.editMonitoringForm = this.fb.group({
      createdAt: ['', Validators.nullValidator],
      preExerciseBloodPressure: ['', Validators.nullValidator],
      postExerciseBloodPressure: ['', Validators.nullValidator],
      preExerciseSpo2: ['', Validators.nullValidator],
      preExerciseHeartRate: ['', Validators.nullValidator],
      duringExerciseHeartRate: ['', Validators.nullValidator],
      postExerciseHeartRate: ['', Validators.nullValidator],
      bloodGlucose: ['', Validators.nullValidator],
      trainingHeartRateAndPercentage: ['', Validators.nullValidator],
      perceivedExertion: ['', Validators.nullValidator],
      observations: ['', Validators.nullValidator],
    });

    this.editMetricsForm = this.fb.group({
      trainingHeartRate: ['', Validators.nullValidator],
      trainingHeartPercentage: ['', Validators.nullValidator],
      perceivedExertion: ['', Validators.nullValidator]
    });
  }

  //MONITORING
  monitoringFormData = {
    clientId: '',
    createdAt: '',
    preExerciseBloodPressure: '',
    postExerciseBloodPressure: '',
    preExerciseSpo2: '',
    preExerciseHeartRate: '',
    duringExerciseHeartRate: '',
    postExerciseHeartRate: '',
    bloodGlucose: '',
    trainingHeartRateAndPercentage: '',
    perceivedExertion: '',
    observations: '',
  };

  

  updateMonitoringRequest: UpdateMonitoringRequest = {
    createdAt: '',
    preExerciseBloodPressure: '',
    postExerciseBloodPressure: '',
    preExerciseSpo2: '',
    preExerciseHeartRate: '',
    duringExerciseHeartRate: '',
    postExerciseHeartRate: '',
    bloodGlucose: '',
    trainingHeartRateAndPercentage: '',
    perceivedExertion: '',
    observations: '',
  }

  async fetchAllMonitoringCliente(page: number) {
    try {
      this.loading = true;
      const currentUser = localStorage.getItem('selectedClientId') || '{}';

      if (currentUser) {
        const response = await this.rtiCardioperformanceApi.getAllMonitoringsByIdPaginated(
          new GetAllMonitoringsByIdPaginatedRequest(currentUser, this.page, this.itemsPerPage)
        );

        this.monitorings = response.items
          .map(monitoring => ({ ...monitoring }))
          .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()); // Ordenação aqui ✅

        this.totalItems = response.totalCount;
        this.page = page;
        this.loading = false;
      } else {
        this.loading = false;
        this.errorMessage = 'Dados de cliente nao encontrado.';
        console.error('ID do cliente não encontrado no armazenamento local');
      }
    } catch (error) {
      this.loading = false;
      this.errorMessage = 'Serviço indisponível temporariamente.';
      console.error('Erro ao buscar o cliente:', error);
    }
  }

  async postMonitoring() {
    this.loadingCreateMonitoring = true;
    try {
      const currentUser = localStorage.getItem('selectedClientId') || '{}';
      if (currentUser) {
        this.monitoringFormData.clientId = currentUser;
        const result = await this.rtiCardioperformanceApi.postMonitoring(new PostMonitoringRequest(this.monitoringFormData));
        if (result) {
          this.clearMonitoringForm();
          await this.fetchAllMonitoringCliente(this.page);
          this.toggleCreateMonitoring();
          this.addToast('Monitoramento criado com sucesso.', 4000, 'success', true);
          console.log('Monitoramento criado com sucesso:', result);
          this.loadingCreateMonitoring = false;
        }
        else {
          this.addToast('Não foi possível criar o Monitoramento.', 4000, 'danger', true);
          this.loadingCreateMonitoring = false;
        }
      }
    } catch (error) {
      this.loadingCreateMonitoring = false;
      this.addToast('Falha ao adicionar monitoramento.', 4000, 'danger', true);
      console.error(error);
    }
  }

  toggleUpdateMonitoring() {
    this.updateMonitoringVisible = !this.updateMonitoringVisible;
  }

  toggleCreateMonitoring() {
    this.createMonitoringVisible = !this.createMonitoringVisible;

    if (!this.monitoringFormData.createdAt) {
      const now = new Date();
      // Ajusta para UTC-3
      now.setHours(now.getHours() - 3);
      const today = now.toISOString().split('T')[0];
      this.monitoringFormData.createdAt = today;
    }
  }

  onRowMonitoringClick(monitoring: any) {
    this.selectedMonitoring = monitoring;

    const formattedDate = monitoring.createdAt
      ? new Date(monitoring.createdAt).toISOString().split('T')[0]
      : '';

    this.editMonitoringForm.patchValue({
      createdAt: formattedDate,
      preExerciseBloodPressure: monitoring.preExerciseBloodPressure,
      postExerciseBloodPressure: monitoring.postExerciseBloodPressure,
      preExerciseSpo2: monitoring.preExerciseSpo2,
      preExerciseHeartRate: monitoring.preExerciseHeartRate,
      duringExerciseHeartRate: monitoring.duringExerciseHeartRate,
      postExerciseHeartRate: monitoring.postExerciseHeartRate,
      bloodGlucose: monitoring.bloodGlucose,
      trainingHeartRateAndPercentage: monitoring.trainingHeartRateAndPercentage,
      perceivedExertion: monitoring.perceivedExertion,
      observations: monitoring.observations,
    });

    this.handleUpdateMonitoringChange(true);
  }


  handleUpdateMonitoringChange(event: any) {
    this.updateMonitoringVisible = event;
  }

  clearMonitoringForm() {

    const today = new Date().toISOString().split('T')[0]; // formato yyyy-MM-dd

    this.monitoringFormData = {
      clientId: '',
      createdAt: today,
      preExerciseBloodPressure: '',
      postExerciseBloodPressure: '',
      preExerciseSpo2: '',
      preExerciseHeartRate: '',
      duringExerciseHeartRate: '',
      postExerciseHeartRate: '',
      bloodGlucose: '',
      trainingHeartRateAndPercentage: '',
      perceivedExertion: '',
      observations: '',
    };
  }

  async updateMonitoring() {
    this.loadingUpdateMonitoring = true;
    if (this.editMonitoringForm.valid) {

      const updatedMonitoring = {
        ...this.selectedMonitoring, // Mantém as propriedades existentes
        ...this.editMonitoringForm.value // Substitui pelos valores editados
      };

      const createdAtValue = updatedMonitoring.createdAt;

      let createdAtIso = createdAtValue;
      if (createdAtValue && createdAtValue.length === 10) {
        // Se tiver só a data no formato yyyy-MM-dd, converte para ISO
        createdAtIso = new Date(createdAtValue).toISOString();
      }

      const updateMonitoringRequest: UpdateMonitoringRequest = {
        createdAt: createdAtIso,
        preExerciseBloodPressure: updatedMonitoring.preExerciseBloodPressure,
        postExerciseBloodPressure: updatedMonitoring.postExerciseBloodPressure,
        preExerciseSpo2: updatedMonitoring.preExerciseSpo2,
        preExerciseHeartRate: updatedMonitoring.preExerciseHeartRate,
        duringExerciseHeartRate: updatedMonitoring.duringExerciseHeartRate,
        postExerciseHeartRate: updatedMonitoring.postExerciseHeartRate,
        bloodGlucose: updatedMonitoring.bloodGlucose,
        trainingHeartRateAndPercentage: updatedMonitoring.trainingHeartRateAndPercentage,
        perceivedExertion: updatedMonitoring.perceivedExertion,
        observations: updatedMonitoring.observations
      };

      try {
        const result = await this.rtiCardioperformanceApi.updateMonitoring(this.selectedMonitoring.id, updateMonitoringRequest);
        if (result.success) {
          this.loadingUpdateMonitoring = false;
          this.toggleUpdateMonitoring();
          this.addToast(result.message, 3000, 'success', true);
          await this.fetchAllMonitoringCliente(this.page);
        }
        else {
          this.loadingUpdateMonitoring = false;
          this.addToast(result.message, 3000, 'warning', true);
        }
      }
      catch (error) {
        this.loadingUpdateMonitoring = false;
        this.addToast('Serviço temporariamente indivsponível', 3000, 'warning', true);
      }
    }
    else {
      this.editMonitoringForm.markAllAsTouched();
    }
  }

  //METRICS
  metricsFormData = {
    clientId: '',
    trainingHeartRate: '',
    trainingHeartPercentage: '',
    perceivedExertion: ''
  };

  updateMetricsRequest: UpdateMetricsRequest = {
    trainingHeartRate: '',
    trainingHeartPercentage: '',
    perceivedExertion: ''
  }

  page: number = 1;
  totalItems: number = 0;
  itemsPerPage: number = 10;

  biologicalSexEnum = BiologicalSexEnumDescriptions;
  maritalStatusEnum = MaritalStatusEnumDescriptions;
  recommendationEnum = RecommendationEnumDescriptions;
  educationLevelEnum = EducationLevelEnumDescriptions;
  statusEnum = StatusClientEnumDescriptions;
  classificationEnum = ClassificationEnumDescriptions;



  ngOnInit(): void {
    this.fetchCliente()
    this.fetchMetrics()
  }

  async fetchCliente(): Promise<void> {
    try {
      this.loading = true;
      const currentUser = localStorage.getItem('selectedClientId') || '{}';
      if (currentUser) {
        this.client = await this.rtiCardioperformanceApi.getClientById(currentUser);
        this.loading = false;
      } else {
        this.loading = false;
        this.errorMessage = 'Dados de cliente nao encontrado.'
        console.error('ID do cliente não encontrado no armazenamento local');
      }
    } catch (error) {
      this.loading = false;
      this.errorMessage = 'Servico indisponivel temporariamente.'
      console.error('Erro ao buscar o cliente:', error);
    }
  }

  async fetchMetrics(): Promise<void> {
    try {
      this.loading = true;
      const currentUser = localStorage.getItem('selectedClientId') || '{}';

      if (currentUser) {
        try {
          this.metrics = await this.rtiCardioperformanceApi.getMetricsByClientId(currentUser);
        } catch (error) {
          console.log(error)
        }
        this.loading = false;
      } else {
        this.loading = false;
        this.errorMessage = 'Dados de cliente nao encontrado.'
        console.error('ID do cliente não encontrado no armazenamento local');
      }
    } catch (error) {
      this.loading = false;
      this.errorMessage = 'Servico indisponivel temporariamente.'
      console.error('Erro ao buscar o cliente:', error);
    }
  }

  calcularIdade(data?: string | Date): number | string {
    if (!data) return 'Não informado';

    const nascimento = new Date(data);
    const hoje = new Date();
    let idade = hoje.getFullYear() - nascimento.getFullYear();
    const mes = hoje.getMonth() - nascimento.getMonth();
    if (mes < 0 || (mes === 0 && hoje.getDate() < nascimento.getDate())) {
      idade--;
    }
    return idade;
  }

  getClassificationDescription(value: number): string {
    if (value === undefined) return 'Não informado';

    const found = this.classificationEnum.find(item => item.value === value);
    return found ? found.description : 'Desconhecido';
  }

  getStatusDescription(value: number): string {
    if (value === undefined) return 'Não informado';

    const found = this.statusEnum.find(item => item.value === value);
    return found ? found.description : 'Desconhecido';
  }

  onPageChange(page: number) {
    this.page = page;
    this.fetchAllMonitoringCliente(page);
  }

  get totalPages(): number[] {
    const pageCount = Math.ceil(this.totalItems / this.itemsPerPage);
    return Array.from({ length: pageCount }, (_, i) => i + 1);
  }

  convertToNumber(value: any): number {
    const numberValue = Number(value);
    return numberValue;
  }

  addToast(title: string, delay: number, color: string, autohide: boolean) {
    const options = {
      title: title,
      delay: delay,
      placement: this.placement,
      color: color,
      autohide: autohide
    };
    const componentRef = this.toaster.addToast(AppToastComponent, { ...options });
  }

  onTabChange(itemKey: string | number | undefined): void {
    if (itemKey === 1) { // Verifica se o itemKey é igual a 1, o que significa que o painel de monitoramento foi ativado
      this.fetchAllMonitoringCliente(this.page);
    }
  }

  async updateClient(): Promise<void> {
    this.loadingUpdateClient = true;
    if (!this.client) {
      this.errorMessage = 'Cliente não carregado';
      return;
    }

    const currentUser = localStorage.getItem('selectedClientId') || '{}';

    this.client.biologicalSex = this.convertToNumber(this.client.biologicalSex)
    this.client.maritalStatus = this.convertToNumber(this.client.maritalStatus)
    this.client.recommendation = this.convertToNumber(this.client.recommendation)
    this.client.educationLevel = this.convertToNumber(this.client.educationLevel)
    this.client.status = this.convertToNumber(this.client.status)
    this.client.classification = this.convertToNumber(this.client.classification)

    try {
      await this.rtiCardioperformanceApi.updateClient(currentUser, this.client);
      this.addToast('Alterações feitas com sucesso.', 4000, 'info', true);
      // Atualize originalClient para refletir as mudanças salvas
      this.originalClient = { ...this.client };
      this.loadingUpdateClient = false;
    } catch (error) {
      this.loadingUpdateClient = false;
      this.addToast('Falha ao alterar.', 4000, 'danger', true);
      console.error('Erro ao atualizar o cliente:', error);
    }
  }

  formatDate(date: string): string {
    return format(new Date(date), 'dd/MM/yyyy');
  }

  async postMetrics() {
    this.loadingCreateMetrics = true;
    try {
      const currentUser = localStorage.getItem('selectedClientId') || '{}';
      if (currentUser) {
        this.metricsFormData.clientId = currentUser;
        const result = await this.rtiCardioperformanceApi.postMetrics(new PostMetricsRequest(this.metricsFormData));
        if (result) {
          this.clearMetricsForm();
          await this.fetchMetrics();
          this.toggleCreateMetrics();
          this.addToast('Metrics criado com sucesso.', 4000, 'success', true);
          console.log('Metrics criado com sucesso:', result);
          this.loadingCreateMonitoring = false;
        }
        else {
          this.addToast('Não foi possível criar o Metrics.', 4000, 'danger', true);
          this.loadingCreateMonitoring = false;
        }
      }
    } catch (error) {
      this.loadingCreateMonitoring = false;
      this.addToast('Falha ao adicionar Metrics.', 4000, 'danger', true);
      console.error(error);
    }
  }



  toggleUpdateMetrics() {
    this.updateMetricsVisible = !this.updateMetricsVisible
  }

  handleUpdateMetricsChange(event: any) {
    this.updateMetricsVisible = event;
  }

  toggleCreateMetrics() {
    this.createMetricsVisible = !this.createMetricsVisible;
  }

  onRowMetricsClick(metrics: any) {
    this.selectedMetrics = metrics;
    this.editMetricsForm.patchValue({
      trainingHeartRate: metrics.trainingHeartRate,
      trainingHeartPercentage: metrics.trainingHeartPercentage,
      perceivedExertion: metrics.perceivedExertion,
    });
    this.handleUpdateMetricsChange(true);
  }

  clearMetricsForm() {
    this.metricsFormData = {
      clientId: '',
      trainingHeartRate: '',
      trainingHeartPercentage: '',
      perceivedExertion: ''
    };
  }


  async updateMetrics() {
    if (!this.selectedMetrics) {
      this.addToast('Erro: Nenhuma métrica selecionada!', 3000, 'error', true);
      return;
    }
    this.loadingUpdateMetrics = true;
    if (this.editMetricsForm.valid) {
      const updatedMetrics = {
        ...this.selectedMetrics, // Mantém as propriedades existentes
        ...this.editMetricsForm.value // Substitui pelos valores editados
      };
      const updateMetricsRequest: UpdateMetricsRequest = {
        trainingHeartRate: updatedMetrics.trainingHeartRate,
        trainingHeartPercentage: updatedMetrics.trainingHeartPercentage,
        perceivedExertion: updatedMetrics.perceivedExertion
      };

      try {
        const result = await this.rtiCardioperformanceApi.updateMetrics(this.selectedMetrics.id, updateMetricsRequest);
        if (result.success) {
          this.loadingUpdateMetrics = false;
          this.toggleUpdateMetrics();
          this.addToast(result.message, 3000, 'success', true);
          await this.fetchMetrics();
        }
        else {
          this.loadingUpdateMetrics = false;
          this.addToast(result.message, 3000, 'warning', true);
        }
      }
      catch (error) {
        console.log(error);
        this.loadingUpdateMetrics = false;
        this.addToast('Serviço temporariamente indisponível', 3000, 'warning', true);
      }
    }
    else {
      this.editMetricsForm.markAllAsTouched();
    }
  }

  getClassificationLegend(value: number): string {
      switch (value) {
        case ClassificationEnum.Red:
          return 'Alto risco – alerta e monitorização contínua';
        case ClassificationEnum.Yellow:
          return 'Moderado risco - DCNT em controle';
        case ClassificationEnum.Green:
          return 'Baixo risco – DCNT controlada';
        case ClassificationEnum.Blue:
          return 'Não possui DCNT';
        default:
          return 'Outros';
      }
    }
}

