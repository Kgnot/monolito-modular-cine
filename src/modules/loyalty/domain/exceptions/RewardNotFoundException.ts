import { DomainException } from '../../../../shared/domain/exceptions/DomainException';

export class RewardNotFoundException extends DomainException {
  readonly code = 'REWARD_NOT_FOUND';
  readonly statusCode = 404;

  constructor(message = 'Reward not found') {
    super(message);
    Object.setPrototypeOf(this, RewardNotFoundException.prototype);
  }
}
