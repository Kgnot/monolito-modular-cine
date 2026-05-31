export interface EmailDto {
  id: string;
  userId: string;
  email: string;
  isPrimary: boolean;
}

export interface AddEmailDto {
  userId: string;
  email: string;
  isPrimary?: boolean;
}
