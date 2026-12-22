import { ApiBody } from '@nestjs/swagger';
import { z, type ZodType } from 'zod';

/** Lấy luôn schema zod làm tài liệu Swagger, khỏi viết 2 lần rồi bị lệch nhau */
export function ZodBody(schema: ZodType, example: Record<string, unknown>) {
  const jsonSchema = z.toJSONSchema(schema, { target: 'openapi-3.0', io: 'input' });
  return ApiBody({ schema: { ...jsonSchema, example } as object });
}
