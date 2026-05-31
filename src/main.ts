const dotenv = require('dotenv');

const env = process.env.APP_ENV ?? 'local';
const envByMode: Record<string, string[]> = {
  local: ['.env.local.local', '.env.local', '.env'],
  testing: ['.env.testing.local', '.env.testing', '.env'],
  production: ['.env.production.local', '.env.production', '.env'],
};

for (const envFilePath of envByMode[env] ?? ['.env']) {
  dotenv.config({ path: envFilePath, override: false });
}

if (process.env.NEW_RELIC_LICENSE_KEY) {
  require('newrelic');
}

const { NestFactory } = require('@nestjs/core');
const { AppModule } = require('./app.module');
const { DocumentBuilder, SwaggerModule } = require('@nestjs/swagger');

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: true,
    credentials: true,
  });

  const config = new DocumentBuilder()
    .setTitle('CinePacho API')
    .setDescription('API para la gestión de una aplicación de cine - monolito modular')
    .setVersion('1.0')
    .addTag('CinePacho')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document);
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
