import { z } from 'zod';
import { HttpError } from '../shared/http.ts';
import { nearSchema, type Near } from './schemas.ts';
const addressNotFoundSchema = z.object({ near: nearSchema.nullable() });
export function nearFrom(error: unknown): Near | null {
    if (!(error instanceof HttpError) || error.status !== 422)
        return null;
    const parsed = addressNotFoundSchema.safeParse(error.body);
    return parsed.success ? parsed.data.near : null;
}
