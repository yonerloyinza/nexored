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
exports.ParcelsController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const parcels_service_1 = require("./parcels.service");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const decorators_1 = require("../common/decorators");
let ParcelsController = class ParcelsController {
    constructor(parcelsService) {
        this.parcelsService = parcelsService;
    }
    async create(tripId, soldByUserId, dto) {
        return this.parcelsService.create(tripId, soldByUserId, dto);
    }
    async listOnTrip(tripId, status, take, cursor) {
        const statusArray = Array.isArray(status) ? status : status ? [status] : undefined;
        return this.parcelsService.findMany({ tripId, status: statusArray, take, cursor });
    }
    async track(trackingCode) {
        return this.parcelsService.findByTrackingCode(trackingCode);
    }
    async getById(parcelId) {
        return this.parcelsService.findById(parcelId);
    }
    async deliver(parcelId, userId, dto) {
        return this.parcelsService.markDelivered(parcelId, userId, dto);
    }
    async markPaid(parcelId, userId) {
        return this.parcelsService.markPaid(parcelId, userId);
    }
    async transfer(parcelId, userId, dto) {
        return this.parcelsService.transfer(parcelId, userId, dto.rescueTripId);
    }
};
exports.ParcelsController = ParcelsController;
__decorate([
    (0, common_1.Post)('trips/:tripId'),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, swagger_1.ApiOperation)({ summary: 'Register parcel on trip' }),
    (0, swagger_1.ApiParam)({ name: 'tripId', type: 'string' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.CREATED }),
    __param(0, (0, common_1.Param)('tripId')),
    __param(1, (0, decorators_1.CurrentUser)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], ParcelsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)('trips/:tripId'),
    (0, swagger_1.ApiOperation)({ summary: 'List parcels on trip' }),
    (0, swagger_1.ApiParam)({ name: 'tripId', type: 'string' }),
    (0, swagger_1.ApiQuery)({ name: 'status', required: false, isArray: true }),
    (0, swagger_1.ApiQuery)({ name: 'take', required: false, type: Number }),
    (0, swagger_1.ApiQuery)({ name: 'cursor', required: false, type: String }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('tripId')),
    __param(1, (0, common_1.Query)('status')),
    __param(2, (0, common_1.Query)('take')),
    __param(3, (0, common_1.Query)('cursor')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Number, String]),
    __metadata("design:returntype", Promise)
], ParcelsController.prototype, "listOnTrip", null);
__decorate([
    (0, common_1.Get)('track/:trackingCode'),
    (0, swagger_1.ApiOperation)({ summary: 'Track parcel (public)' }),
    (0, swagger_1.ApiParam)({ name: 'trackingCode', type: 'string' }),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('trackingCode')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ParcelsController.prototype, "track", null);
__decorate([
    (0, common_1.Get)(':parcelId'),
    (0, swagger_1.ApiOperation)({ summary: 'Get parcel by ID' }),
    (0, swagger_1.ApiParam)({ name: 'parcelId', type: 'string' }),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('parcelId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ParcelsController.prototype, "getById", null);
__decorate([
    (0, common_1.Post)(':parcelId/deliver'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Mark parcel delivered' }),
    (0, swagger_1.ApiParam)({ name: 'parcelId', type: 'string' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.OK }),
    __param(0, (0, common_1.Param)('parcelId')),
    __param(1, (0, decorators_1.CurrentUser)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], ParcelsController.prototype, "deliver", null);
__decorate([
    (0, common_1.Post)(':parcelId/pay'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Mark parcel paid' }),
    (0, swagger_1.ApiParam)({ name: 'parcelId', type: 'string' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.OK }),
    __param(0, (0, common_1.Param)('parcelId')),
    __param(1, (0, decorators_1.CurrentUser)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], ParcelsController.prototype, "markPaid", null);
__decorate([
    (0, common_1.Post)(':parcelId/transfer'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Transfer parcel to rescue trip' }),
    (0, swagger_1.ApiParam)({ name: 'parcelId', type: 'string' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.OK }),
    __param(0, (0, common_1.Param)('parcelId')),
    __param(1, (0, decorators_1.CurrentUser)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], ParcelsController.prototype, "transfer", null);
exports.ParcelsController = ParcelsController = __decorate([
    (0, swagger_1.ApiTags)('Parcels'),
    (0, common_1.Controller)('parcels'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __metadata("design:paramtypes", [parcels_service_1.ParcelsService])
], ParcelsController);
//# sourceMappingURL=parcels.controller.js.map