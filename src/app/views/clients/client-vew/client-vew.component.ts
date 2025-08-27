import { RtiCardioperformanceApiService } from './../../../services/rti-cardioperformance-api/rti-cardioperformance-api.service';
import { CommonModule } from '@angular/common';
import { StatusEnumDescriptions,BiologicalSexEnum, ClassificationEnum, EducationLevelEnum, MaritalStatusEnum, RecommendationEnum, StatusEnum } from './../../../enums/enums';
import { Component, OnInit, ViewChild } from '@angular/core';
import { ButtonDirective, ButtonGroupComponent, ButtonModule, ColComponent, FormModule, ModalModule, ToasterComponent, ToasterPlacement, RowComponent, CardComponent, CardBodyComponent, TableModule, PaginationComponent, PageItemDirective, PageLinkDirective, CardHeaderComponent, GridModule, Tabs2Module  } from '@coreui/angular';
import { FormsModule } from '@angular/forms';
import { PostClientRequest } from '../../../services/rti-cardioperformance-api/requests/post-client-request';
import { AppToastComponent } from '../../notifications/toasters/toast-simple/toast.component';
import { Router, RouterLink } from '@angular/router';
import { format } from 'date-fns';
import { GetAllClientsPaginatedRequest } from '../../../services/rti-cardioperformance-api/requests/get-client-paginated-request';
import { IconDirective } from '@coreui/icons-angular';



@Component({
  selector: 'app-client-vew',
  standalone: true,
  imports: [GridModule,
    ButtonDirective, 
    ButtonGroupComponent,
    PaginationComponent,
    PageItemDirective,
    PageLinkDirective,
    RouterLink,TableModule,
    CardHeaderComponent,
    CardBodyComponent,
    CardComponent,
    RowComponent,
    CommonModule, 
    ModalModule, 
    ButtonModule, 
    FormModule, 
    ColComponent, 
    FormsModule, 
    ToasterComponent,
    Tabs2Module, 
    IconDirective],
  templateUrl: './client-vew.component.html',
  styleUrl: './client-vew.component.scss'
})
export class ClientVewComponent implements OnInit{

  placement = ToasterPlacement.TopEnd;

  page: number = 1;
  totalItems: number = 0;
  itemsPerPage: number = 10;
  toggleCreateClienteModal: boolean = false;
  loadingCreateCliente = false;
  searchTerm: string = '';
  activeFilter: boolean | null = null; 

  @ViewChild(ToasterComponent) toaster!: ToasterComponent;

  clients?: any[] = [];
  [x: number]: any;
  formData = {
    name: '',
    cpf: '',
    cellfone: '',
    email: '',
    biologicalSex: 0,
    maritalStatus: 0,
    birthday: '',
    profession: '',
    recommendation: 0,
    healthInsurance: '',
    birthplace: '',
    educationLevel: 0,
    caregiverName: '',
    caregiverContact: '',
    emergencyContactName: '',
    emergencyContactFone: '',
    address: '',
    city: '',
    neighborhood: '',
    cep: '',
    uf: '',
    classification: 0,
    status: 0,
    active: true
  };

  loading = false;
  errorMessage: string = '';
  saving: boolean = false;

  handleChange($event: string | number | undefined) {
    console.log('handleChange', $event);
  }


  constructor(private rtiCardioperformanceApiService: RtiCardioperformanceApiService, private router: Router ) {}
  async ngOnInit(): Promise<void> {
    this.activeFilter = true;
    await this.getAllClientsPaginated(this.page);
    this.loading = false;
  }

  biologicalSexEnum = [
    { value: BiologicalSexEnum.Masc, description: 'Masculino' },
    { value: BiologicalSexEnum.Fem, description: 'Feminino' }
  ];

  maritalStatusEnum = [
    { value: MaritalStatusEnum.Single, description: 'Solteiro' },
    { value: MaritalStatusEnum.Married, description: 'Casado' },
    { value: MaritalStatusEnum.Separated, description: 'Separado' },
    { value: MaritalStatusEnum.Divorced, description: 'Divorciado' },
    { value: MaritalStatusEnum.Widowed, description: 'Viuvo' }
  ];

  recommendationEnum = [
    { value: RecommendationEnum.Doctor, description: 'Médico' },
    { value: RecommendationEnum.Physiotherapist, description: 'Fisioterapeuta' },
    { value: RecommendationEnum.PhysicalEducationTeacher, description: 'Professor de Educação Física' },
    { value: RecommendationEnum.OccupationalTherapist, description: 'Terapeuta Ocupacional' }
  ];

  educationLevelEnum = [
    { value: EducationLevelEnum.None, description: 'Nenhuma' },
    { value: EducationLevelEnum.Preschool, description: 'Pré-escola' },
    { value: EducationLevelEnum.ElementarySchool, description: 'Ensino Fundamental' },
    { value: EducationLevelEnum.MiddleSchool, description: 'Ensino Médio (Fundamental II)' },
    { value: EducationLevelEnum.HighSchool, description: 'Ensino Médio' },
    { value: EducationLevelEnum.TechnicalCourse, description: 'Curso Técnico' },
    { value: EducationLevelEnum.AssociateDegree, description: 'Tecnólogo' },
    { value: EducationLevelEnum.BachelorDegree, description: 'Graduação (Bacharelado)' },
    { value: EducationLevelEnum.PostGraduate, description: 'Pós-graduação' },
    { value: EducationLevelEnum.MasterDegree, description: 'Mestrado' },
    { value: EducationLevelEnum.DoctorateDegree, description: 'Doutorado' },
    { value: EducationLevelEnum.PostDoctorate, description: 'Pós-Doutorado' }
  ];

