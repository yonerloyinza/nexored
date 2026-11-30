"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AgentLandingModule = void 0;
const common_1 = require("@nestjs/common");
const agent_landing_controller_1 = require("./agent-landing.controller");
const agent_landing_service_1 = require("./agent-landing.service");
const prisma_module_1 = require("../prisma/prisma.module");
const auth_module_1 = require("../auth/auth.module");
let AgentLandingModule = class AgentLandingModule {
};
exports.AgentLandingModule = AgentLandingModule;
exports.AgentLandingModule = AgentLandingModule = __decorate([
    (0, common_1.Module)({
        imports: [prisma_module_1.PrismaModule, auth_module_1.AuthModule],
        controllers: [agent_landing_controller_1.AgentLandingController],
        providers: [agent_landing_service_1.AgentLandingService],
        exports: [agent_landing_service_1.AgentLandingService],
    })
], AgentLandingModule);
//# sourceMappingURL=agent-landing.module.js.map