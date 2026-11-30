"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrdersController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const pdf_service_1 = require("../pdf/pdf.service");
const orders_service_1 = require("./orders.service");
const order_state_machine_service_1 = require("./order-state-machine.service");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const business_scope_guard_1 = require("../common/guards/business-scope.guard");
const roles_guard_1 = require("../common/guards/roles.guard");
const roles_decorator_1 = require("../common/decorators/roles.decorator");
const decorators_1 = require("../common/decorators");
const client_1 = require("@prisma/client");
var ScanType;
(function (ScanType) {
    ScanType["PICKUP"] = "PICKUP";
    ScanType["DELIVERY"] = "DELIVERY";
})(ScanType || (ScanType = {}));
let OrdersController = class OrdersController {
    constructor(ordersService, stateMachine, pdfService) {
        this.ordersService = ordersService;
        this.stateMachine = stateMachine;
        this.pdfService = pdfService;
    }
    async create(businessId, user, role, idempotencyKey, dto) {
        const actor = role === 'AGENT' ? { id: user.id, role: client_1.Role.AGENT } : { id: user.id, role: client_1.Role.OWNER };
        return this.ordersService.create(businessId, actor, dto);
    }
    async list(businessId, userId, role, status, take, cursor) {
        const statusArray = Array.isArray(status) ? status : status ? [status] : undefined;
        return this.ordersService.findMany(businessId, {
            status: statusArray,
            role,
            userId,
            take,
            cursor,
        });
    }
    async getById(businessId, orderId) {
        return this.ordersService.findById(businessId, orderId);
    }
    async getEvents(businessId, orderId) {
        return this.ordersService.getEvents(businessId, orderId);
    }
    async scan(businessId, orderId, userId, role, idempotencyKey, dto) {
        const scanType = role === 'CASHIER' ? ScanType.PICKUP : ScanType.PICKUP;
        return this.stateMachine.scanQr(orderId, scanType, { id: userId, role }, dto.qrToken, dto.location);
    }
    async deliver(businessId, orderId, userId, role, idempotencyKey, dto) {
        const order = await this.ordersService.findById(businessId, orderId);
        if (dto.qrToken && order.qr_token !== dto.qrToken) {
            throw new common_1.ConflictException('Invalid QR code');
        }
        return this.stateMachine.scanQr(orderId, ScanType.DELIVERY, { id: userId, role }, dto.qrToken || '', dto.location);
    }
    async pay(businessId, orderId, userId, role, idempotencyKey, dto) {
        return this.stateMachine.payAtCounter(orderId, { id: userId, role }, dto);
    }
    async cancel(businessId, orderId, userId, role, idempotencyKey, dto) {
        return this.stateMachine.cancel(orderId, { id: userId, role }, dto.reason);
    }
    async generateTicketPdf(businessId, orderId) {
        const order = await this.ordersService.findById(businessId, orderId);
        const pdfUrl = await this.pdfService.generateTicketPdf({
            orderId: order.id,
            businessName: 'NEXORED Business',
            customerName: order.customer_name || undefined,
            customerPhone: order.customer_phone,
            items: order.items.map((oi) => ({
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
};
exports.OrdersController = OrdersController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('AGENT', 'OWNER'),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new order' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.CREATED }),
    __param(0, (0, decorators_1.CurrentBusinessId)()),
    __param(1, (0, decorators_1.CurrentUser)()),
    __param(2, (0, decorators_1.CurrentUserRole)()),
    __param(3, (0, decorators_1.IdempotencyKey)()),
    __param(4, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, String, String, Object]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'List orders with filters' }),
    (0, swagger_1.ApiQuery)({ name: 'status', required: false, isArray: true, enum: client_1.OrderStatus }),
    (0, swagger_1.ApiQuery)({ name: 'take', required: false, type: Number }),
    (0, swagger_1.ApiQuery)({ name: 'cursor', required: false, type: String }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, decorators_1.CurrentBusinessId)()),
    __param(1, (0, decorators_1.CurrentUser)('id')),
    __param(2, (0, decorators_1.CurrentUserRole)()),
    __param(3, (0, common_1.Query)('status')),
    __param(4, (0, common_1.Query)('take')),
    __param(5, (0, common_1.Query)('cursor')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, Object, Number, String]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "list", null);
__decorate([
    (0, common_1.Get)(':orderId'),
    (0, swagger_1.ApiOperation)({ summary: 'Get order by ID' }),
    (0, swagger_1.ApiParam)({ name: 'orderId', type: 'string' }),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, decorators_1.CurrentBusinessId)()),
    __param(1, (0, common_1.Param)('orderId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "getById", null);
__decorate([
    (0, common_1.Get)(':orderId/events'),
    (0, swagger_1.ApiOperation)({ summary: 'Get order events (timeline)' }),
    (0, swagger_1.ApiParam)({ name: 'orderId', type: 'string' }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, decorators_1.CurrentBusinessId)()),
    __param(1, (0, common_1.Param)('orderId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "getEvents", null);
__decorate([
    (0, common_1.Post)(':orderId/scan'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('CASHIER', 'COURIER'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Scan QR for pickup (cashier) or courier pickup (scan #1)' }),
    (0, swagger_1.ApiParam)({ name: 'orderId', type: 'string' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.OK }),
    __param(0, (0, decorators_1.CurrentBusinessId)()),
    __param(1, (0, common_1.Param)('orderId')),
    __param(2, (0, decorators_1.CurrentUser)('id')),
    __param(3, (0, decorators_1.CurrentUserRole)()),
    __param(4, (0, decorators_1.IdempotencyKey)()),
    __param(5, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String, String, Object]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "scan", null);
__decorate([
    (0, common_1.Post)(':orderId/deliver'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('COURIER'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Courier delivery scan (scan #2) with optional PIN' }),
    (0, swagger_1.ApiParam)({ name: 'orderId', type: 'string' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.OK }),
    __param(0, (0, decorators_1.CurrentBusinessId)()),
    __param(1, (0, common_1.Param)('orderId')),
    __param(2, (0, decorators_1.CurrentUser)('id')),
    __param(3, (0, decorators_1.CurrentUserRole)()),
    __param(4, (0, decorators_1.IdempotencyKey)()),
    __param(5, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String, String, Object]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "deliver", null);
__decorate([
    (0, common_1.Post)(':orderId/pay'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('CASHIER'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Process payment at counter' }),
    (0, swagger_1.ApiParam)({ name: 'orderId', type: 'string' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.OK }),
    __param(0, (0, decorators_1.CurrentBusinessId)()),
    __param(1, (0, common_1.Param)('orderId')),
    __param(2, (0, decorators_1.CurrentUser)('id')),
    __param(3, (0, decorators_1.CurrentUserRole)()),
    __param(4, (0, decorators_1.IdempotencyKey)()),
    __param(5, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String, String, Object]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "pay", null);
__decorate([
    (0, common_1.Post)(':orderId/cancel'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('CASHIER', 'AGENT', 'OWNER'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Cancel order (cashier, agent, or owner)' }),
    (0, swagger_1.ApiParam)({ name: 'orderId', type: 'string' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.OK }),
    __param(0, (0, decorators_1.CurrentBusinessId)()),
    __param(1, (0, common_1.Param)('orderId')),
    __param(2, (0, decorators_1.CurrentUser)('id')),
    __param(3, (0, decorators_1.CurrentUserRole)()),
    __param(4, (0, decorators_1.IdempotencyKey)()),
    __param(5, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String, String, Object]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "cancel", null);
__decorate([
    (0, common_1.Post)(':orderId/ticket/pdf'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Generate ticket PDF' }),
    (0, swagger_1.ApiParam)({ name: 'orderId', type: 'string' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.OK }),
    __param(0, (0, decorators_1.CurrentBusinessId)()),
    __param(1, (0, common_1.Param)('orderId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], OrdersController.prototype, "generateTicketPdf", null);
exports.OrdersController = OrdersController = __decorate([
    (0, swagger_1.ApiTags)('Orders'),
    (0, common_1.Controller)('businesses/:businessId/orders'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, business_scope_guard_1.BusinessScopeGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __metadata("design:paramtypes", [orders_service_1.OrdersService,
        order_state_machine_service_1.OrderStateMachine,
        pdf_service_1.PdfService])
], OrdersController);
//# sourceMappingURL=orders.controller.js.map