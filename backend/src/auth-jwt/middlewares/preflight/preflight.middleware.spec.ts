import { PreflightMiddleware } from './preflight.middleware';

describe('PreflightMiddleware', () => {
  it('should be defined', () => {
    expect(new PreflightMiddleware()).toBeDefined();
  });
});
