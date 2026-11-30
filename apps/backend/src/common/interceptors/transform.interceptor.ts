import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface ApiResponse<T> {
  data: T;
  meta?: {
    cursor?: string | null;
    hasMore?: boolean;
  };
}

@Injectable()
export class TransformInterceptor<T> implements NestInterceptor<T, ApiResponse<T>> {
  intercept(context: ExecutionContext, next: CallHandler): Observable<ApiResponse<T>> {
    return next.handle().pipe(
      map((data) => {
        // If already formatted (has data property), return as-is
        if (data && typeof data === 'object' && 'data' in data && !('meta' in data && data.meta === undefined)) {
          return data as ApiResponse<T>;
        }

        // Handle paginated responses with cursor
        if (data && typeof data === 'object' && 'items' in data && 'nextCursor' in data) {
          return {
            data: data.items,
            meta: {
              cursor: data.nextCursor || null,
              hasMore: !!data.nextCursor,
            },
          };
        }

        return { data };
      }),
    );
  }
}