  statusEnum = [
    { value: StatusEnum.Reception, description: 'Acolhimento', emoji: '🤝' },              
    { value: StatusEnum.WellbeingConsultation, description: 'Consulta do Bem Estar', emoji: '🩺' }, 
    { value: StatusEnum.Training, description: 'Treinamento', emoji: '🏋️‍♂️' },             
    { value: StatusEnum.Treatment, description: 'Tratamento', emoji: '💊' },                 
    { value: StatusEnum.MedicalRelease, description: 'Alta', emoji: '✅' },                  
    { value: StatusEnum.Death, description: 'Óbito', emoji: '🕊️' }                         
  ];

  classificationEnum = [
    {value: ClassificationEnum.Red, description: '🔴 Vermelho'},
    {value: ClassificationEnum.Yellow, description: '🟡 Amarelo'},
    {value: ClassificationEnum.Green, description: '🟢 Verde'},
    {value: ClassificationEnum.Blue, description: '🔵 Azul'}
  ]

  async onSubmit() {

    this.saving = true;
    this.loadingCreateCliente = true;
    
    try {
      this.formData.biologicalSex = this.convertToNumber(this.formData.biologicalSex)
      this.formData.maritalStatus = this.convertToNumber(this.formData.maritalStatus)
      this.formData.recommendation = this.convertToNumber(this.formData.recommendation)
      this.formData.educationLevel = this.convertToNumber(this.formData.educationLevel)
      this.formData.status = this.convertToNumber(this.formData.status)
      this.formData.classification = this.convertToNumber(this.formData.classification)

      const result = await this.rtiCardioperformanceApiService.postClient(new PostClientRequest(this.formData));
      if(result){
        this.saving = false;
        this.loadingCreateCliente = false;
        await this.getAllClientsPaginated(this.page);
        this.resetForm();
        this.toggleCreateClientModal();
        this.addToast('Cliente criado com sucesso.', 4000, 'info', true);
        console.log('Cliente criado com sucesso:', result);
      }
      else{
        this.saving = false;
        this.loadingCreateCliente = false;
        this.addToast('Nao foi possivel criar o Cliente.', 4000, 'danger', true);
      }
      
      // Adicione aqui a lógica para lidar com o sucesso da criação do cliente
    } catch (error) {
      this.saving = false;
      this.loadingCreateCliente = false;
      this.addToast('Houve algum problema no servico para criar o Cliente.', 4000, 'danger', true);
      console.error(error);
    }
  }

  getClassificationDescription(value: number): string {
    const found = this.classificationEnum.find(item => item.value === value);
    return found ? found.description : 'Desconhecido';
  }

  calcularIdade(dataNascimento: string | Date): number {
    const hoje = new Date();
    const nascimento = new Date(dataNascimento);
    let idade = hoje.getFullYear() - nascimento.getFullYear();
    const mesAtual = hoje.getMonth();
    const diaAtual = hoje.getDate();
  
    const mesNascimento = nascimento.getMonth();
    const diaNascimento = nascimento.getDate();
  
    // Verifica se ainda não fez aniversário este ano
    if (mesAtual < mesNascimento || (mesAtual === mesNascimento && diaAtual < diaNascimento)) {
      idade--;
    }
  
    return idade;
  }

  async getAllClientsPaginated(page: number) {
    this.loading = true;


    try {
      const request = new GetAllClientsPaginatedRequest(this.page, this.itemsPerPage, this.searchTerm);
      request.active = this.activeFilter; // Passa o filtro de status
  
      const response = await this.rtiCardioperformanceApiService.getAllClientsPaginated(request);
      if (response) {
        this.clients = response.items.map(client => ({
          ...client,
          statusDescription: this.getStatusDescription(client.status)
        }));
        this.totalItems = response.totalCount;
        this.page = page;
      } else {
        this.errorMessage = 'Não há clientes cadastrados.';
      }
    } catch (error) {
      this.errorMessage = 'Não foi possível buscar os clientes.';
      console.error(error);
    } finally {
      this.loading = false;
    }
  }
  
  setStatusFilter(status: boolean | null) {
    this.activeFilter = status;
    this.getAllClientsPaginated(1); // Reinicia na primeira página
  }
  
  getStatusDescription(value: number): string {
    return StatusEnumDescriptions[value as StatusEnum] || 'Descrição não encontrada';
  }

  convertToNumber(value: any): number{
    const numberValue = Number(value);
    return numberValue;
  }

  resetForm(){
    this.formData = {
      name: '',
      cpf: '',
      cellfone: '',
      email: '',
      biologicalSex: 0,
      maritalStatus: 0,
      birthday: '',
      profession: '',
      recommendation: 0,
      healthInsurance: '',
      birthplace: '',
      educationLevel: 0,
      caregiverName: '',
      caregiverContact: '',
      emergencyContactName: '',
      emergencyContactFone: '',
      address: '',
      city: '',
      neighborhood: '',
      cep: '',
      uf: '',
      classification: 0,
      status: 0,
      active: false
    };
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

  onPageChange(page: number) {
    this.page = page;
    this.getAllClientsPaginated(page);
  }

  formatDate(date: string): string {
    return format(new Date(date), 'dd/MM/yyyy');
  }

  get totalPages(): number[] {
    const pageCount = Math.ceil(this.totalItems / this.itemsPerPage);
    return Array.from({ length: pageCount }, (_, i) => i + 1);
  }

  formatPhoneNumber(phone: string): string {
    return phone.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
  }

  onRowClick(client: any) {
    console.log('Client clicked:', client);
    localStorage.setItem('selectedClientId', client.id);
    this.router.navigate(['/cliente-view']);
  }

  toggleCreateClientModal(){
    this.toggleCreateClienteModal = !this.toggleCreateClienteModal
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
