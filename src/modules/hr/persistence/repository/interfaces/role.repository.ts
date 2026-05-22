import { Role } from '../../entity/role.entity';

export interface RoleRepository {
  save(role: Role): Promise<Role>;
  delete(id: number): Promise<void>;
  findById(id: number): Promise<Role | null>;
  findAll(): Promise<Role[]>;
  findByName(name: string): Promise<Role | null>;
}

export const ROLE_REPOSITORY_TOKEN = Symbol('RoleRepository');

