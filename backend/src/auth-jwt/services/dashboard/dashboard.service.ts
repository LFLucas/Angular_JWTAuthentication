import { Injectable } from '@nestjs/common';

@Injectable()
export class DashboardService {

    async dashboardData() {
        return {
            message: "You entered your dashboard, Have fun !!! Uhuuul !!!"
        }
    }
}