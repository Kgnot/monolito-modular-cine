import { Module } from '@nestjs/common';
import { ApprovalRequestController } from '@modules/hr/controller/approval-request.controller';
import { ApprovalRequestTypeController } from '@modules/hr/controller/approval-request-type.controller';
import { ApprovalStatusController } from '@modules/hr/controller/approval-status.controller';
import { CityController } from '@modules/hr/controller/city.controller';
import { EmployeeController } from '@modules/hr/controller/employee.controller';
import { EmployeeHierarchyController } from '@modules/hr/controller/employee-hierarchy.controller';
import { MobilityHistoryController } from '@modules/hr/controller/mobility-history.controller';
import { RoleAssignmentController } from '@modules/hr/controller/role-assignment.controller';
import { RoleController } from '@modules/hr/controller/role.controller';
import { SalaryHistoryController } from '@modules/hr/controller/salary-history.controller';
import { UserController } from '@modules/hr/controller/user.controller';
import { ApprovalRequestService } from '@modules/hr/service/approval-request.service';
import { ApprovalRequestTypeService } from '@modules/hr/service/approval-request-type.service';
import { ApprovalStatusService } from '@modules/hr/service/approval-status.service';
import { CityService } from '@modules/hr/service/city.service';
import { EmployeeService } from '@modules/hr/service/employee.service';
import { EmployeeHierarchyService } from '@modules/hr/service/employee-hierarchy.service';
import { MobilityHistoryService } from '@modules/hr/service/mobility-history.service';
import { RoleAssignmentService } from '@modules/hr/service/role-assignment.service';
import { RoleService } from '@modules/hr/service/role.service';
import { SalaryHistoryService } from '@modules/hr/service/salary-history.service';
import { UserService } from '@modules/hr/service/user.service';

import { DatabaseModule } from '@database/database.module';
import { GeoDatasourceService } from '@database/geo-datasource.service';
import { City } from '@database/region';
import { ApprovalRequestRepositoryImpl } from '@modules/hr/persistence/repository/impl/approval-request.repository.impl';
import { ApprovalRequestTypeRepositoryImpl } from '@modules/hr/persistence/repository/impl/approval-request-type.repository.impl';
import { ApprovalStatusRepositoryImpl } from '@modules/hr/persistence/repository/impl/approval-status.repository.impl';
import { CityRepositoryImpl } from '@modules/hr/persistence/repository/impl/city.repository.impl';
import { EmployeeRepositoryImpl } from '@modules/hr/persistence/repository/impl/employee.repository.impl';
import { EmployeeHierarchyRepositoryImpl } from '@modules/hr/persistence/repository/impl/employee-hierarchy.repository.impl';
import { MobilityHistoryRepositoryImpl } from '@modules/hr/persistence/repository/impl/mobility-history.repository.impl';
import { RoleAssignmentRepositoryImpl } from '@modules/hr/persistence/repository/impl/role-assignment.repository.impl';
import { RoleRepositoryImpl } from '@modules/hr/persistence/repository/impl/role.repository.impl';
import { SalaryHistoryRepositoryImpl } from '@modules/hr/persistence/repository/impl/salary-history.repository.impl';
import { UserRepositoryImpl } from '@modules/hr/persistence/repository/impl/user.repository.impl';
import { APPROVAL_REQUEST_REPOSITORY_TOKEN } from '@modules/hr/persistence/repository/interfaces/approval-request.repository';
import { APPROVAL_REQUEST_TYPE_REPOSITORY_TOKEN } from '@modules/hr/persistence/repository/interfaces/approval-request-type.repository';
import { APPROVAL_STATUS_REPOSITORY_TOKEN } from '@modules/hr/persistence/repository/interfaces/approval-status.repository';
import { CITY_REPOSITORY_TOKEN } from '@modules/hr/persistence/repository/interfaces/city.repository';
import { EMPLOYEE_REPOSITORY_TOKEN } from '@modules/hr/persistence/repository/interfaces/employee.repository';
import { EMPLOYEE_HIERARCHY_REPOSITORY_TOKEN } from '@modules/hr/persistence/repository/interfaces/employee-hierarchy.repository';
import { MOBILITY_HISTORY_REPOSITORY_TOKEN } from '@modules/hr/persistence/repository/interfaces/mobility-history.repository';
import { ROLE_ASSIGNMENT_REPOSITORY_TOKEN } from '@modules/hr/persistence/repository/interfaces/role-assignment.repository';
import { ROLE_REPOSITORY_TOKEN } from '@modules/hr/persistence/repository/interfaces/role.repository';
import { SALARY_HISTORY_REPOSITORY_TOKEN } from '@modules/hr/persistence/repository/interfaces/salary-history.repository';
import { USER_REPOSITORY_TOKEN } from '@modules/hr/persistence/repository/interfaces/user.repository';
import { ApprovalRequest } from '@modules/hr/persistence/entity/approval-request.entity';
import { ApprovalRequestType } from '@modules/hr/persistence/entity/approval-request-type.entity';
import { ApprovalStatus } from '@modules/hr/persistence/entity/approval-status.entity';
import { Employee } from '@modules/hr/persistence/entity/employee.entity';
import { EmployeeHierarchy } from '@modules/hr/persistence/entity/employee-hierarchy.entity';
import { MobilityHistory } from '@modules/hr/persistence/entity/mobility-history.entity';
import { Role } from '@modules/hr/persistence/entity/role.entity';
import { RoleAssignment } from '@modules/hr/persistence/entity/role-assignment.entity';
import { SalaryHistory } from '@modules/hr/persistence/entity/salary-history.entity';
import { User } from '@modules/hr/persistence/entity/user.entity';
import { City as CityEntity } from '@modules/hr/persistence/entity/city.entity';

