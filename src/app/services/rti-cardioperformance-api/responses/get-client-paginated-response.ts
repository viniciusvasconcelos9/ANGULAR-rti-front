import { Cliente } from './../../../models/cliente';
export class GetAllClientsPaginatedResponse{
    items: Cliente[] = [];
    totalCount: number = 0;
}