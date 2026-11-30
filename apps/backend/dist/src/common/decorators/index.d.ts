export declare const CurrentUser: (...dataOrPipes: ("id" | "email" | "phone" | "password_hash" | "full_name" | "avatar_url" | "is_active" | "avg_rating" | "total_reviews" | "created_at" | "updated_at" | import("@nestjs/common").PipeTransform<any, any> | import("@nestjs/common").Type<import("@nestjs/common").PipeTransform<any, any>> | undefined)[]) => ParameterDecorator;
export declare const CurrentBusinessId: (...dataOrPipes: unknown[]) => ParameterDecorator;
export declare const CurrentUserRole: (...dataOrPipes: unknown[]) => ParameterDecorator;
export declare const IdempotencyKey: (...dataOrPipes: unknown[]) => ParameterDecorator;
