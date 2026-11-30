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
exports.CopilotService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let CopilotService = class CopilotService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async linkAssistant(tripId, driverId, assistantId) {
        const trip = await this.prisma.trip.findFirst({
            where: { id: tripId, driver_id: driverId },
        });
        if (!trip)
            throw new common_1.NotFoundException('Trip not found or not owned by driver');
        const assistant = await this.prisma.user.findUnique({ where: { id: assistantId } });
        if (!assistant)
            throw new common_1.NotFoundException('Assistant not found');
        const updated = await this.prisma.trip.update({
            where: { id: tripId },
            data: { assistant_id: assistantId },
        });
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
    async unlinkAssistant(tripId, driverId) {
        const trip = await this.prisma.trip.findFirst({
            where: { id: tripId, driver_id: driverId },
        });
        if (!trip)
            throw new common_1.NotFoundException('Trip not found or not owned by driver');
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
    async getAssistantPermissions(tripId, assistantId) {
        const trip = await this.prisma.trip.findUnique({ where: { id: tripId } });
        if (!trip)
            throw new common_1.NotFoundException('Trip not found');
        if (trip.assistant_id !== assistantId)
            throw new common_1.ForbiddenException('Not the assistant for this trip');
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
    async checkKeyboardLock(tripId, speed) {
        const trip = await this.prisma.trip.findUnique({ where: { id: tripId } });
        if (!trip)
            throw new common_1.NotFoundException('Trip not found');
        const isLocked = speed > 10;
        return {
            tripId,
            speed,
            keyboardLocked: isLocked,
            allowedActions: isLocked
                ? ['voice_note', 'predefined_message', 'emergency_alert']
                : ['all'],
        };
    }
};
exports.CopilotService = CopilotService;
exports.CopilotService = CopilotService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CopilotService);
//# sourceMappingURL=copilot.service.js.map