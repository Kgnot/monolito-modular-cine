import { Inject, Injectable, NotFoundException } from '@nestjs/common';

import { LoginResultDto } from '@modules/identity/controller/login';
import {
  IDENTITY_REPOSITORY_FACTORY_SYMBOL,
  type IdentityRepositoryFactory,
} from '@modules/identity/persistence/repository/factory/identity-repository.factory';
import { HR_RPC_TOKEN, type HRRpc } from '../rpc/hr.rpc';

@Injectable()
export class LoginService {
  constructor(
    @Inject(IDENTITY_REPOSITORY_FACTORY_SYMBOL)
    private readonly factory: IdentityRepositoryFactory,
    @Inject(HR_RPC_TOKEN) private readonly hrRpc?: HRRpc,
  ) {}

  async login(email: string): Promise<LoginResultDto> {
    const emailEntity = await this.factory
      .emailRepository()
      .findByEmail(email);

    if (!emailEntity) {
      throw new NotFoundException('User not found');
    }

    const user = await this.factory
      .userRepository()
      .findById(emailEntity.userId);

    if (!user) {
      throw new NotFoundException('User not found');
    }

    // Prefer HR RPC as source of truth for employee/role information
    if (this.hrRpc) {
      const employee = await this.hrRpc.findEmployeeByUserId(user.id);
      if (employee && employee.id) {
        const assignment = await this.hrRpc.findRoleAssignmentByEmployeeId(employee.id as string);
        if (!assignment) {
          throw new NotFoundException('Employee has no role assignment');
        }

        const role = await this.hrRpc.findRoleById(assignment.roleId);
        if (!role) {
          throw new NotFoundException(`Role ${assignment.roleId} not found`);
        }

        return {
          userId: user.id,
          employeeId: employee.id as string,
          roleId: role.id as number,
          role: role.name,
        };
      }
    }

    const customer = await this.factory
      .customerRepository()
      .findByUserId(user.id);

    if (customer) {
      // For customers use HR role id 6 as default; if HR RPC available try to get role name
      let roleName = 'Cliente';
      if (this.hrRpc) {
        const r = await this.hrRpc.findRoleById(6);
        if (r) roleName = r.name;
      }

      return {
        userId: user.id,
        customerId: customer.id,
        roleId: 6,
        role: roleName,
      };
    }

    throw new NotFoundException(
      'No profile associated with user',
    );
  }
}