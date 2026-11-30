import {
  Controller,
  Get,
  Post,
  Patch,
  Param,
  Body,
  Query,
  UseGuards,
  HttpCode,
  HttpStatus,
  Req,
  ConflictException,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiParam, ApiQuery } from '@nestjs/swagger';
import { PdfService } from '../pdf/pdf.service';
import { OrdersService } from './orders.service';
import { OrderStateMachine } from './order-state-machine.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { BusinessScopeGuard } from '../common/guards/business-scope.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { CurrentUser, CurrentBusinessId, CurrentUserRole, IdempotencyKey } from '../common/decorators';
import { OrderStatus, OrderDeliveryType, PaymentMethod, Role } from '@prisma/client';

enum ScanType { PICKUP = 'PICKUP', DELIVERY = 'DELIVERY' }
import { Request } from 'express';

@ApiTags('Orders')
@Controller('businesses/:businessId/orders')
@UseGuards(JwtAuthGuard, BusinessScopeGuard)
@ApiBearerAuth()
export class OrdersController {
  constructor(
    private ordersService: OrdersService,
    private stateMachine: OrderStateMachine,
    private pdfService: PdfService,
  ) {}

  @Post()
  @UseGuards(RolesGuard)
  @Roles('AGENT', 'OWNER')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new order' })
  async create(
    @CurrentBusinessId() businessId: string,
    @CurrentUser() user: any,
    @CurrentUserRole() role: Role,
    @IdempotencyKey() idempotencyKey: string,
    @Body() dto: {
      items: { itemId: string; quantity: number; variantSku?: string }[];
      deliveryType: OrderDeliveryType;
      customerPhone: string;
      customerName?: string;
      deliveryAddress?: string;
      deliveryLat?: number;
      deliveryLng?: number;
      notes?: string;
      referralCode?: string;
    },
  ) {
    const actor = role === 'AGENT' ? { id: user.id, role: Role.AGENT } : { id: user.id, role: Role.OWNER };
    return this.ordersService.create(businessId, actor, dto);
  }

  @Get()
  @ApiOperation({ summary: 'List orders with filters' })
  @ApiQuery({ name: 'status', required: false, isArray: true, enum: OrderStatus })
  @ApiQuery({ name: 'take', required: false, type: Number })
  @ApiQuery({ name: 'cursor', required: false, type: String })
  async list(
    @CurrentBusinessId() businessId: string,
    @CurrentUser('id') userId: string,
    @CurrentUserRole() role: Role,
    @Query('status') status?: OrderStatus | OrderStatus[],
    @Query('take') take?: number,
    @Query('cursor') cursor?: string,
  ) {
    const statusArray = Array.isArray(status) ? status : status ? [status] : undefined;
    return this.ordersService.findMany(businessId, {
      status: statusArray,
      role,
      userId,
      take,
      cursor,
    });
  }

  @Get(':orderId')
  @ApiOperation({ summary: 'Get order by ID' })
  @ApiParam({ name: 'orderId', type: 'string' })
  async getById(@CurrentBusinessId() businessId: string, @Param('orderId') orderId: string) {
    return this.ordersService.findById(businessId, orderId);
  }

  @Get(':orderId/events')
  @ApiOperation({ summary: 'Get order events (timeline)' })
  @ApiParam({ name: 'orderId', type: 'string' })
  async getEvents(@CurrentBusinessId() businessId: string, @Param('orderId') orderId: string) {
    return this.ordersService.getEvents(businessId, orderId);
  }

  // ============================================
  // SCAN ENDPOINTS
  // ============================================

