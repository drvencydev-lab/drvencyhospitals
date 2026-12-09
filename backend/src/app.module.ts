import { Module } from "@nestjs/common";
import { ScheduleModule } from "@nestjs/schedule";
import { SupabaseService } from "./common/supabase.service";
import { RolesGuard } from "./common/roles.guard";
import { PatientsController } from "./modules/patients/patients.controller";
import { ClinicalController } from "./modules/clinical/clinical.controller";
import { OperationsController } from "./modules/operations/operations.controller";
import {
  ReminderJobsService,
  StoreGatewayController,
  WebhooksController,
} from "./modules/jobs/jobs-webhooks.controller";

@Module({
  imports: [ScheduleModule.forRoot()],
  controllers: [
    PatientsController,
    ClinicalController,
    OperationsController,
    WebhooksController,
    StoreGatewayController,
  ],
  providers: [SupabaseService, RolesGuard, ReminderJobsService],
})
export class AppModule {}
