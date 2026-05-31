export const HR_RPC_TOKEN = Symbol('HRRpc');

import type {
  EmployeeServiceDto,
  RoleServiceDto,
  RoleAssignmentServiceDto,
} from '@modules/hr/service/dto/hr.service.dto';

export interface HRRpc {
  findEmployeeByUserId(userId: string): Promise<EmployeeServiceDto | null>;
  findEmployeeById(id: string): Promise<EmployeeServiceDto | null>;
  findRoleById(id: number): Promise<RoleServiceDto | null>;
  findRoleAssignmentByEmployeeId(employeeId: string): Promise<RoleAssignmentServiceDto | null>;
  findAllRoleAssignments(): Promise<RoleAssignmentServiceDto[]>;
}

export type { EmployeeServiceDto, RoleServiceDto, RoleAssignmentServiceDto };


