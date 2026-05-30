export interface UserDto {
  id: string;
  firstName: string;
  lastName: string;
  birthDate: string | null;
  createdAt: Date;
  primaryEmail: string | null;
  primaryPhone: string | null;
}

export interface RegisterUserDto {
  firstName: string;
  lastName: string;
  birthDate?: string;
  email: string;
  phone?: string;
  identificationTypeId: number;
  identificationNumber: string;
}

export interface LoginDto {
  email: string;
}
