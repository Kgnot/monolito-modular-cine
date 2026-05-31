import { EmailEntity } from '../../entity/email.entity';

export interface EmailRepository {
  save(email: EmailEntity): Promise<EmailEntity>;
  findById(id: string): Promise<EmailEntity | null>;
  findByUserId(userId: string): Promise<EmailEntity[]>;
  findPrimaryByUserId(userId: string): Promise<EmailEntity | null>;
  findByEmail(email: string): Promise<EmailEntity | null>;
  delete(id: string): Promise<void>;
}

export const EMAIL_REPOSITORY_TOKEN = Symbol('EmailRepository');
