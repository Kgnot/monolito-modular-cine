export class ApprovalRequestServiceDto {
  id?: string;
  typeId: number;
  requesterId: string;
  description: string;
  statusId: number;
  approvedById?: string;
  createdAt?: Date;
  resolvedAt?: Date;
}

export class ApprovalRequestTypeServiceDto {
  id?: number;
  code: string;
  name: string;
}

export class ApprovalStatusServiceDto {
  id?: number;
  code: string;
  name: string;
}

export class CityServiceDto {
  id?: number;
  name: string;
  country: string;
}

export class EmployeeServiceDto {
  id?: string;
  userId: string;
  employeeCode: string;
  contractStartDate: string;
  currentSalary: number;
  cityId: number;
  externalMultiplexId?: string;
  isActive?: boolean;
}

export class EmployeeHierarchyServiceDto {
  id?: string;
  employeeId: string;
  managerId: string;
  startDate: Date;
  endDate?: Date;
}

export class MobilityHistoryServiceDto {
  id?: string;
  employeeId: string;
  fromCityId: number;
  toCityId: number;
  fromExternalMultiplexId?: string;
  toExternalMultiplexId?: string;
  transferDate: string;
  reason?: string;
  approvedById?: string;
}

export class RoleAssignmentServiceDto {
  id?: string;
  employeeId: string;
  roleId: number;
  cityId: number;
  externalMultiplexId?: string;
  startDate: string;
  endDate?: string;
  changeReason?: string;
  approvedById?: string;
}

export class RoleServiceDto {
  id?: number;
  name: string;
}

export class SalaryHistoryServiceDto {
  id?: string;
  employeeId: string;
  salary: number;
  startDate: string;
  endDate?: string;
  reason?: string;
}

export class UserServiceDto {
  id?: string;
  email: string;
  firstName: string;
  lastName: string;
  birthDate?: string;
  createdAt?: string;
  updatedAt?: string;
}

