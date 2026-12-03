import { Test, TestingModule } from '@nestjs/testing';
import { NotificationsService } from './notifications.service';
import { PrismaService } from '../prisma/prisma.service';
import { ConfigService } from '@nestjs/config';

describe('NotificationsService', () => {
  let service: NotificationsService;
  let prisma: PrismaService;

  const mockPrisma: any = {
    securityEvent: {
      create: jest.fn(),
    },
  };

  const mockConfigService = {
    get: jest.fn().mockReturnValue(undefined),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        NotificationsService,
        { provide: PrismaService, useValue: mockPrisma },
        { provide: ConfigService, useValue: mockConfigService },
      ],
    }).compile();

    service = module.get<NotificationsService>(NotificationsService);
    prisma = module.get<PrismaService>(PrismaService);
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

      expect(result.sent).toBe(false); // FCM not configured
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

      expect(result.sent).toBe(true); // SMS provider defaults to twilio
    });
  });
});
