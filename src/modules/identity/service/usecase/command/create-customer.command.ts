export interface CreateCustomerCommand {
  firstName: string;
  lastName: string;
  birthDate?: string;
  email: string;
  phone?: string;
  identificationTypeId: number;
  identificationNumber: string;
  cityId: number;
}