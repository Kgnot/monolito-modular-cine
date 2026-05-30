export interface IdentificationDto {
  id: string;
  userId: string;
  identificationTypeId: number;
  identificationTypeCode?: string;
  number: string;
  isPrimary: boolean;
}
