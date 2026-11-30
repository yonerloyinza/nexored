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
exports.InsforgeService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
let InsforgeService = class InsforgeService {
    constructor(configService) {
        this.configService = configService;
    }
    onModuleInit() {
        this.config = {
            endpoint: this.configService.get('INSFORGE_ENDPOINT') || 'http://localhost:8080',
            apiKey: this.configService.get('INSFORGE_API_KEY') || '',
            projectId: this.configService.get('INSFORGE_PROJECT_ID') || '',
        };
        this.baseUrl = `${this.config.endpoint}/api/v1`;
    }
    getConfig() {
        return this.config;
    }
    getHeaders() {
        return {
            'Authorization': `Bearer ${this.config.apiKey}`,
            'Content-Type': 'application/json',
            'X-Project-ID': this.config.projectId,
        };
    }
    async request(method, path, data, options) {
        const url = `${this.baseUrl}${path}`;
        const response = await fetch(url, {
            method,
            headers: { ...this.getHeaders(), ...options?.headers },
            body: data ? JSON.stringify(data) : undefined,
        });
        if (!response.ok) {
            const error = await response.text();
            throw new Error(`Insforge API error: ${response.status} - ${error}`);
        }
        return response.json();
    }
    async healthCheck() {
        return this.request('GET', '/health');
    }
    async getProject() {
        return this.request('GET', `/projects/${this.config.projectId}`);
    }
};
exports.InsforgeService = InsforgeService;
exports.InsforgeService = InsforgeService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], InsforgeService);
//# sourceMappingURL=insforge.service.js.map