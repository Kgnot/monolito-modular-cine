import { RoleAssignment } from '../../entity/role-assignment.entity';

export interface RoleAssignmentRepository {
  save(assignment: RoleAssignment): Promise<RoleAssignment>;
  delete(id: string): Promise<void>;
  findById(id: string): Promise<RoleAssignment | null>;
  findAll(): Promise<RoleAssignment[]>;
  findByEmployeeId(employeeId: string): Promise<RoleAssignment[]>;
  findByRoleId(roleId: number): Promise<RoleAssignment[]>;
  findByCityId(cityId: number): Promise<RoleAssignment[]>;
  findActiveByEmployeeId(employeeId: string): Promise<RoleAssignment[]>;
}

export const ROLE_ASSIGNMENT_REPOSITORY_TOKEN = Symbol('RoleAssignmentRepository');

