import { Module, MiddlewareConsumer, NestModule } from '@nestjs/common';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { BullModule } from '@nestjs/bullmq';
import { PrometheusModule } from '@willsoto/nestjs-prometheus';

// Infrastructure
import { AppConfigModule } from './config/config.module';
import { PrismaModule } from './prisma/prisma.module';

// Common
import { AuditMiddleware } from './common/middleware/audit.middleware';
import { LoggingInterceptor } from './common/interceptors/logging.interceptor';
import { ResponseInterceptor } from './common/interceptors/response.interceptor';

// Modules
import { AuthModule } from './modules/auth/auth.module';
import { PatientsModule } from './modules/patients/patients.module';
import { IngestionModule } from './modules/ingestion/ingestion.module';
import { FeaturesModule } from './modules/features/features.module';
import { RiskModule } from './modules/risk/risk.module';
import { SimulationModule } from './modules/simulation/simulation.module';
import { KnowledgeGraphModule } from './modules/knowledge-graph/knowledge-graph.module';
import { ReportingModule } from './modules/reporting/reporting.module';
import { MonitoringModule } from './modules/monitoring/monitoring.module';
import { PredictionModule } from './modules/prediction/prediction.module'; 
// Job Processors
import { FhirProcessor } from './jobs/fhir.processor';
import { FeaturesProcessor } from './jobs/features.processor';
import { ReportsProcessor } from './jobs/reports.processor';

@Module({
  imports: [
    // ─── Config ───────────────────────────────────────────
    AppConfigModule,

    // ─── Database ─────────────────────────────────────────
    PrismaModule,
    // ─── Rate Limiting ────────────────────────────────────
    ThrottlerModule.forRoot([
      {
        ttl: 60000,
        limit: 100,
      },
    ]),

    // ─── BullMQ (Redis-backed job queues) ────────────────
    BullModule.forRoot({
      connection: {
        host: process.env.REDIS_HOST || 'localhost',
        port: parseInt(process.env.REDIS_PORT || '6379', 10),
      },
    }),
    BullModule.registerQueue(
      { name: 'fhir-queue' },
      { name: 'features-queue' },
      { name: 'reports-queue' },
    ),

    // ─── Prometheus Metrics ─────────────────────────────
    PrometheusModule.register({
      defaultMetrics: { enabled: true },
    }),

    // ─── Feature Modules ────────────────────────────────
    AuthModule,
    PatientsModule,
    IngestionModule,
    FeaturesModule,
    RiskModule,
    SimulationModule,
    KnowledgeGraphModule,
    ReportingModule,
    MonitoringModule,
    PredictionModule,
  ],
  providers: [
    // ─── Global Guards ──────────────────────────────────
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },

    // ─── Global Interceptors ────────────────────────────
    {
      provide: APP_INTERCEPTOR,
      useClass: LoggingInterceptor,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: ResponseInterceptor,
    },

    // ─── Job Processors ─────────────────────────────────
    FhirProcessor,
    FeaturesProcessor,
    ReportsProcessor,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    // Apply audit middleware to all mutation routes
    consumer.apply(AuditMiddleware).forRoutes('*');
  }
}
