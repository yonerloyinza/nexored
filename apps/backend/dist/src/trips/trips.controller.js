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
exports.TripsController = void 0;
const openapi = require("@nestjs/swagger");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const trips_service_1 = require("./trips.service");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const decorators_1 = require("../common/decorators");
const client_1 = require("@prisma/client");
let TripsController = class TripsController {
    constructor(tripsService) {
        this.tripsService = tripsService;
    }
    async createVehicle(driverId, dto) {
        return this.tripsService.createVehicle(driverId, dto);
    }
    async getVehicles(driverId) {
        return this.tripsService.getVehicles(driverId);
    }
    async updateVehicle(driverId, vehicleId, dto) {
        return this.tripsService.updateVehicle(vehicleId, driverId, dto);
    }
    async createTrip(driverId, idempotencyKey, dto) {
        return this.tripsService.create(driverId, {
            ...dto,
            currency: dto.currency,
            agentPermissions: dto.agentPermissions?.map((ap) => ({
                ...ap,
                commType: ap.commType,
            })),
        });
    }
    async listTrips(driverId, status, fromDate, toDate, take, cursor) {
        const statusArray = Array.isArray(status) ? status : status ? [status] : undefined;
        return this.tripsService.findMany({
            driverId,
            status: statusArray,
            fromDate: fromDate ? new Date(fromDate) : undefined,
            toDate: toDate ? new Date(toDate) : undefined,
            take,
            cursor,
        });
    }
    async getTrip(tripId) {
        return this.tripsService.findById(tripId);
    }
    async startTrip(driverId, tripId) {
        return this.tripsService.startTrip(tripId, driverId);
    }
    async finishTrip(driverId, tripId) {
        return this.tripsService.finishTrip(tripId, driverId);
    }
    async reportBreakdown(driverId, tripId, dto) {
        return this.tripsService.reportBreakdown(tripId, driverId, dto.description, dto.lat, dto.lng);
    }
    async transferTrip(driverId, tripId, dto) {
        return this.tripsService.transferTrip(tripId, driverId, dto.rescueTripId, dto.reason);
    }
    async updateGps(driverId, tripId, dto) {
        return this.tripsService.updateGps(tripId, driverId, dto.lat, dto.lng);
    }
    async getCapacity(tripId) {
        return this.tripsService.getCapacity(tripId);
    }
    async addStop(driverId, tripId, dto) {
        return this.tripsService.addStop(tripId, driverId, dto);
    }
    async updateStop(driverId, tripId, stopId, dto) {
        return this.tripsService.updateStop(tripId, stopId, driverId, dto);
    }
    async removeStop(driverId, tripId, stopId) {
        return this.tripsService.removeStop(tripId, stopId, driverId);
    }
    async linkAgent(driverId, tripId, dto) {
        return this.tripsService.linkAgent(tripId, driverId, {
            ...dto,
            commType: dto.commType,
        });
    }
    async getTripAgents(tripId) {
        return this.tripsService.getTripAgents(tripId);
    }
    async unlinkAgent(driverId, tripId, agentId) {
        return this.tripsService.unlinkAgent(tripId, driverId, agentId);
    }
    async getAgentTrips(agentId, status, take, cursor) {
        const statusArray = Array.isArray(status) ? status : status ? [status] : undefined;
        return this.tripsService.findMany({
            agentId,
            status: statusArray,
            take,
            cursor,
        });
    }
};
exports.TripsController = TripsController;
__decorate([
    (0, common_1.Post)('vehicles'),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, swagger_1.ApiOperation)({ summary: 'Create a vehicle' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.CREATED }),
    __param(0, (0, decorators_1.CurrentUser)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], TripsController.prototype, "createVehicle", null);
