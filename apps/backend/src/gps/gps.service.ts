import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Redis } from 'ioredis';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class GpsService {
  private redis: Redis;

  constructor(
    private prisma: PrismaService,
    private configService: ConfigService,
  ) {
    this.redis = new Redis(this.configService.get<string>('REDIS_URL') || 'redis://localhost:6380');
  }

  // ============================================
  // GPS TRACKING
  // ============================================

  async updateLocation(tripId: string, driverId: string, lat: number, lng: number, speed?: number) {
    const trip = await this.prisma.trip.findFirst({
      where: { id: tripId, driver_id: driverId },
    });
    if (!trip) throw new NotFoundException('Trip not found');

    // Update PostgreSQL
    await this.prisma.trip.update({
      where: { id: tripId },
      data: {
        current_lat: lat,
        current_lng: lng,
        last_gps_at: new Date(),
      },
    });

    // Update Redis GEO for real-time queries
    await this.redis.geoadd('trip:locations', lng, lat, tripId);
    await this.redis.hset(`trip:${tripId}:gps`, 'lat', lat.toString(), 'lng', lng.toString(), 'speed', (speed || 0).toString(), 'updated_at', new Date().toISOString());

    return { success: true, tripId, lat, lng };
  }

  async getLocation(tripId: string) {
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

    // Fallback to PostgreSQL
    const trip = await this.prisma.trip.findUnique({
      where: { id: tripId },
      select: { current_lat: true, current_lng: true, last_gps_at: true },
    });

    if (!trip || !trip.current_lat) {
      throw new NotFoundException('No GPS data for trip');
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

  async getNearbyTrips(lat: number, lng: number, radiusKm: number = 50) {
    const tripIds = (await this.redis.georadius('trip:locations', lng, lat, radiusKm, 'km')) as any;
    if (tripIds.length === 0) return [];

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

  // ============================================
  // REDIS GEO CLEANUP
  // ============================================

  async cleanupTripLocation(tripId: string) {
    await this.redis.zrem('trip:locations', tripId);
    await this.redis.del(`trip:${tripId}:gps`);
    return { success: true };
  }
}