@Module({
  imports: [
    DatabaseModule.forFeature([
      ApprovalRequest,
      CityEntity,
      ApprovalRequestType,
      ApprovalStatus,
      Employee,
      EmployeeHierarchy,
      MobilityHistory,
      Role,
      RoleAssignment,
      SalaryHistory,
      User,
    ]),
  ],
  controllers: [
    ApprovalRequestController,
    ApprovalRequestTypeController,
    ApprovalStatusController,
    CityController,
    EmployeeController,
    EmployeeHierarchyController,
    MobilityHistoryController,
    RoleAssignmentController,
    RoleController,
    SalaryHistoryController,
    UserController,
  ],
  providers: [
    {
      provide: APPROVAL_REQUEST_REPOSITORY_TOKEN,
      useFactory: (geoDataSource: GeoDatasourceService) =>
        new ApprovalRequestRepositoryImpl(geoDataSource, City.CENTRAL),
      inject: [GeoDatasourceService],
    },
    {
      provide: APPROVAL_REQUEST_TYPE_REPOSITORY_TOKEN,
      useFactory: (geoDataSource: GeoDatasourceService) =>
        new ApprovalRequestTypeRepositoryImpl(geoDataSource, City.CENTRAL),
      inject: [GeoDatasourceService],
    },
    {
      provide: APPROVAL_STATUS_REPOSITORY_TOKEN,
      useFactory: (geoDataSource: GeoDatasourceService) =>
        new ApprovalStatusRepositoryImpl(geoDataSource, City.CENTRAL),
      inject: [GeoDatasourceService],
    },
    {
      provide: CITY_REPOSITORY_TOKEN,
      useFactory: (geoDataSource: GeoDatasourceService) =>
        new CityRepositoryImpl(geoDataSource, City.CENTRAL),
      inject: [GeoDatasourceService],
    },
    {
      provide: EMPLOYEE_REPOSITORY_TOKEN,
      useFactory: (geoDataSource: GeoDatasourceService) =>
        new EmployeeRepositoryImpl(geoDataSource, City.CENTRAL),
      inject: [GeoDatasourceService],
    },
    {
      provide: EMPLOYEE_HIERARCHY_REPOSITORY_TOKEN,
      useFactory: (geoDataSource: GeoDatasourceService) =>
        new EmployeeHierarchyRepositoryImpl(geoDataSource, City.CENTRAL),
      inject: [GeoDatasourceService],
    },
    {
      provide: MOBILITY_HISTORY_REPOSITORY_TOKEN,
      useFactory: (geoDataSource: GeoDatasourceService) =>
        new MobilityHistoryRepositoryImpl(geoDataSource, City.CENTRAL),
      inject: [GeoDatasourceService],
    },
    {
      provide: ROLE_ASSIGNMENT_REPOSITORY_TOKEN,
      useFactory: (geoDataSource: GeoDatasourceService) =>
        new RoleAssignmentRepositoryImpl(geoDataSource, City.CENTRAL),
      inject: [GeoDatasourceService],
    },
    {
      provide: ROLE_REPOSITORY_TOKEN,
      useFactory: (geoDataSource: GeoDatasourceService) =>
        new RoleRepositoryImpl(geoDataSource, City.CENTRAL),
      inject: [GeoDatasourceService],
    },
    {
      provide: SALARY_HISTORY_REPOSITORY_TOKEN,
      useFactory: (geoDataSource: GeoDatasourceService) =>
        new SalaryHistoryRepositoryImpl(geoDataSource, City.CENTRAL),
      inject: [GeoDatasourceService],
    },
    {
      provide: USER_REPOSITORY_TOKEN,
      useFactory: (geoDataSource: GeoDatasourceService) =>
        new UserRepositoryImpl(geoDataSource, City.CENTRAL),
      inject: [GeoDatasourceService],
    },
    ApprovalRequestService,
    ApprovalRequestTypeService,
    ApprovalStatusService,
    CityService,
    EmployeeService,
    EmployeeHierarchyService,
    MobilityHistoryService,
    RoleAssignmentService,
    RoleService,
    SalaryHistoryService,
    UserService,
  ],
  exports: [],
})
export class HRModule {}
