import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class AuditMiddleware implements NestMiddleware {
  constructor(private prisma: PrismaService) {}

  use(req: Request, res: Response, next: NextFunction): void {
    const mutationMethods = ['POST', 'PUT', 'PATCH', 'DELETE'];
    if (!mutationMethods.includes(req.method)) {
      return next();
    }

    // Capture the original send to intercept response
    const originalSend = res.send.bind(res);

    res.send = (body: any) => {
      // Extract user info from JWT (set by passport)
      const user = (req as any).user;
      const orgId = user?.orgId || null;
      const userId = user?.userId || null;

      // Try to extract targetType and targetId from response
      let targetType: string | null = null;
      let targetId: string | null = null;

      try {
        const parsed = typeof body === 'string' ? JSON.parse(body) : body;
        if (parsed?.data) {
          // Attempt to guess target type from path
          const pathParts = req.path.split('/').filter(Boolean);
          targetType = pathParts[pathParts.length - 1] || null;
          targetId =
            parsed.data?.id ||
            parsed.data?.patientId ||
            parsed.data?.jobId ||
            null;
        }
      } catch {
        // ignore parse errors
      }

      // Write audit event asynchronously (fire-and-forget)
      this.prisma.auditEvent
        .create({
          data: {
            orgId,
            userId,
            action: `${req.method} ${req.path}`,
            targetType,
            targetId,
            metadataJson: {
              statusCode: res.statusCode,
              timestamp: new Date().toISOString(),
            },
          },
        })
        .catch((err) => {
          console.error('Audit write failed:', err.message);
        });

      return originalSend(body);
    };

    next();
  }
}
