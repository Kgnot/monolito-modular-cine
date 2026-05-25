import { DomainException } from '../../../../shared/domain/exceptions/DomainException';

export class RewardInactiveException extends DomainException {
  readonly code = 'REWARD_INACTIVE';
  readonly statusCode = 400;

  constructor(message = 'Reward is not active') {
    super(message);
    Object.setPrototypeOf(this, RewardInactiveException.prototype);
  }
}
