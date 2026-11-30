import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam } from '@nestjs/swagger';
import { OrdersService } from '../orders/orders.service';

@ApiTags('Public')
@Controller('public')
export class PublicController {
  constructor(private ordersService: OrdersService) {}

  @Get('tickets/:qrToken')
  @ApiOperation({ summary: 'Get public ticket via magic link (no auth required)' })
  @ApiParam({ name: 'qrToken', type: 'string' })
  async getPublicTicket(@Param('qrToken') qrToken: string) {
    return this.ordersService.getPublicTicket(qrToken);
  }
}