"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TripMessagesModule = void 0;
const common_1 = require("@nestjs/common");
const trip_messages_controller_1 = require("./trip-messages.controller");
const trip_messages_service_1 = require("./trip-messages.service");
const prisma_module_1 = require("../prisma/prisma.module");
const auth_module_1 = require("../auth/auth.module");
let TripMessagesModule = class TripMessagesModule {
};
exports.TripMessagesModule = TripMessagesModule;
exports.TripMessagesModule = TripMessagesModule = __decorate([
    (0, common_1.Module)({
        imports: [prisma_module_1.PrismaModule, auth_module_1.AuthModule],
        controllers: [trip_messages_controller_1.TripMessagesController, trip_messages_controller_1.TerminalAlertsController],
        providers: [trip_messages_service_1.TripMessagesService],
        exports: [trip_messages_service_1.TripMessagesService],
    })
], TripMessagesModule);
//# sourceMappingURL=trip-messages.module.js.map