import { ClearCacheMiddleware } from './clear-cache.middleware';

describe('ClearCacheMiddleware', () => {
  it('should be defined', () => {
    expect(new ClearCacheMiddleware()).toBeDefined();
  });
});
