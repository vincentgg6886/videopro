---
name: API Conventions
description: REST API design patterns, Route Handler structure, and Server Actions conventions for VideoPro
---

# API Conventions

## Route Handlers (src/app/api/)

Structure every Route Handler consistently:

```typescript
// src/app/api/videos/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from '@/lib/auth'
import { videoService } from '@/server/services/video-service'
import { createVideoSchema } from '@/server/validators/video'

export async function POST(req: NextRequest) {
  // 1. Auth check
  const session = await getServerSession()
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  // 2. Input validation with Zod
  const body = await req.json()
  const parsed = createVideoSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Validation failed', details: parsed.error.flatten() },
      { status: 400 }
    )
  }

  // 3. Business logic via service layer
  const result = await videoService.create(parsed.data, session.user.id)

  // 4. Result pattern response
  if (result.error) {
    return NextResponse.json({ error: result.error }, { status: result.status })
  }

  return NextResponse.json({ data: result.data }, { status: 201 })
}
```

## Server Actions (src/server/actions/)

Prefer Server Actions over Route Handlers for mutations triggered by forms or UI:

```typescript
'use server'

import { getServerSession } from '@/lib/auth'
import { videoService } from '@/server/services/video-service'
import { updateVideoSchema } from '@/server/validators/video'
import { revalidatePath } from 'next/cache'

export async function updateVideo(formData: FormData) {
  const session = await getServerSession()
  if (!session) throw new Error('Unauthorized')

  const parsed = updateVideoSchema.safeParse(Object.fromEntries(formData))
  if (!parsed.success) {
    return { error: parsed.error.flatten().fieldErrors }
  }

  const result = await videoService.update(parsed.data, session.user.id)
  if (result.error) return { error: result.error }

  revalidatePath('/dashboard/videos')
  return { data: result.data }
}
```

## Service Layer (src/server/services/)

All business logic lives here. Services return Result objects, never throw for expected errors:

```typescript
type Result<T> = { data: T; error?: never } | { data?: never; error: string; status: number }

class VideoService {
  async create(input: CreateVideoInput, userId: string): Promise<Result<Video>> {
    const existing = await db.video.findFirst({ where: { title: input.title, userId } })
    if (existing) {
      return { error: 'Video with this title already exists', status: 409 }
    }
    const video = await db.video.create({ data: { ...input, userId } })
    return { data: video }
  }
}
```

## Response Format

All API responses follow this shape:

```typescript
// Success
{ "data": { ... } }

// Error
{ "error": "Human-readable message", "details": { ... } }  // details optional
```

## Pagination

Use cursor-based pagination for lists:

```typescript
// Request: GET /api/videos?cursor=abc123&limit=20
// Response:
{
  "data": [...],
  "nextCursor": "def456" | null
}
```
