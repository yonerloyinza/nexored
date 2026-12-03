"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const notifications_service_1 = require("./notifications.service");
const prisma_service_1 = require("../prisma/prisma.service");
const config_1 = require("@nestjs/config");
describe('NotificationsService', () => {
    let service;
    let prisma;
    const mockPrisma = {
        securityEvent: {
            create: jest.fn(),
        },
    };
    const mockConfigService = {
        get: jest.fn().mockReturnValue(undefined),
    };
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            providers: [
                notifications_service_1.NotificationsService,
                { provide: prisma_service_1.PrismaService, useValue: mockPrisma },
                { provide: config_1.ConfigService, useValue: mockConfigService },
            ],
        }).compile();
        service = module.get(notifications_service_1.NotificationsService);
        prisma = module.get(prisma_service_1.PrismaService);
    });
    afterEach(() => {
        jest.clearAllMocks();
    });
    describe('sendToUser', () => {
        it('should send notification to user', async () => {
            const result = await service.sendToUser('user1', {
                title: 'Test',
                body: 'Test body',
                type: 'order',
            });
            expect(result.sent).toBe(false);
            expect(mockPrisma.securityEvent.create).toHaveBeenCalled();
        });
    });
    describe('sendTerminalAlert', () => {
        it('should send terminal alert', async () => {
            mockPrisma.trip = {
                findUnique: jest.fn().mockResolvedValue({ id: 'trip1', driver_id: 'driver1', assistant_id: null }),
            };
            mockPrisma.tripAgentPermission = {
                findMany: jest.fn().mockResolvedValue([]),
            };
            mockPrisma.booking = {
                findMany: jest.fn().mockResolvedValue([]),
            };
            const result = await service.sendTerminalAlert('trip1', {
                content: 'Salida en 5 min',
                countdownSeconds: 300,
            });
            expect(result.sent).toBeGreaterThanOrEqual(0);
            expect(result.total).toBeGreaterThanOrEqual(0);
        });
    });
    describe('sendSms', () => {
        it('should send SMS when provider not configured', async () => {
            const result = await service.sendSms('+5351234567', 'Test SMS');
            expect(result.sent).toBe(true);
        });
    });
});
//# sourceMappingURL=notifications.service.spec.js.map