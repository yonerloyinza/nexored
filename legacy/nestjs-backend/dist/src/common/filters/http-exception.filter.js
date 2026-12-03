"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var HttpExceptionFilter_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.HttpExceptionFilter = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const zod_1 = require("zod");
let HttpExceptionFilter = HttpExceptionFilter_1 = class HttpExceptionFilter {
    constructor() {
        this.logger = new common_1.Logger(HttpExceptionFilter_1.name);
    }
    catch(exception, host) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse();
        const request = ctx.getRequest();
        let status = common_1.HttpStatus.INTERNAL_SERVER_ERROR;
        let code = 'INTERNAL_ERROR';
        let message = 'Internal server error';
        let details;
        if (exception instanceof common_1.HttpException) {
            status = exception.getStatus();
            const res = exception.getResponse();
            if (typeof res === 'object' && res !== null) {
                code = res.code || exception.name.replace('Exception', '').toUpperCase();
                message = res.message || exception.message;
                details = res.details;
            }
            else {
                message = exception.message;
            }
        }
        else if (exception instanceof client_1.Prisma.PrismaClientKnownRequestError) {
            status = common_1.HttpStatus.CONFLICT;
            code = this.mapPrismaError(exception.code);
            message = this.getPrismaErrorMessage(exception);
        }
        else if (exception instanceof client_1.Prisma.PrismaClientValidationError) {
            status = common_1.HttpStatus.BAD_REQUEST;
            code = 'VALIDATION_ERROR';
            message = 'Invalid query parameters';
        }
        else if (exception instanceof zod_1.ZodError) {
            status = common_1.HttpStatus.UNPROCESSABLE_ENTITY;
            code = 'VALIDATION_ERROR';
            message = 'Validation failed';
            details = exception.flatten().fieldErrors;
        }
        else if (exception instanceof Error) {
            message = exception.message;
            this.logger.error(`Unhandled error: ${exception.message}`, exception.stack);
        }
        if (status === common_1.HttpStatus.UNAUTHORIZED || status === common_1.HttpStatus.FORBIDDEN) {
            this.logger.warn(`Security: ${code} - ${request.method} ${request.url} - IP: ${request.ip}`);
        }
        response.status(status).json({
            error: {
                code,
                message,
                ...(details && { details }),
            },
        });
    }
    mapPrismaError(code) {
        const map = {
            P2002: 'CONFLICT',
            P2003: 'NOT_FOUND',
            P2025: 'NOT_FOUND',
            P2000: 'VALIDATION_ERROR',
        };
        return map[code] || 'DATABASE_ERROR';
    }
    getPrismaErrorMessage(error) {
        switch (error.code) {
            case 'P2002':
                return 'A record with this value already exists';
            case 'P2003':
                return 'Referenced record does not exist';
            case 'P2025':
                return 'Record not found';
            default:
                return 'Database operation failed';
        }
    }
};
exports.HttpExceptionFilter = HttpExceptionFilter;
exports.HttpExceptionFilter = HttpExceptionFilter = HttpExceptionFilter_1 = __decorate([
    (0, common_1.Catch)()
], HttpExceptionFilter);
//# sourceMappingURL=http-exception.filter.js.map