__decorate([
    (0, common_1.Get)('vehicles'),
    (0, swagger_1.ApiOperation)({ summary: 'Get my vehicles' }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, decorators_1.CurrentUser)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TripsController.prototype, "getVehicles", null);
__decorate([
    (0, common_1.Patch)('vehicles/:vehicleId'),
    (0, swagger_1.ApiOperation)({ summary: 'Update vehicle' }),
    (0, swagger_1.ApiParam)({ name: 'vehicleId', type: 'string' }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, decorators_1.CurrentUser)('id')),
    __param(1, (0, common_1.Param)('vehicleId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], TripsController.prototype, "updateVehicle", null);
__decorate([
    (0, common_1.Post)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new trip' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.CREATED, type: Object }),
    __param(0, (0, decorators_1.CurrentUser)('id')),
    __param(1, (0, decorators_1.IdempotencyKey)()),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], TripsController.prototype, "createTrip", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'List trips with filters' }),
    (0, swagger_1.ApiQuery)({ name: 'status', required: false, isArray: true, enum: client_1.TripStatus }),
    (0, swagger_1.ApiQuery)({ name: 'fromDate', required: false, type: String }),
    (0, swagger_1.ApiQuery)({ name: 'toDate', required: false, type: String }),
    (0, swagger_1.ApiQuery)({ name: 'take', required: false, type: Number }),
    (0, swagger_1.ApiQuery)({ name: 'cursor', required: false, type: String }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, decorators_1.CurrentUser)('id')),
    __param(1, (0, common_1.Query)('status')),
    __param(2, (0, common_1.Query)('fromDate')),
    __param(3, (0, common_1.Query)('toDate')),
    __param(4, (0, common_1.Query)('take')),
    __param(5, (0, common_1.Query)('cursor')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, String, String, Number, String]),
    __metadata("design:returntype", Promise)
], TripsController.prototype, "listTrips", null);
__decorate([
    (0, common_1.Get)(':tripId'),
    (0, swagger_1.ApiOperation)({ summary: 'Get trip by ID' }),
    (0, swagger_1.ApiParam)({ name: 'tripId', type: 'string' }),
    openapi.ApiResponse({ status: 200, type: Object }),
    __param(0, (0, common_1.Param)('tripId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TripsController.prototype, "getTrip", null);
__decorate([
    (0, common_1.Post)(':tripId/start'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Start trip (status → in_transit)' }),
    (0, swagger_1.ApiParam)({ name: 'tripId', type: 'string' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.OK }),
    __param(0, (0, decorators_1.CurrentUser)('id')),
    __param(1, (0, common_1.Param)('tripId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], TripsController.prototype, "startTrip", null);
__decorate([
    (0, common_1.Post)(':tripId/finish'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Finish trip (status → finished)' }),
    (0, swagger_1.ApiParam)({ name: 'tripId', type: 'string' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.OK }),
    __param(0, (0, decorators_1.CurrentUser)('id')),
    __param(1, (0, common_1.Param)('tripId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], TripsController.prototype, "finishTrip", null);
__decorate([
    (0, common_1.Post)(':tripId/breakdown'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Report breakdown' }),
    (0, swagger_1.ApiParam)({ name: 'tripId', type: 'string' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.OK }),
    __param(0, (0, decorators_1.CurrentUser)('id')),
    __param(1, (0, common_1.Param)('tripId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], TripsController.prototype, "reportBreakdown", null);
__decorate([
    (0, common_1.Post)(':tripId/transfer'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Transfer trip to rescue vehicle' }),
    (0, swagger_1.ApiParam)({ name: 'tripId', type: 'string' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.OK, type: Object }),
    __param(0, (0, decorators_1.CurrentUser)('id')),
    __param(1, (0, common_1.Param)('tripId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], TripsController.prototype, "transferTrip", null);
__decorate([
    (0, common_1.Post)(':tripId/gps'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Update GPS location' }),
    (0, swagger_1.ApiParam)({ name: 'tripId', type: 'string' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.OK }),
    __param(0, (0, decorators_1.CurrentUser)('id')),
    __param(1, (0, common_1.Param)('tripId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], TripsController.prototype, "updateGps", null);
__decorate([
    (0, common_1.Get)(':tripId/capacity'),
    (0, swagger_1.ApiOperation)({ summary: 'Get real-time capacity' }),
    (0, swagger_1.ApiParam)({ name: 'tripId', type: 'string' }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, common_1.Param)('tripId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TripsController.prototype, "getCapacity", null);
__decorate([
    (0, common_1.Post)(':tripId/stops'),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, swagger_1.ApiOperation)({ summary: 'Add a stop to trip' }),
    (0, swagger_1.ApiParam)({ name: 'tripId', type: 'string' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.CREATED }),
    __param(0, (0, decorators_1.CurrentUser)('id')),
    __param(1, (0, common_1.Param)('tripId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], TripsController.prototype, "addStop", null);
__decorate([
    (0, common_1.Patch)(':tripId/stops/:stopId'),
    (0, swagger_1.ApiOperation)({ summary: 'Update a stop' }),
    (0, swagger_1.ApiParam)({ name: 'tripId', type: 'string' }),
    (0, swagger_1.ApiParam)({ name: 'stopId', type: 'string' }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, decorators_1.CurrentUser)('id')),
    __param(1, (0, common_1.Param)('tripId')),
    __param(2, (0, common_1.Param)('stopId')),
    __param(3, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, Object]),
    __metadata("design:returntype", Promise)
], TripsController.prototype, "updateStop", null);
__decorate([
    (0, common_1.Delete)(':tripId/stops/:stopId'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Remove a stop' }),
    (0, swagger_1.ApiParam)({ name: 'tripId', type: 'string' }),
    (0, swagger_1.ApiParam)({ name: 'stopId', type: 'string' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.OK }),
    __param(0, (0, decorators_1.CurrentUser)('id')),
    __param(1, (0, common_1.Param)('tripId')),
    __param(2, (0, common_1.Param)('stopId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], TripsController.prototype, "removeStop", null);
__decorate([
    (0, common_1.Post)(':tripId/agents'),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    (0, swagger_1.ApiOperation)({ summary: 'Link agent to trip' }),
    (0, swagger_1.ApiParam)({ name: 'tripId', type: 'string' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.CREATED }),
    __param(0, (0, decorators_1.CurrentUser)('id')),
    __param(1, (0, common_1.Param)('tripId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", Promise)
], TripsController.prototype, "linkAgent", null);
__decorate([
    (0, common_1.Get)(':tripId/agents'),
    (0, swagger_1.ApiOperation)({ summary: 'Get trip agents' }),
    (0, swagger_1.ApiParam)({ name: 'tripId', type: 'string' }),
    openapi.ApiResponse({ status: 200, type: [Object] }),
    __param(0, (0, common_1.Param)('tripId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TripsController.prototype, "getTripAgents", null);
__decorate([
    (0, common_1.Delete)(':tripId/agents/:agentId'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    (0, swagger_1.ApiOperation)({ summary: 'Unlink agent from trip' }),
    (0, swagger_1.ApiParam)({ name: 'tripId', type: 'string' }),
    (0, swagger_1.ApiParam)({ name: 'agentId', type: 'string' }),
    openapi.ApiResponse({ status: common_1.HttpStatus.OK }),
    __param(0, (0, decorators_1.CurrentUser)('id')),
    __param(1, (0, common_1.Param)('tripId')),
    __param(2, (0, common_1.Param)('agentId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], TripsController.prototype, "unlinkAgent", null);
__decorate([
    (0, common_1.Get)('agent/my-trips'),
    (0, swagger_1.ApiOperation)({ summary: 'Get agent trips (Torre de Control)' }),
    (0, swagger_1.ApiQuery)({ name: 'status', required: false, isArray: true, enum: client_1.TripStatus }),
    (0, swagger_1.ApiQuery)({ name: 'take', required: false, type: Number }),
    (0, swagger_1.ApiQuery)({ name: 'cursor', required: false, type: String }),
    openapi.ApiResponse({ status: 200 }),
    __param(0, (0, decorators_1.CurrentUser)('id')),
    __param(1, (0, common_1.Query)('status')),
    __param(2, (0, common_1.Query)('take')),
    __param(3, (0, common_1.Query)('cursor')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object, Number, String]),
    __metadata("design:returntype", Promise)
], TripsController.prototype, "getAgentTrips", null);
exports.TripsController = TripsController = __decorate([
    (0, swagger_1.ApiTags)('Trips'),
    (0, common_1.Controller)('trips'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __metadata("design:paramtypes", [trips_service_1.TripsService])
], TripsController);
//# sourceMappingURL=trips.controller.js.map