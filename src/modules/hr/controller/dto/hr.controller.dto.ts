import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class ApprovalRequestRequestDto {
  @ApiPropertyOptional()
  id?: string;

  @ApiProperty()
  typeId: number;

  @ApiProperty()
  requesterId: string;

  @ApiProperty()
  description: string;

  @ApiProperty()
  statusId: number;

  @ApiPropertyOptional()
  approvedById?: string;

  @ApiPropertyOptional()
  resolvedAt?: string;
}

export class ApprovalRequestResponseDto {
  @ApiPropertyOptional()
  id?: string;

  @ApiProperty()
  typeId: number;

  @ApiProperty()
  requesterId: string;

  @ApiProperty()
  description: string;

  @ApiProperty()
  statusId: number;

  @ApiPropertyOptional()
  approvedById?: string;

  @ApiPropertyOptional()
  createdAt?: string;

  @ApiPropertyOptional()
  resolvedAt?: string;
}

export class ApprovalRequestTypeRequestDto {
  @ApiPropertyOptional()
  id?: number;

  @ApiProperty()
  code: string;

  @ApiProperty()
  name: string;
}

export class ApprovalRequestTypeResponseDto {
  @ApiPropertyOptional()
  id?: number;

  @ApiProperty()
  code: string;

  @ApiProperty()
  name: string;
}

export class ApprovalStatusRequestDto {
  @ApiPropertyOptional()
  id?: number;

  @ApiProperty()
  code: string;

  @ApiProperty()
  name: string;
}

export class ApprovalStatusResponseDto {
  @ApiPropertyOptional()
  id?: number;

  @ApiProperty()
  code: string;

  @ApiProperty()
  name: string;
}

export class CityRequestDto {
  @ApiPropertyOptional()
  id?: number;

  @ApiProperty()
  name: string;

  @ApiProperty()
  country: string;
}

export class CityResponseDto {
  @ApiPropertyOptional()
  id?: number;

  @ApiProperty()
  name: string;

  @ApiProperty()
  country: string;
}

export class EmployeeRequestDto {
  @ApiPropertyOptional()
  id?: string;

  @ApiProperty()
  userId: string;

  @ApiProperty()
  employeeCode: string;

  @ApiProperty()
  contractStartDate: string;

  @ApiProperty()
  currentSalary: number;

  @ApiProperty()
  cityId: number;

  @ApiPropertyOptional()
  externalMultiplexId?: string;

  @ApiPropertyOptional()
  isActive?: boolean;
}

export class EmployeeResponseDto {
  @ApiPropertyOptional()
  id?: string;

  @ApiProperty()
  userId: string;

  @ApiProperty()
  employeeCode: string;

  @ApiProperty()
  contractStartDate: string;

  @ApiProperty()
  currentSalary: number;

  @ApiProperty()
  cityId: number;

  @ApiPropertyOptional()
  externalMultiplexId?: string;

  @ApiPropertyOptional()
  isActive?: boolean;
}

export class EmployeeHierarchyRequestDto {
  @ApiPropertyOptional()
  id?: string;

  @ApiProperty()
  employeeId: string;

  @ApiProperty()
  managerId: string;

  @ApiProperty()
  startDate: string;

  @ApiPropertyOptional()
  endDate?: string;
}

export class EmployeeHierarchyResponseDto {
  @ApiPropertyOptional()
  id?: string;

  @ApiProperty()
  employeeId: string;

  @ApiProperty()
  managerId: string;

  @ApiProperty()
  startDate: string;

  @ApiPropertyOptional()
  endDate?: string;
}

export class MobilityHistoryRequestDto {
  @ApiPropertyOptional()
  id?: string;

  @ApiProperty()
  employeeId: string;

  @ApiProperty()
  fromCityId: number;

  @ApiProperty()
  toCityId: number;

  @ApiPropertyOptional()
  fromExternalMultiplexId?: string;

  @ApiPropertyOptional()
  toExternalMultiplexId?: string;

  @ApiProperty()
  transferDate: string;

  @ApiPropertyOptional()
  reason?: string;

  @ApiPropertyOptional()
  approvedById?: string;
}

export class MobilityHistoryResponseDto {
  @ApiPropertyOptional()
  id?: string;

  @ApiProperty()
  employeeId: string;

  @ApiProperty()
  fromCityId: number;

  @ApiProperty()
  toCityId: number;

  @ApiPropertyOptional()
  fromExternalMultiplexId?: string;

  @ApiPropertyOptional()
  toExternalMultiplexId?: string;

  @ApiProperty()
  transferDate: string;

  @ApiPropertyOptional()
  reason?: string;

  @ApiPropertyOptional()
  approvedById?: string;
}

export class RoleAssignmentRequestDto {
  @ApiPropertyOptional()
  id?: string;

  @ApiProperty()
  employeeId: string;

  @ApiProperty()
  roleId: number;

  @ApiProperty()
  cityId: number;

  @ApiPropertyOptional()
  externalMultiplexId?: string;

  @ApiProperty()
  startDate: string;

  @ApiPropertyOptional()
  endDate?: string;

  @ApiPropertyOptional()
  changeReason?: string;

  @ApiPropertyOptional()
  approvedById?: string;
}

export class RoleAssignmentResponseDto {
  @ApiPropertyOptional()
  id?: string;

  @ApiProperty()
  employeeId: string;

  @ApiProperty()
  roleId: number;

  @ApiProperty()
  cityId: number;

  @ApiPropertyOptional()
  externalMultiplexId?: string;

  @ApiProperty()
  startDate: string;

  @ApiPropertyOptional()
  endDate?: string;

  @ApiPropertyOptional()
  changeReason?: string;

  @ApiPropertyOptional()
  approvedById?: string;
}

export class RoleRequestDto {
  @ApiPropertyOptional()
  id?: number;

  @ApiProperty()
  name: string;
}

export class RoleResponseDto {
  @ApiPropertyOptional()
  id?: number;

  @ApiProperty()
  name: string;
}

export class SalaryHistoryRequestDto {
  @ApiPropertyOptional()
  id?: string;

  @ApiProperty()
  employeeId: string;

  @ApiProperty()
  salary: number;

  @ApiProperty()
  startDate: string;

  @ApiPropertyOptional()
  endDate?: string;

  @ApiPropertyOptional()
  reason?: string;
}

export class SalaryHistoryResponseDto {
  @ApiPropertyOptional()
  id?: string;

  @ApiProperty()
  employeeId: string;

  @ApiProperty()
  salary: number;

  @ApiProperty()
  startDate: string;

  @ApiPropertyOptional()
  endDate?: string;

  @ApiPropertyOptional()
  reason?: string;
}

export class UserRequestDto {
  @ApiPropertyOptional()
  id?: string;

  @ApiProperty()
  email: string;

  @ApiProperty()
  firstName: string;

  @ApiProperty()
  lastName: string;

  @ApiPropertyOptional()
  birthDate?: string;
}

export class UserResponseDto {
  @ApiPropertyOptional()
  id?: string;

  @ApiProperty()
  email: string;

  @ApiProperty()
  firstName: string;

  @ApiProperty()
  lastName: string;

  @ApiPropertyOptional()
  birthDate?: string;

  @ApiPropertyOptional()
  createdAt?: string;

  @ApiPropertyOptional()
  updatedAt?: string;
}

