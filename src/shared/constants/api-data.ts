import { ApiProperty } from '@nestjs/swagger';

export class ApiData {
  @ApiProperty()
  readonly TITLE: string = 'IntraDIPJ';
  @ApiProperty()
  readonly DESCRIPTION: string = '';
  @ApiProperty()
  readonly VERSION: string = '1.0.0';
  @ApiProperty()
  readonly AUTHOR: string = 'Bia Maxine';
  @ApiProperty()
  readonly GITHUB: string = 'https://biamaxine.github.io';
  @ApiProperty()
  readonly EAMIL: string = 'bianca.maxine.dev@gmail.com';

  private static instance?: ApiData;

  private constructor() {}

  static getInstance(): ApiData {
    if (!this.instance) this.instance = new ApiData();
    return this.instance;
  }
}

export const ApiDataInstance = ApiData.getInstance();
