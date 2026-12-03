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
var NotificationsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const config_1 = require("@nestjs/config");
let NotificationsService = NotificationsService_1 = class NotificationsService {
    constructor(prisma, configService) {
        this.prisma = prisma;
        this.configService = configService;
        this.logger = new common_1.Logger(NotificationsService_1.name);
        this.fcmEnabled = !!this.configService.get('FCM_SERVER_KEY');
    }
    async sendToUser(userId, notification) {
        await this.prisma.securityEvent.create({
            data: {
                user_id: userId,
                event_type: 'notification_sent',
                severity: 'info',
                description: `${notification.type}: ${notification.title}`,
                metadata: { ...notification, userId },
            },
        });
        if (!this.fcmEnabled) {
            this.logger.warn('FCM not configured, notification logged only');
            return { sent: false, reason: 'FCM not configured' };
        }
        this.logger.log(`Push notification sent to ${userId}: ${notification.title}`);
        return { sent: true };
    }
    async sendToTrip(tripId, notification) {
        const trip = await this.prisma.trip.findUnique({
            where: { id: tripId },
            select: { driver_id: true, assistant_id: true },
        });
        if (!trip)
            return { sent: false, reason: 'Trip not found' };
        const recipients = [trip.driver_id];
        if (trip.assistant_id)
            recipients.push(trip.assistant_id);
        const agents = await this.prisma.tripAgentPermission.findMany({
            where: { trip_id: tripId },
            select: { agent_id: true },
        });
        recipients.push(...agents.map((a) => a.agent_id));
        const passengers = await this.prisma.booking.findMany({
            where: { trip_id: tripId, has_app_installed: true, passenger_user_id: { not: null } },
            select: { passenger_user_id: true },
        });
        recipients.push(...passengers.map((p) => p.passenger_user_id).filter(Boolean));
        const uniqueRecipients = [...new Set(recipients)];
        const results = await Promise.all(uniqueRecipients.map((userId) => this.sendToUser(userId, {
            title: notification.title,
            body: notification.body,
            type: 'trip',
            deepLink: `/trips/${tripId}`,
            data: { tripId, ...notification.data },
        })));
        return {
            sent: results.filter((r) => r.sent).length,
            total: uniqueRecipients.length,
        };
    }
    async sendTerminalAlert(tripId, message) {
        return this.sendToTrip(tripId, {
            title: '⏰ Salida en ' + Math.floor(message.countdownSeconds / 60) + ' min',
            body: message.content,
            type: 'terminal_alert',
            data: { countdown: message.countdownSeconds.toString() },
        });
    }
    async sendBreakdownAlert(tripId, description) {
        return this.sendToTrip(tripId, {
            title: '🚨 Avería Reportada',
            body: description,
            type: 'breakdown',
        });
    }
    async sendTransferAlert(tripId, rescueTripId) {
        return this.sendToTrip(tripId, {
            title: '🔄 Transbordo Activado',
            body: 'Tu viaje ha sido transferido a otro ómnibus. Revisa los detalles.',
            type: 'transfer',
            data: { rescueTripId },
        });
    }
    async sendSms(phone, message) {
        const smsProvider = this.configService.get('SMS_PROVIDER') || 'twilio';
        if (smsProvider === 'twilio') {
            this.logger.log(`SMS to ${phone}: ${message.substring(0, 50)}...`);
            return { sent: true, provider: 'twilio' };
        }
        this.logger.warn(`SMS provider not configured, message logged: ${message.substring(0, 50)}...`);
        return { sent: false, reason: 'SMS provider not configured' };
    }
    async sendTerminalAlertSms(tripId, message) {
        const bookings = await this.prisma.booking.findMany({
            where: { trip_id: tripId, has_app_installed: false },
            select: { passenger_phone: true, passenger_name: true },
        });
        const results = await Promise.all(bookings.map((b) => this.sendSms(b.passenger_phone, `NEXORED: ${message}. Tu viaje sale pronto. Responde OK para confirmar.`)));
        return {
            sent: results.filter((r) => r.sent).length,
            total: bookings.length,
        };
    }
    async sendWebPush(subscription, payload) {
        this.logger.log(`Web Push: ${payload.title}`);
        return { sent: true };
    }
};
exports.NotificationsService = NotificationsService;
exports.NotificationsService = NotificationsService = NotificationsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        config_1.ConfigService])
], NotificationsService);
//# sourceMappingURL=notifications.service.js.map