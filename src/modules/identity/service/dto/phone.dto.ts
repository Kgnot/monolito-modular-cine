export interface PhoneDto {
  id: string;
  userId: string;
  number: string;
  type: string | null;
  isPrimary: boolean;
}

export interface AddPhoneDto {
  userId: string;
  number: string;
  type?: string;
  isPrimary?: boolean;
}
