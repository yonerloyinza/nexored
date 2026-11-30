"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const parcels_service_1 = require("./parcels.service");
const prisma_service_1 = require("../prisma/prisma.service");
describe('ParcelsService', () => {
    let service;
    let prisma;
    const mockPrisma = {
        parcel: {
            create: jest.fn(),
            findUnique: jest.fn(),
            findMany: jest.fn(),
            update: jest.fn(),
            count: jest.fn(),
        },
        trip: {
            findUnique: jest.fn(),
        },
        $transaction: jest.fn((cb) => cb(mockPrisma)),
    };
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            providers: [
                parcels_service_1.ParcelsService,
                { provide: prisma_service_1.PrismaService, useValue: mockPrisma },
            ],
        }).compile();
        service = module.get(parcels_service_1.ParcelsService);
        prisma = module.get(prisma_service_1.PrismaService);
    });
    afterEach(() => {
        jest.clearAllMocks();
    });
    describe('create', () => {
        it('should create a parcel for a trip', async () => {
            mockPrisma.trip.findUnique.mockResolvedValue({
                id: 'trip1',
                origin_name: 'Holguin',
                destination_name: 'Habana',
                departure_time: new Date(),
            });
            const mockParcel = { id: 'p1', tracking_code: 'ABC12345', status: 'in_custody' };
            mockPrisma.parcel.create.mockResolvedValue(mockParcel);
            const result = await service.create('trip1', 'user1', {
                senderName: 'Juan',
                senderPhone: '+5351234567',
                receiverName: 'Pedro',
                receiverPhone: '+5352345678',
                description: 'Caja de ropa',
                feeAmount: 50000,
            });
            expect(result).toEqual(mockParcel);
            expect(mockPrisma.parcel.create).toHaveBeenCalled();
        });
        it('should throw NotFoundException for non-existent trip', async () => {
            mockPrisma.trip.findUnique.mockResolvedValue(null);
            await expect(service.create('trip1', 'user1', {
                senderName: 'Juan',
                senderPhone: '+5351234567',
                receiverName: 'Pedro',
                receiverPhone: '+5352345678',
                description: 'Caja de ropa',
                feeAmount: 50000,
            })).rejects.toThrow('Trip not found');
        });
    });
    describe('findById', () => {
        it('should return parcel by ID', async () => {
            const mockParcel = { id: 'p1', tracking_code: 'ABC12345' };
            mockPrisma.parcel.findUnique.mockResolvedValue(mockParcel);
            const result = await service.findById('p1');
            expect(result).toEqual(mockParcel);
        });
        it('should throw NotFoundException for non-existent parcel', async () => {
            mockPrisma.parcel.findUnique.mockResolvedValue(null);
            await expect(service.findById('nonexistent')).rejects.toThrow('Parcel not found');
        });
    });
    describe('markDelivered', () => {
        it('should mark parcel as delivered', async () => {
            mockPrisma.parcel.findUnique.mockResolvedValue({
                id: 'p1',
                status: 'in_custody',
            });
            mockPrisma.parcel.update.mockResolvedValue({ id: 'p1', status: 'delivered' });
            const result = await service.markDelivered('p1', 'user1');
            expect(result.status).toBe('delivered');
        });
        it('should throw ConflictException for already delivered parcel', async () => {
            mockPrisma.parcel.findUnique.mockResolvedValue({
                id: 'p1',
                status: 'delivered',
            });
            await expect(service.markDelivered('p1', 'user1')).rejects.toThrow('Parcel already delivered');
        });
    });
    describe('markPaid', () => {
        it('should mark parcel as paid', async () => {
            mockPrisma.parcel.findUnique.mockResolvedValue({
                id: 'p1',
                is_paid: false,
            });
            mockPrisma.parcel.update.mockResolvedValue({ id: 'p1', is_paid: true });
            const result = await service.markPaid('p1', 'user1');
            expect(result.is_paid).toBe(true);
        });
        it('should throw ConflictException for already paid parcel', async () => {
            mockPrisma.parcel.findUnique.mockResolvedValue({
                id: 'p1',
                is_paid: true,
            });
            await expect(service.markPaid('p1', 'user1')).rejects.toThrow('Parcel already paid');
        });
    });
});
//# sourceMappingURL=parcels.service.spec.js.map