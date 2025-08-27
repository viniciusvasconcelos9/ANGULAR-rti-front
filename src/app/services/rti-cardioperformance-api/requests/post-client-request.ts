export class PostClientRequest{
    name: string;
    cpf: string;
    cellfone: string;
    email: string;
    biologicalSex: number;
    maritalStatus: number;
    birthday: string;
    profession: string;
    recommendation: number;
    healthInsurance: string;
    birthplace: string;
    educationLevel: number;
    caregiverName: string;
    caregiverContact: string;
    emergencyContactName: string;
    emergencyContactFone: string;
    address: string;
    city: string;
    neighborhood: string;
    cep: string;
    uf: string;
    classification: number;
    status: number;
    active: boolean;
  
    constructor(data: any) {
      this.name = data.name || '';
      this.cpf = data.cpf || '';
      this.cellfone = data.cellfone || '';
      this.email = data.email || '';
      this.biologicalSex = data.biologicalSex || 0;
      this.maritalStatus = data.maritalStatus || 0;
      this.birthday = data.birthday || '';
      this.profession = data.profession || '';
      this.recommendation = data.recommendation || 0;
      this.healthInsurance = data.healthInsurance || '';
      this.birthplace = data.birthplace || '';
      this.educationLevel = data.educationLevel || 0;
      this.caregiverName = data.caregiverName || '';
      this.caregiverContact = data.caregiverContact || '';
      this.emergencyContactName = data.emergencyContactName || '';
      this.emergencyContactFone = data.emergencyContactFone || '';
      this.address = data.address || '';
      this.city = data.city || '';
      this.neighborhood = data.neighborhood || '';
      this.cep = data.cep || '';
      this.uf = data.uf || '';
      this.classification = data.classification || 0;
      this.status = data.status || 0;
      this.active = data.active || false;
    }
}