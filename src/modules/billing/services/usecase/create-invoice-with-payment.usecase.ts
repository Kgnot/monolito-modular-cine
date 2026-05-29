import { Injectable } from '@nestjs/common';
import { Result } from '@shared/utils/Result';
import { InvoiceDto } from '../generic/dto';
import { TypeOrmUnitWork } from '../../utils/unit-of-work';
import { CreateInvoiceWithPaymentCommand } from './dto';
import { CreateInvoiceGraphUseCase } from './create-invoice.helpers';

@Injectable()
export class CreateInvoiceWithPaymentUseCase extends CreateInvoiceGraphUseCase {
  constructor(unitOfWork: TypeOrmUnitWork) {
    super(unitOfWork);
  }

  execute(cmd: CreateInvoiceWithPaymentCommand): Promise<Result<InvoiceDto>> {
    return super.persistGraph(cmd, cmd.payment);
  }
}