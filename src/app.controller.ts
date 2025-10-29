import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { ApiData, ApiDataInstance } from './shared/constants/api-data';
import { ApiOkResponse } from '@nestjs/swagger';

@Controller()
export class AppController {
  constructor(private readonly service: AppService) {}

  @Get()
  @ApiOkResponse({
    description: 'Api Home',
    type: ApiData,
    example: ApiDataInstance,
  })
  READ(): ApiData {
    return this.service.read();
  }
}
