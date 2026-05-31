import { Injectable } from '@nestjs/common';
import { HRApi } from '../hr.api';
import { EmployeeService } from '../../service/employee.service';
import { UserService } from '../../service/user.service';
import { RoleService } from '../../service/role.service';
import { CityService } from '../../service/city.service';
import { RoleAssignmentService } from '../../service/role-assignment.service';
import { ApprovalRequestService } from '../../service/approval-request.service';
import { ApprovalRequestTypeService } from '../../service/approval-request-type.service';
import { ApprovalStatusService } from '../../service/approval-status.service';
import { EmployeeHierarchyService } from '../../service/employee-hierarchy.service';
import { MobilityHistoryService } from '../../service/mobility-history.service';
import { SalaryHistoryService } from '../../service/salary-history.service';
import {
  ApprovalRequestServiceDto,
  ApprovalRequestTypeServiceDto,
  ApprovalStatusServiceDto,
  CityServiceDto,
  EmployeeServiceDto,
  EmployeeHierarchyServiceDto,
  MobilityHistoryServiceDto,
  RoleAssignmentServiceDto,
  RoleServiceDto,
  SalaryHistoryServiceDto,
  UserServiceDto,
} from '../../service/dto/hr.service.dto';

@Injectable()
export class HRApiImpl implements HRApi {
  constructor(
    private readonly employeeService: EmployeeService,
    private readonly userService: UserService,
    private readonly roleService: RoleService,
    private readonly cityService: CityService,
    private readonly roleAssignmentService: RoleAssignmentService,
    private readonly approvalRequestService: ApprovalRequestService,
    private readonly approvalRequestTypeService: ApprovalRequestTypeService,
    private readonly approvalStatusService: ApprovalStatusService,
    private readonly employeeHierarchyService: EmployeeHierarchyService,
    private readonly mobilityHistoryService: MobilityHistoryService,
    private readonly salaryHistoryService: SalaryHistoryService,
  ) {}

  // === Employees ===
  createEmployee(dto: EmployeeServiceDto): Promise<EmployeeServiceDto> {
    return this.employeeService.save(dto);
  }

  findEmployeeById(id: string): Promise<EmployeeServiceDto | null> {
    return this.employeeService.findById(id);
  }

  findEmployeeByUserId(userId: string): Promise<EmployeeServiceDto | null> {
    return this.employeeService.findByUserId(userId);
  }

  findEmployeeByCode(employeeCode: string): Promise<EmployeeServiceDto | null> {
    return this.employeeService.findByEmployeeCode(employeeCode);
  }

  findEmployeesByCity(cityId: number): Promise<EmployeeServiceDto[]> {
    return this.employeeService.findByCityId(cityId);
  }

  findAllActiveEmployees(): Promise<EmployeeServiceDto[]> {
    return this.employeeService.findActive();
  }

  findAllEmployees(): Promise<EmployeeServiceDto[]> {
    return this.employeeService.findAll();
  }

  updateEmployee(id: string, dto: EmployeeServiceDto): Promise<EmployeeServiceDto> {
    dto.id = id;
    return this.employeeService.save(dto);
  }

  deleteEmployee(id: string): Promise<void> {
    return this.employeeService.delete(id);
  }

  // ===  Users ===
  createUser(dto: UserServiceDto): Promise<UserServiceDto> {
    return this.userService.save(dto);
  }

  findUserById(id: string): Promise<UserServiceDto | null> {
    return this.userService.findById(id);
  }

  findUsersByName(firstName: string, lastName: string): Promise<UserServiceDto[]> {
    return this.userService.findByName(firstName, lastName);
  }

  findUsersByEmail(email: string): Promise<UserServiceDto[]> {
    return this.userService.findByEmail(email);
  }

  findAllUsers(): Promise<UserServiceDto[]> {
    return this.userService.findAll();
  }

  updateUser(id: string, dto: UserServiceDto): Promise<UserServiceDto> {
    dto.id = id;
    return this.userService.save(dto);
  }

  deleteUser(id: string): Promise<void> {
    return this.userService.delete(id);
  }

  // === Roles ===
  createRole(dto: RoleServiceDto): Promise<RoleServiceDto> {
    return this.roleService.save(dto);
  }

  findRoleById(id: number): Promise<RoleServiceDto | null> {
    return this.roleService.findById(id);
  }

  findRoleByName(name: string): Promise<RoleServiceDto | null> {
    return this.roleService.findByName(name);
  }

  findAllRoles(): Promise<RoleServiceDto[]> {
    return this.roleService.findAll();
  }

  updateRole(id: number, dto: RoleServiceDto): Promise<RoleServiceDto> {
    dto.id = id;
    return this.roleService.save(dto);
  }

  deleteRole(id: number): Promise<void> {
    return this.roleService.delete(id);
  }

  // === Cities ===
  createCity(dto: CityServiceDto): Promise<CityServiceDto> {
    return this.cityService.save(dto);
  }

  findCityById(id: number): Promise<CityServiceDto | null> {
    return this.cityService.findById(id);
  }

  findAllCities(): Promise<CityServiceDto[]> {
    return this.cityService.findAll();
  }

  updateCity(id: number, dto: CityServiceDto): Promise<CityServiceDto> {
    dto.id = id;
    return this.cityService.save(dto);
  }

  deleteCity(id: number): Promise<void> {
    return this.cityService.delete(id);
  }

  // === Role Assignments ===
  createRoleAssignment(dto: RoleAssignmentServiceDto): Promise<RoleAssignmentServiceDto> {
    return this.roleAssignmentService.save(dto);
  }

