"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const bookings_service_1 = require("./bookings.service");
const prisma_service_1 = require("../prisma/prisma.service");
describe('BookingsService', () => {
    let service;
    let prisma;
    const mockPrisma = {
        trip: {
            findUnique: jest.fn(),
        },
        booking: {
            create: jest.fn(),
            findUnique: jest.fn(),
            findMany: jest.fn(),
            update: jest.fn(),
            count: jest.fn(),
        },
        $transaction: jest.fn((cb) => cb(mockPrisma)),
    };
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            providers: [
                bookings_service_1.BookingsService,
                { provide: prisma_service_1.PrismaService, useValue: mockPrisma },
            ],
        }).compile();
        service = module.get(bookings_service_1.BookingsService);
        prisma = module.get(prisma_service_1.PrismaService);
    });
    afterEach(() => {
        jest.clearAllMocks();
    });
    describe('create', () => {
        it('should create a booking when capacity is available', async () => {
            mockPrisma.trip.findUnique.mockResolvedValue({
                id: 'trip1',
                total_capacity: 44,
                status: 'SCHEDULED',
                base_price: 120000,
            });
            mockPrisma.booking.count
                .mockResolvedValueOnce(10)
                .mockResolvedValueOnce(5);
            const mockBooking = { id: 'b1', ticket_code: 'ABC12345', status: 'RESERVED' };
            mockPrisma.booking.create.mockResolvedValue(mockBooking);
            const result = await service.create('trip1', 'agent1', {
                passengerName: 'Juan Pérez',
                passengerPhone: '+5351234567',
                agreedPrice: 120000,
            });
            expect(result).toEqual(mockBooking);
            expect(mockPrisma.booking.create).toHaveBeenCalled();
        });
        it('should throw ConflictException when no capacity', async () => {
            mockPrisma.trip.findUnique.mockResolvedValue({
                id: 'trip1',
                total_capacity: 44,
                status: 'SCHEDULED',
                base_price: 120000,
            });
            mockPrisma.booking.count
                .mockResolvedValueOnce(22)
                .mockResolvedValueOnce(22);
            await expect(service.create('trip1', 'agent1', {
                passengerName: 'Juan Pérez',
                passengerPhone: '+5351234567',
                agreedPrice: 120000,
            })).rejects.toThrow('No capacity available');
        });
        it('should throw ConflictException when trip is not open', async () => {
            mockPrisma.trip.findUnique.mockResolvedValue({
                id: 'trip1',
                total_capacity: 44,
                status: 'FINISHED',
                base_price: 120000,
            });
            await expect(service.create('trip1', 'agent1', {
                passengerName: 'Juan Pérez',
                passengerPhone: '+5351234567',
                agreedPrice: 120000,
            })).rejects.toThrow('Trip is not open for bookings');
        });
    });
    describe('board', () => {
        it('should board a reserved booking', async () => {
            mockPrisma.booking.findUnique.mockResolvedValue({
                id: 'b1',
                status: 'RESERVED',
                agreed_price: 120000,
            });
            mockPrisma.booking.update.mockResolvedValue({ id: 'b1', status: 'BOARDED' });
            const result = await service.board('b1', 'cashier1', { collectedAmount: 120000 });
            expect(result.status).toBe('BOARDED');
        });
        it('should throw ConflictException for non-reserved booking', async () => {
            mockPrisma.booking.findUnique.mockResolvedValue({
                id: 'b1',
                status: 'BOARDED',
                agreed_price: 120000,
            });
            await expect(service.board('b1', 'cashier1', { collectedAmount: 120000 })).rejects.toThrow('Cannot board booking');
        });
        it('should throw ConflictException for wrong amount', async () => {
            mockPrisma.booking.findUnique.mockResolvedValue({
                id: 'b1',
                status: 'RESERVED',
                agreed_price: 120000,
            });
            await expect(service.board('b1', 'cashier1', { collectedAmount: 100000 })).rejects.toThrow('Collected amount does not match');
        });
    });
    describe('getCapacity', () => {
        it('should calculate capacity correctly', async () => {
            mockPrisma.trip.findUnique.mockResolvedValue({ total_capacity: 44 });
            mockPrisma.booking.count
                .mockResolvedValueOnce(10)
                .mockResolvedValueOnce(20)
                .mockResolvedValueOnce(2)
                .mockResolvedValueOnce(1);
            const result = await service.getCapacity('trip1');
            expect(result).toEqual({
                total: 44,
                reserved: 10,
                boarded: 20,
                noShow: 2,
                cancelled: 1,
                available: 14,
                occupancyPercent: 68,
            });
        });
    });
});
//# sourceMappingURL=bookings.service.spec.js.map