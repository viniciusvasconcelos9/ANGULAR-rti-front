export class GetAllMonitoringsByIdPaginatedRequest{
    clientId: string = '';
    pageIndex: number = 1;
    pageSize: number = 10;

    constructor(clientId: string, pageIndex: number, pageSize: number) {
        this.clientId = clientId;
        this.pageIndex = pageIndex;
        this.pageSize = pageSize
    }
}