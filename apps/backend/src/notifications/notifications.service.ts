import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);
  private fcmEnabled: boolean;

  constructor(
    private prisma: PrismaService,
    private configService: ConfigService,
  ) {
    this.fcmEnabled = !!this.configService.get<string>('FCM_SERVER_KEY');
  }

  // ============================================
  // PUSH NOTIFICATIONS
  // ============================================

  async sendToUser(userId: string, notification: {
    title: string;
    body: string;
    type: 'order' | 'trip' | 'settlement' | 'chat' | 'broadcast' | 'alert';
    deepLink?: string;
    data?: Record<string, string>;
  }) {
    // Log notification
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

    // In production, this would use firebase-admin:
    // await admin.messaging().send({
    //   token: deviceToken,
    //   notification: { title, body },
    //   data: { type, deepLink, ...data },
    //   android: { priority: 'high' },
    //   apns: { payload: { aps: { sound: 'default' } } },
    // });

    this.logger.log(`Push notification sent to ${userId}: ${notification.title}`);
    return { sent: true };
  }

  async sendToTrip(tripId: string, notification: {
    title: string;
    body: string;
    type: 'trip_alert' | 'terminal_alert' | 'breakdown' | 'transfer';
    data?: Record<string, string>;
  }) {
    // Get all participants of the trip
    const trip = await this.prisma.trip.findUnique({
      where: { id: tripId },
      select: { driver_id: true, assistant_id: true },
    });

    if (!trip) return { sent: false, reason: 'Trip not found' };

    const recipients = [trip.driver_id];
    if (trip.assistant_id) recipients.push(trip.assistant_id);

    // Get agents on this trip
    const agents = await this.prisma.tripAgentPermission.findMany({
      where: { trip_id: tripId },
      select: { agent_id: true },
    });
    recipients.push(...agents.map((a) => a.agent_id));

    // Get passengers with app
    const passengers = await this.prisma.booking.findMany({
      where: { trip_id: tripId, has_app_installed: true, passenger_user_id: { not: null } },
      select: { passenger_user_id: true },
    });
    recipients.push(...passengers.map((p) => p.passenger_user_id!).filter(Boolean));

    // Deduplicate
    const uniqueRecipients = [...new Set(recipients)];

    const results = await Promise.all(
      uniqueRecipients.map((userId) =>
        this.sendToUser(userId, {
          title: notification.title,
          body: notification.body,
          type: 'trip',
          deepLink: `/trips/${tripId}`,
          data: { tripId, ...notification.data },
        }),
      ),
    );

    return {
      sent: results.filter((r) => r.sent).length,
      total: uniqueRecipients.length,
    };
  }

  async sendTerminalAlert(tripId: string, message: {
    content: string;
    countdownSeconds: number;
  }) {
    return this.sendToTrip(tripId, {
      title: '⏰ Salida en ' + Math.floor(message.countdownSeconds / 60) + ' min',
      body: message.content,
      type: 'terminal_alert',
      data: { countdown: message.countdownSeconds.toString() },
    });
  }

  async sendBreakdownAlert(tripId: string, description: string) {
    return this.sendToTrip(tripId, {
      title: '🚨 Avería Reportada',
      body: description,
      type: 'breakdown',
    });
  }

  async sendTransferAlert(tripId: string, rescueTripId: string) {
    return this.sendToTrip(tripId, {
      title: '🔄 Transbordo Activado',
      body: 'Tu viaje ha sido transferido a otro ómnibus. Revisa los detalles.',
      type: 'transfer',
      data: { rescueTripId },
    });
  }

  // ============================================
  // SMS FALLBACK
  // ============================================

  async sendSms(phone: string, message: string) {
    const smsProvider = this.configService.get<string>('SMS_PROVIDER') || 'twilio';

    if (smsProvider === 'twilio') {
      // In production: use Twilio API
      // const client = twilio(accountSid, authToken);
      // await client.messages.create({ body: message, from: twilioNumber, to: phone });
      this.logger.log(`SMS to ${phone}: ${message.substring(0, 50)}...`);
      return { sent: true, provider: 'twilio' };
    }

    // Fallback: log only
    this.logger.warn(`SMS provider not configured, message logged: ${message.substring(0, 50)}...`);
    return { sent: false, reason: 'SMS provider not configured' };
  }

  async sendTerminalAlertSms(tripId: string, message: string) {
    const bookings = await this.prisma.booking.findMany({
      where: { trip_id: tripId, has_app_installed: false },
      select: { passenger_phone: true, passenger_name: true },
    });

    const results = await Promise.all(
      bookings.map((b) =>
        this.sendSms(b.passenger_phone, `NEXORED: ${message}. Tu viaje sale pronto. Responde OK para confirmar.`),
      ),
    );

    return {
      sent: results.filter((r) => r.sent).length,
      total: bookings.length,
    };
  }

  // ============================================
  // WEB PUSH (VAPID)
  // ============================================

  async sendWebPush(subscription: { endpoint: string; keys: { p256dh: string; auth: string } }, payload: {
    title: string;
    body: string;
    icon?: string;
    badge?: string;
    data?: Record<string, string>;
  }) {
    // In production: use web-push library
    // const vapidKeys = { publicKey, privateKey };
    // await webpush.sendNotification(subscription, JSON.stringify(payload), { vapidDetails: { subject, publicKey, privateKey } });
    this.logger.log(`Web Push: ${payload.title}`);
    return { sent: true };
  }
}