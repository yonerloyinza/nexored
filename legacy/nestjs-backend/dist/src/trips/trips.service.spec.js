"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const trips_service_1 = require("./trips.service");
const prisma_service_1 = require("../prisma/prisma.service");
describe('TripsService', () => {
    let service;
    let prisma;
    const mockPrisma = {
        trip: {
            create: jest.fn(),
            findUnique: jest.fn(),
            findMany: jest.fn(),
            update: jest.fn(),
            count: jest.fn(),
        },
        tripStop: {
            createMany: jest.fn(),
            delete: jest.fn(),
            update: jest.fn(),
        },
        tripEvent: {
            create: jest.fn(),
        },
        vehicle: {
            findFirst: jest.fn(),
            create: jest.fn(),
            findMany: jest.fn(),
            update: jest.fn(),
        },
        tripAgentPermission: {
            create: jest.fn(),
            createMany: jest.fn(),
            findMany: jest.fn(),
            findUnique: jest.fn(),
            delete: jest.fn(),
            deleteMany: jest.fn(),
            update: jest.fn(),
        },
        booking: {
            count: jest.fn(),
        },
        $transaction: jest.fn((cb) => cb(mockPrisma)),
    };
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            providers: [
                trips_service_1.TripsService,
                { provide: prisma_service_1.PrismaService, useValue: mockPrisma },
            ],
        }).compile();
        service = module.get(trips_service_1.TripsService);
        prisma = module.get(prisma_service_1.PrismaService);
    });
    afterEach(() => {
        jest.clearAllMocks();
    });
    describe('createVehicle', () => {
        it('should create a vehicle for a driver', async () => {
            const mockVehicle = { id: 'v1', driver_id: 'd1', plate_number: 'ABC123', total_capacity: 44 };
            mockPrisma.vehicle.create.mockResolvedValue(mockVehicle);
            const result = await service.createVehicle('d1', {
                plateNumber: 'ABC123',
                modelName: 'Yutong',
                totalCapacity: 44,
                hasAc: true,
            });
            expect(result).toEqual(mockVehicle);
            expect(mockPrisma.vehicle.create).toHaveBeenCalledWith({
                data: {
                    driver_id: 'd1',
                    plate_number: 'ABC123',
                    model_name: 'Yutong',
                    total_capacity: 44,
                    has_ac: true,
                    photo_url: undefined,
                },
            });
        });
    });
    describe('getCapacity', () => {
        it('should calculate capacity correctly', async () => {
            mockPrisma.trip.findUnique.mockResolvedValue({ total_capacity: 44 });
            mockPrisma.booking.count
                .mockResolvedValueOnce(10)
                .mockResolvedValueOnce(20)
                .mockResolvedValueOnce(2);
            const result = await service.getCapacity('trip1');
            expect(result).toEqual({
                total: 44,
                reserved: 10,
                boarded: 20,
                noShow: 2,
                available: 14,
                occupancyPercent: 68,
            });
        });
        it('should throw NotFoundException for non-existent trip', async () => {
            mockPrisma.trip.findUnique.mockResolvedValue(null);
            await expect(service.getCapacity('nonexistent')).rejects.toThrow('Trip not found');
        });
    });
    describe('startTrip', () => {
        it('should start a scheduled trip', async () => {
            mockPrisma.trip.findUnique.mockResolvedValue({
                id: 'trip1',
                driver_id: 'd1',
                status: 'SCHEDULED',
            });
            mockPrisma.trip.update.mockResolvedValue({ id: 'trip1', status: 'IN_TRANSIT' });
            mockPrisma.tripEvent.create.mockResolvedValue({});
            const result = await service.startTrip('trip1', 'd1');
            expect(result.status).toBe('IN_TRANSIT');
        });
        it('should throw ConflictException for non-scheduled trip', async () => {
            mockPrisma.trip.findUnique.mockResolvedValue({
                id: 'trip1',
                driver_id: 'd1',
                status: 'FINISHED',
            });
            await expect(service.startTrip('trip1', 'd1')).rejects.toThrow('Cannot start trip');
        });
    });
});
//# sourceMappingURL=trips.service.spec.js.map