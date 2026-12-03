import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CopilotService {
  constructor(private prisma: PrismaService) {}

  // ============================================
  // LINK ASSISTANT TO TRIP
  // ============================================

  async linkAssistant(tripId: string, driverId: string, assistantId: string) {
    const trip = await this.prisma.trip.findFirst({
      where: { id: tripId, driver_id: driverId },
    });
    if (!trip) throw new NotFoundException('Trip not found or not owned by driver');

    const assistant = await this.prisma.user.findUnique({ where: { id: assistantId } });
    if (!assistant) throw new NotFoundException('Assistant not found');

    // Update trip with assistant
    const updated = await this.prisma.trip.update({
      where: { id: tripId },
      data: { assistant_id: assistantId },
    });

    // Log event
    await this.prisma.tripEvent.create({
      data: {
        trip_id: tripId,
        reported_by: driverId,
        event_type: 'assistant_linked',
        description: `Assistant ${assistant.full_name} linked to trip`,
      },
    });

    return updated;
  }

  async unlinkAssistant(tripId: string, driverId: string) {
    const trip = await this.prisma.trip.findFirst({
      where: { id: tripId, driver_id: driverId },
    });
    if (!trip) throw new NotFoundException('Trip not found or not owned by driver');

    await this.prisma.trip.update({
      where: { id: tripId },
      data: { assistant_id: null },
    });

    await this.prisma.tripEvent.create({
      data: {
        trip_id: tripId,
        reported_by: driverId,
        event_type: 'assistant_unlinked',
        description: 'Assistant unlinked from trip',
      },
    });

    return { message: 'Assistant unlinked' };
  }

  // ============================================
  // ASSISTANT PERMISSIONS
  // ============================================

  async getAssistantPermissions(tripId: string, assistantId: string) {
    const trip = await this.prisma.trip.findUnique({ where: { id: tripId } });
    if (!trip) throw new NotFoundException('Trip not found');
    if (trip.assistant_id !== assistantId) throw new ForbiddenException('Not the assistant for this trip');

    return {
      tripId,
      assistantId,
      permissions: [
        'check_in_passengers',
        'collect_payment',
        'register_parcels',
        'send_alerts',
        'send_chat_messages',
        'mark_boarding',
        'mark_alighting',
      ],
      restrictions: [
        'cannot_create_trip',
        'cannot_modify_route',
        'cannot_modify_commissions',
        'cannot_link_agents',
      ],
    };
  }

  // ============================================
  // KEYBOARD LOCK (Speed-based)
  // ============================================

  async checkKeyboardLock(tripId: string, speed: number) {
    const trip = await this.prisma.trip.findUnique({ where: { id: tripId } });
    if (!trip) throw new NotFoundException('Trip not found');

    const isLocked = speed > 10; // km/h

    return {
      tripId,
      speed,
      keyboardLocked: isLocked,
      allowedActions: isLocked
        ? ['voice_note', 'predefined_message', 'emergency_alert']
        : ['all'],
    };
  }
}