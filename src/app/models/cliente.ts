export interface Cliente{
    id: string;
    name: string;
    cpf: string;
    cellfone: string;
    email: string;
    biologicalSex: number;
    maritalStatus: number;
    birthday: string; // DateOnly in C# should be string in ISO format
    profession: string;
    recommendation: number;
    healthInsurance?: string;
    birthplace: string;
    educationLevel: number;
    caregiverName?: string;
    caregiverContact?: string;
    emergencyContactName?: string;
    emergencyContactFone?: string;
    address: string;
    city: string;
    neighborhood: string;
    cep: string;
    uf: string;
    classification: number;
    status: number;
    active: boolean;
    createdAt: string; 
    updatedAt?: string; 
}