  @Post(':orderId/scan')
  @UseGuards(RolesGuard)
  @Roles('CASHIER', 'COURIER')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Scan QR for pickup (cashier) or courier pickup (scan #1)' })
  @ApiParam({ name: 'orderId', type: 'string' })
  async scan(
    @CurrentBusinessId() businessId: string,
    @Param('orderId') orderId: string,
    @CurrentUser('id') userId: string,
    @CurrentUserRole() role: Role,
    @IdempotencyKey() idempotencyKey: string,
    @Body() dto: { qrToken: string; location?: { lat: number; lng: number } },
  ) {
    const scanType = role === 'CASHIER' ? ScanType.PICKUP : ScanType.PICKUP;
    return this.stateMachine.scanQr(orderId, scanType, { id: userId, role }, dto.qrToken, dto.location);
  }

  @Post(':orderId/deliver')
  @UseGuards(RolesGuard)
  @Roles('COURIER')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Courier delivery scan (scan #2) with optional PIN' })
  @ApiParam({ name: 'orderId', type: 'string' })
  async deliver(
    @CurrentBusinessId() businessId: string,
    @Param('orderId') orderId: string,
    @CurrentUser('id') userId: string,
    @CurrentUserRole() role: Role,
    @IdempotencyKey() idempotencyKey: string,
    @Body() dto: { qrToken?: string; pin?: string; collectedAmount?: number; location?: { lat: number; lng: number } },
  ) {
    // Validate QR or PIN
    const order = await this.ordersService.findById(businessId, orderId);
    if (dto.qrToken && order.qr_token !== dto.qrToken) {
      throw new ConflictException('Invalid QR code');
    }
    // PIN validation would be checked against customer's order PIN if implemented

    return this.stateMachine.scanQr(orderId, ScanType.DELIVERY, { id: userId, role }, dto.qrToken || '', dto.location);
  }

  // ============================================
  // PAYMENT
  // ============================================

  @Post(':orderId/pay')
  @UseGuards(RolesGuard)
  @Roles('CASHIER')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Process payment at counter' })
  @ApiParam({ name: 'orderId', type: 'string' })
  async pay(
    @CurrentBusinessId() businessId: string,
    @Param('orderId') orderId: string,
    @CurrentUser('id') userId: string,
    @CurrentUserRole() role: Role,
    @IdempotencyKey() idempotencyKey: string,
    @Body() dto: { paymentMethod: PaymentMethod; amountReceived: number },
  ) {
    return this.stateMachine.payAtCounter(orderId, { id: userId, role }, dto);
  }

  // ============================================
  // CANCELLATION
  // ============================================

  @Post(':orderId/cancel')
  @UseGuards(RolesGuard)
  @Roles('CASHIER', 'AGENT', 'OWNER')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Cancel order (cashier, agent, or owner)' })
  @ApiParam({ name: 'orderId', type: 'string' })
  async cancel(
    @CurrentBusinessId() businessId: string,
    @Param('orderId') orderId: string,
    @CurrentUser('id') userId: string,
    @CurrentUserRole() role: Role,
    @IdempotencyKey() idempotencyKey: string,
    @Body() dto: { reason: string },
  ) {
    return this.stateMachine.cancel(orderId, { id: userId, role }, dto.reason);
  }

  // ============================================
  // PDF TICKET GENERATION
  // ============================================

  @Post(':orderId/ticket/pdf')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Generate ticket PDF' })
  @ApiParam({ name: 'orderId', type: 'string' })
  async generateTicketPdf(
    @CurrentBusinessId() businessId: string,
    @Param('orderId') orderId: string,
  ) {
    const order = await this.ordersService.findById(businessId, orderId);
    const pdfUrl = await this.pdfService.generateTicketPdf({
      orderId: order.id,
      businessName: 'NEXORED Business',
      customerName: order.customer_name || undefined,
      customerPhone: order.customer_phone,
      items: order.items.map((oi: any) => ({
        name: oi.item?.name || 'Item',
        quantity: oi.quantity,
        unitPrice: oi.unit_price,
        totalPrice: oi.total_price,
        currency: oi.currency,
      })),
      finalPrice: order.final_price,
      currency: order.currency,
      qrToken: order.qr_token,
      createdAt: order.created_at,
      expiresAt: order.expires_at,
      deliveryType: order.delivery_type,
      deliveryAddress: order.delivery_address || undefined,
    });
    return { pdfUrl };
  }


}