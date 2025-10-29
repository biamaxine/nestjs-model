import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

import { AppModule } from './app.module';
import { ApiDataInstance } from './shared/constants/api-data';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle(ApiDataInstance.TITLE)
    .setDescription(ApiDataInstance.DESCRIPTION)
    .setVersion(ApiDataInstance.VERSION)
    .setContact(
      ApiDataInstance.AUTHOR,
      ApiDataInstance.GITHUB,
      ApiDataInstance.EAMIL,
    )
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, documentFactory);

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap().catch(console.error);
