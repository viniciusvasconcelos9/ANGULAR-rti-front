export class GetAllClientsPaginatedRequest {
    pageIndex: number = 1;
    pageSize: number = 10;
    searchTerm: string = '';
    active: boolean | null = null; // <-- Novo campo

    constructor(pageIndex: number, pageSize: number, searchTerm: string = '', active: boolean | null = null) {
        this.pageIndex = pageIndex;
        this.pageSize = pageSize;
        this.searchTerm = searchTerm;
        this.active = active;
    }
}
