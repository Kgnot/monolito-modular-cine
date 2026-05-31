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
} from '../service/dto/hr.service.dto';

export interface HRApi {
  // Employees
  createEmployee(dto: EmployeeServiceDto): Promise<EmployeeServiceDto>;
  findEmployeeById(id: string): Promise<EmployeeServiceDto | null>;
  findEmployeeByUserId(userId: string): Promise<EmployeeServiceDto | null>;
  findEmployeeByCode(employeeCode: string): Promise<EmployeeServiceDto | null>;
  findEmployeesByCity(cityId: number): Promise<EmployeeServiceDto[]>;
  findAllActiveEmployees(): Promise<EmployeeServiceDto[]>;
  findAllEmployees(): Promise<EmployeeServiceDto[]>;
  updateEmployee(id: string, dto: EmployeeServiceDto): Promise<EmployeeServiceDto>;
  deleteEmployee(id: string): Promise<void>;

  // Users
  createUser(dto: UserServiceDto): Promise<UserServiceDto>;
  findUserById(id: string): Promise<UserServiceDto | null>;
  findUsersByName(firstName: string, lastName: string): Promise<UserServiceDto[]>;
  findUsersByEmail(email: string): Promise<UserServiceDto[]>;
  findAllUsers(): Promise<UserServiceDto[]>;
  updateUser(id: string, dto: UserServiceDto): Promise<UserServiceDto>;
  deleteUser(id: string): Promise<void>;

  // Roles
  createRole(dto: RoleServiceDto): Promise<RoleServiceDto>;
  findRoleById(id: number): Promise<RoleServiceDto | null>;
  findRoleByName(name: string): Promise<RoleServiceDto | null>;
  findAllRoles(): Promise<RoleServiceDto[]>;
  updateRole(id: number, dto: RoleServiceDto): Promise<RoleServiceDto>;
  deleteRole(id: number): Promise<void>;

  // Cities
  createCity(dto: CityServiceDto): Promise<CityServiceDto>;
  findCityById(id: number): Promise<CityServiceDto | null>;
  findAllCities(): Promise<CityServiceDto[]>;
  updateCity(id: number, dto: CityServiceDto): Promise<CityServiceDto>;
  deleteCity(id: number): Promise<void>;

  // Role Assignments
  createRoleAssignment(dto: RoleAssignmentServiceDto): Promise<RoleAssignmentServiceDto>;
  findRoleAssignmentById(id: string): Promise<RoleAssignmentServiceDto | null>;
  findAllRoleAssignments(): Promise<RoleAssignmentServiceDto[]>;
  updateRoleAssignment(id: string, dto: RoleAssignmentServiceDto): Promise<RoleAssignmentServiceDto>;
  deleteRoleAssignment(id: string): Promise<void>;

  // Approval Requests
  createApprovalRequest(dto: ApprovalRequestServiceDto): Promise<ApprovalRequestServiceDto>;
  findApprovalRequestById(id: string): Promise<ApprovalRequestServiceDto | null>;
  findAllApprovalRequests(): Promise<ApprovalRequestServiceDto[]>;
  updateApprovalRequest(id: string, dto: ApprovalRequestServiceDto): Promise<ApprovalRequestServiceDto>;
  deleteApprovalRequest(id: string): Promise<void>;

  // Approval Request Types
  createApprovalRequestType(dto: ApprovalRequestTypeServiceDto): Promise<ApprovalRequestTypeServiceDto>;
  findApprovalRequestTypeById(id: number): Promise<ApprovalRequestTypeServiceDto | null>;
  findAllApprovalRequestTypes(): Promise<ApprovalRequestTypeServiceDto[]>;
  updateApprovalRequestType(id: number, dto: ApprovalRequestTypeServiceDto): Promise<ApprovalRequestTypeServiceDto>;
  deleteApprovalRequestType(id: number): Promise<void>;

  // Approval Statuses
  createApprovalStatus(dto: ApprovalStatusServiceDto): Promise<ApprovalStatusServiceDto>;
  findApprovalStatusById(id: number): Promise<ApprovalStatusServiceDto | null>;
  findAllApprovalStatuses(): Promise<ApprovalStatusServiceDto[]>;
  updateApprovalStatus(id: number, dto: ApprovalStatusServiceDto): Promise<ApprovalStatusServiceDto>;
  deleteApprovalStatus(id: number): Promise<void>;

  // Employee Hierarchies
  createEmployeeHierarchy(dto: EmployeeHierarchyServiceDto): Promise<EmployeeHierarchyServiceDto>;
  findEmployeeHierarchyById(id: string): Promise<EmployeeHierarchyServiceDto | null>;
  findAllEmployeeHierarchies(): Promise<EmployeeHierarchyServiceDto[]>;
  updateEmployeeHierarchy(id: string, dto: EmployeeHierarchyServiceDto): Promise<EmployeeHierarchyServiceDto>;
  deleteEmployeeHierarchy(id: string): Promise<void>;

  // Mobility Histories
  createMobilityHistory(dto: MobilityHistoryServiceDto): Promise<MobilityHistoryServiceDto>;
  findMobilityHistoryById(id: string): Promise<MobilityHistoryServiceDto | null>;
  findAllMobilityHistories(): Promise<MobilityHistoryServiceDto[]>;
  updateMobilityHistory(id: string, dto: MobilityHistoryServiceDto): Promise<MobilityHistoryServiceDto>;
  deleteMobilityHistory(id: string): Promise<void>;

  // Salary Histories
  createSalaryHistory(dto: SalaryHistoryServiceDto): Promise<SalaryHistoryServiceDto>;
  findSalaryHistoryById(id: string): Promise<SalaryHistoryServiceDto | null>;
  findAllSalaryHistories(): Promise<SalaryHistoryServiceDto[]>;
  updateSalaryHistory(id: string, dto: SalaryHistoryServiceDto): Promise<SalaryHistoryServiceDto>;
  deleteSalaryHistory(id: string): Promise<void>;
}

export const HR_API_TOKEN = Symbol('HRApi');

