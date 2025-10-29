import { Injectable } from '@nestjs/common';
import { ApiData, ApiDataInstance } from './shared/constants/api-data';

@Injectable()
export class AppService {
  read(): ApiData {
    return ApiDataInstance;
  }
}