  findRoleAssignmentById(id: string): Promise<RoleAssignmentServiceDto | null> {
    return this.roleAssignmentService.findById(id);
  }

  findAllRoleAssignments(): Promise<RoleAssignmentServiceDto[]> {
    return this.roleAssignmentService.findAll();
  }

  updateRoleAssignment(id: string, dto: RoleAssignmentServiceDto): Promise<RoleAssignmentServiceDto> {
    dto.id = id;
    return this.roleAssignmentService.save(dto);
  }

  deleteRoleAssignment(id: string): Promise<void> {
    return this.roleAssignmentService.delete(id);
  }

  // === Approval Requests ===
  createApprovalRequest(dto: ApprovalRequestServiceDto): Promise<ApprovalRequestServiceDto> {
    return this.approvalRequestService.save(dto);
  }

  findApprovalRequestById(id: string): Promise<ApprovalRequestServiceDto | null> {
    return this.approvalRequestService.findById(id);
  }

  findAllApprovalRequests(): Promise<ApprovalRequestServiceDto[]> {
    return this.approvalRequestService.findAll();
  }

  updateApprovalRequest(id: string, dto: ApprovalRequestServiceDto): Promise<ApprovalRequestServiceDto> {
    dto.id = id;
    return this.approvalRequestService.save(dto);
  }

  deleteApprovalRequest(id: string): Promise<void> {
    return this.approvalRequestService.delete(id);
  }

  // === Approval Request Types ===
  createApprovalRequestType(dto: ApprovalRequestTypeServiceDto): Promise<ApprovalRequestTypeServiceDto> {
    return this.approvalRequestTypeService.save(dto);
  }

  findApprovalRequestTypeById(id: number): Promise<ApprovalRequestTypeServiceDto | null> {
    return this.approvalRequestTypeService.findById(id);
  }

  findAllApprovalRequestTypes(): Promise<ApprovalRequestTypeServiceDto[]> {
    return this.approvalRequestTypeService.findAll();
  }

  updateApprovalRequestType(id: number, dto: ApprovalRequestTypeServiceDto): Promise<ApprovalRequestTypeServiceDto> {
    dto.id = id;
    return this.approvalRequestTypeService.save(dto);
  }

  deleteApprovalRequestType(id: number): Promise<void> {
    return this.approvalRequestTypeService.delete(id);
  }

  // === Approval Statuses ===
  createApprovalStatus(dto: ApprovalStatusServiceDto): Promise<ApprovalStatusServiceDto> {
    return this.approvalStatusService.save(dto);
  }

  findApprovalStatusById(id: number): Promise<ApprovalStatusServiceDto | null> {
    return this.approvalStatusService.findById(id);
  }

  findAllApprovalStatuses(): Promise<ApprovalStatusServiceDto[]> {
    return this.approvalStatusService.findAll();
  }

  updateApprovalStatus(id: number, dto: ApprovalStatusServiceDto): Promise<ApprovalStatusServiceDto> {
    dto.id = id;
    return this.approvalStatusService.save(dto);
  }

  deleteApprovalStatus(id: number): Promise<void> {
    return this.approvalStatusService.delete(id);
  }

  // === Employee Hierarchies ===
  createEmployeeHierarchy(dto: EmployeeHierarchyServiceDto): Promise<EmployeeHierarchyServiceDto> {
    return this.employeeHierarchyService.save(dto);
  }

  findEmployeeHierarchyById(id: string): Promise<EmployeeHierarchyServiceDto | null> {
    return this.employeeHierarchyService.findById(id);
  }

  findAllEmployeeHierarchies(): Promise<EmployeeHierarchyServiceDto[]> {
    return this.employeeHierarchyService.findAll();
  }

  updateEmployeeHierarchy(id: string, dto: EmployeeHierarchyServiceDto): Promise<EmployeeHierarchyServiceDto> {
    dto.id = id;
    return this.employeeHierarchyService.save(dto);
  }

  deleteEmployeeHierarchy(id: string): Promise<void> {
    return this.employeeHierarchyService.delete(id);
  }

  // === Mobility Histories ===
  createMobilityHistory(dto: MobilityHistoryServiceDto): Promise<MobilityHistoryServiceDto> {
    return this.mobilityHistoryService.save(dto);
  }

  findMobilityHistoryById(id: string): Promise<MobilityHistoryServiceDto | null> {
    return this.mobilityHistoryService.findById(id);
  }

  findAllMobilityHistories(): Promise<MobilityHistoryServiceDto[]> {
    return this.mobilityHistoryService.findAll();
  }

  updateMobilityHistory(id: string, dto: MobilityHistoryServiceDto): Promise<MobilityHistoryServiceDto> {
    dto.id = id;
    return this.mobilityHistoryService.save(dto);
  }

  deleteMobilityHistory(id: string): Promise<void> {
    return this.mobilityHistoryService.delete(id);
  }

  // === Salary Histories ===
  createSalaryHistory(dto: SalaryHistoryServiceDto): Promise<SalaryHistoryServiceDto> {
    return this.salaryHistoryService.save(dto);
  }

  findSalaryHistoryById(id: string): Promise<SalaryHistoryServiceDto | null> {
    return this.salaryHistoryService.findById(id);
  }

  findAllSalaryHistories(): Promise<SalaryHistoryServiceDto[]> {
    return this.salaryHistoryService.findAll();
  }

  updateSalaryHistory(id: string, dto: SalaryHistoryServiceDto): Promise<SalaryHistoryServiceDto> {
    dto.id = id;
    return this.salaryHistoryService.save(dto);
  }

  deleteSalaryHistory(id: string): Promise<void> {
    return this.salaryHistoryService.delete(id);
  }
}

