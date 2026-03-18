import { Injectable } from '@nestjs/common';
import { ConfigService as NestConfigService } from '@nestjs/config';

@Injectable()
export class AppConfigService {
  constructor(private configService: NestConfigService) {}

  get databaseUrl(): string {
    return this.configService.getOrThrow<string>('DATABASE_URL');
  }

  get redisHost(): string {
    return this.configService.get<string>('REDIS_HOST', 'localhost');
  }

  get redisPort(): number {
    return this.configService.get<number>('REDIS_PORT', 6379);
  }

  get neo4jUri(): string {
    return this.configService.get<string>('NEO4J_URI', 'bolt://localhost:7687');
  }

  get neo4jUser(): string {
    return this.configService.get<string>('NEO4J_USER', 'neo4j');
  }

  get neo4jPassword(): string {
    return this.configService.get<string>('NEO4J_PASSWORD', 'gsdp_secret');
  }

  get minioEndpoint(): string {
    return this.configService.get<string>(
      'MINIO_ENDPOINT',
      'http://localhost:9000',
    );
  }

  get minioAccessKey(): string {
    return this.configService.get<string>('MINIO_ACCESS_KEY', 'gsdp');
  }

  get minioSecretKey(): string {
    return this.configService.get<string>('MINIO_SECRET_KEY', 'gsdp_secret');
  }

  get minioBucket(): string {
    return this.configService.get<string>('MINIO_BUCKET', 'gsdp-reports');
  }

  get jwtSecret(): string {
    return this.configService.getOrThrow<string>('JWT_SECRET');
  }

  get jwtExpiration(): string {
    return this.configService.get<string>('JWT_EXPIRATION', '8h');
  }

  get port(): number {
    return this.configService.get<number>('PORT', 8000);
  }

  get nodeEnv(): string {
    return this.configService.get<string>('NODE_ENV', 'development');
  }

  get corsOrigins(): string[] {
    const origins = this.configService.get<string>(
      'CORS_ORIGINS',
      'http://localhost:3000',
    );
    return origins.split(',').map((o) => o.trim());
  }
}
