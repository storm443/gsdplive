import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // ─── CORS ─────────────────────────────────────────────────
  const corsOrigins = process.env.CORS_ORIGINS?.split(',').map(o => o.trim()) || [
    'http://localhost:3000',
    'http://localhost:3001',
    'https://gsdp-new.vercel.app',
    'https://gsdp-new-ease.onrender.com'
  ];
  app.enableCors({
    origin: corsOrigins,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Authorization', 'Content-Type', 'x-api-key'],
    credentials: true,
  });

  // ─── Global Validation Pipe ───────────────────────────────
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );

  // ─── Global Prefix ───────────────────────────────────────
  app.setGlobalPrefix('api/v1', {
    exclude: ['api/docs', 'metrics', 'health'],
  });

  // ─── Swagger ──────────────────────────────────────────────
  const config = new DocumentBuilder()
    .setTitle('GSDP API')
    .setDescription(
      'Genomic + Clinical Risk Intelligence Platform — REST API',
    )
    .setVersion('1.0')
    .addBearerAuth()
    .addTag('Auth', 'Authentication & authorization')
    .addTag('Patients', 'Patient search & cohort management')
    .addTag('Ingestion', 'FHIR data ingestion')
    .addTag('Features', 'Clinical feature computation')
    .addTag('Risk', 'Risk inference & drivers')
    .addTag('Simulation', 'Prevention scenario simulation')
    .addTag('Knowledge Graph', 'Gene / disease knowledge graph')
    .addTag('Reporting', 'PDF report generation')
    .addTag('Monitoring', 'Data quality & model drift')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  // ─── Start ────────────────────────────────────────────────
  const port = process.env.PORT || 8000;
  await app.listen(port, '0.0.0.0');
  console.log(`🚀 GSDP API running on port ${port}`);
  console.log(`📚 Swagger docs at /api/docs`);
}
bootstrap();
