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
Object.defineProperty(exports, "__esModule", { value: true });
exports.GpsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const ioredis_1 = require("ioredis");
const config_1 = require("@nestjs/config");
let GpsService = class GpsService {
    constructor(prisma, configService) {
        this.prisma = prisma;
        this.configService = configService;
        this.redis = new ioredis_1.Redis(this.configService.get('REDIS_URL') || 'redis://localhost:6380');
    }
    async updateLocation(tripId, driverId, lat, lng, speed) {
        const trip = await this.prisma.trip.findFirst({
            where: { id: tripId, driver_id: driverId },
        });
        if (!trip)
            throw new common_1.NotFoundException('Trip not found');
        await this.prisma.trip.update({
            where: { id: tripId },
            data: {
                current_lat: lat,
                current_lng: lng,
                last_gps_at: new Date(),
            },
        });
        await this.redis.geoadd('trip:locations', lng, lat, tripId);
        await this.redis.hset(`trip:${tripId}:gps`, 'lat', lat.toString(), 'lng', lng.toString(), 'speed', (speed || 0).toString(), 'updated_at', new Date().toISOString());
        return { success: true, tripId, lat, lng };
    }
    async getLocation(tripId) {
        const cached = await this.redis.hgetall(`trip:${tripId}:gps`);
        if (cached && cached.lat) {
            return {
                tripId,
                lat: parseFloat(cached.lat || "0"),
                lng: parseFloat(cached.lng || "0"),
                speed: parseFloat(cached.speed || '0'),
                updatedAt: cached.updated_at || new Date().toISOString(),
                source: 'redis',
            };
        }
        const trip = await this.prisma.trip.findUnique({
            where: { id: tripId },
            select: { current_lat: true, current_lng: true, last_gps_at: true },
        });
        if (!trip || !trip.current_lat) {
            throw new common_1.NotFoundException('No GPS data for trip');
        }
        return {
            tripId,
            lat: trip.current_lat,
            lng: trip.current_lng,
            speed: 0,
            updatedAt: trip.last_gps_at?.toISOString(),
            source: 'postgres',
        };
    }
    async getNearbyTrips(lat, lng, radiusKm = 50) {
        const tripIds = (await this.redis.georadius('trip:locations', lng, lat, radiusKm, 'km'));
        if (tripIds.length === 0)
            return [];
        const trips = await this.prisma.trip.findMany({
            where: { id: { in: tripIds }, status: 'IN_TRANSIT' },
            select: {
                id: true,
                origin_name: true,
                destination_name: true,
                driver_id: true,
                current_lat: true,
                current_lng: true,
                last_gps_at: true,
                vehicle: { select: { plate_number: true, model_name: true } },
            },
        });
        return trips;
    }
    async cleanupTripLocation(tripId) {
        await this.redis.zrem('trip:locations', tripId);
        await this.redis.del(`trip:${tripId}:gps`);
        return { success: true };
    }
};
exports.GpsService = GpsService;
exports.GpsService = GpsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        config_1.ConfigService])
], GpsService);
//# sourceMappingURL=gps.service.js.map