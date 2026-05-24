import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { LoyaltyModule } from '../../src/modules/loyalty/loyalty.module';
import { DatabaseModule } from '../../src/database/database.module';
import { SharedKernelModule } from '../../src/shared/infrastructure/shared-kernel.module';

describe('Loyalty Module (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot({
          envFilePath: '.env.testing',
          isGlobal: true,
        }),
        DatabaseModule,
        SharedKernelModule.register('inmemory'),
        LoyaltyModule,
      ],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('POST /points/earn', () => {
    it('should earn points for a customer', async () => {
      const customerId = 'c-test-001';
      const response = await request(app.getHttpServer())
        .post('/points/earn')
        .send({
          customerId,
          points: 100,
          origin: 'ticket_purchase',
          expiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('success');
    });

    it('should reject earn points with invalid data', async () => {
      const response = await request(app.getHttpServer())
        .post('/points/earn')
        .send({
          customerId: 'c-test-002',
          points: 'invalid', // should be number
        });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });
  });

  describe('GET /customers/:id/points', () => {
    it('should get customer points balance', async () => {
      const customerId = 'c-test-003';

      // First, earn some points
      await request(app.getHttpServer())
        .post('/points/earn')
        .send({
          customerId,
          points: 50,
          origin: 'promotion',
        });

      // Then, get balance
      const response = await request(app.getHttpServer())
        .get(`/customers/${customerId}/points`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('balance');
      expect(response.body.data.balance).toBeGreaterThanOrEqual(0);
    });

    it('should return 400 for non-existent customer', async () => {
      const response = await request(app.getHttpServer())
        .get('/customers/non-existent-id/points');

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });
  });

  describe('POST /rewards', () => {
    it('should create a reward', async () => {
      const response = await request(app.getHttpServer())
        .post('/rewards')
        .send({
          code: 'REWARD-001',
          name: 'Free Movie Ticket',
          pointsCost: 100,
          isActive: true,
        });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('code', 'REWARD-001');
    });

    it('should reject duplicate reward code', async () => {
      const rewardData = {
        code: 'REWARD-DUP',
        name: 'Test Reward',
        pointsCost: 50,
        isActive: true,
      };

      // Create first reward
      await request(app.getHttpServer())
        .post('/rewards')
        .send(rewardData);

      // Try to create duplicate
      const response = await request(app.getHttpServer())
        .post('/rewards')
        .send(rewardData);

      // Depending on implementation, may return 400 or 409
      expect([400, 409, 500]).toContain(response.status);
    });

    it('should reject invalid reward data', async () => {
      const response = await request(app.getHttpServer())
        .post('/rewards')
        .send({
          code: 'REWARD-002',
          name: 'Test',
          pointsCost: 'invalid', // should be number
        });

      expect([400, 422]).toContain(response.status);
    });
  });

  describe('GET /rewards/:code', () => {
    it('should get reward by code', async () => {
      const rewardCode = 'REWARD-GET-001';

      // First, create a reward
      await request(app.getHttpServer())
        .post('/rewards')
        .send({
          code: rewardCode,
          name: 'Test Reward',
          pointsCost: 75,
          isActive: true,
        });

      // Then, get it
      const response = await request(app.getHttpServer())
        .get(`/rewards/${rewardCode}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('code', rewardCode);
    });

    it('should return 404 for non-existent reward', async () => {
      const response = await request(app.getHttpServer())
        .get('/rewards/NON-EXISTENT');

      expect(response.status).toBe(404);
      expect(response.body.success).toBe(false);
    });
  });

  describe('POST /redemptions', () => {
    it('should redeem a reward', async () => {
      const customerId = 'c-test-redeem-001';
      const rewardCode = 'REWARD-REDEEM-001';

      // Create customer with points
      await request(app.getHttpServer())
        .post('/points/earn')
        .send({
          customerId,
          points: 150,
          origin: 'ticket_purchase',
        });

      // Create reward
      await request(app.getHttpServer())
        .post('/rewards')
        .send({
          code: rewardCode,
          name: 'Premium Reward',
          pointsCost: 100,
          isActive: true,
        });

      // Redeem reward
      const response = await request(app.getHttpServer())
        .post('/redemptions')
        .send({
          customerId,
          rewardCode,
        });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data).toHaveProperty('success', true);
    });

    it('should reject redemption with insufficient points', async () => {
      const customerId = 'c-test-insufficient';
      const rewardCode = 'REWARD-EXPENSIVE';

      // Create customer with LOW points
      await request(app.getHttpServer())
        .post('/points/earn')
        .send({
          customerId,
          points: 10,
          origin: 'promotion',
        });

      // Create expensive reward
      await request(app.getHttpServer())
        .post('/rewards')
        .send({
          code: rewardCode,
          name: 'Expensive Reward',
          pointsCost: 500,
          isActive: true,
        });

      // Try to redeem (should fail)
      const response = await request(app.getHttpServer())
        .post('/redemptions')
        .send({
          customerId,
          rewardCode,
        });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });

    it('should reject redemption of inactive reward', async () => {
      const customerId = 'c-test-inactive-reward';
      const rewardCode = 'REWARD-INACTIVE';

      // Create customer with points
      await request(app.getHttpServer())
        .post('/points/earn')
        .send({
          customerId,
          points: 200,
          origin: 'ticket_purchase',
        });

      // Create inactive reward
      await request(app.getHttpServer())
        .post('/rewards')
        .send({
          code: rewardCode,
          name: 'Inactive Reward',
          pointsCost: 100,
          isActive: false,
        });

      // Try to redeem (should fail)
      const response = await request(app.getHttpServer())
        .post('/redemptions')
        .send({
          customerId,
          rewardCode,
        });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });

    it('should reject redemption with invalid data', async () => {
      const response = await request(app.getHttpServer())
        .post('/redemptions')
        .send({
          customerId: 'c-test-invalid',
          rewardCode: '', // empty code
        });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });
  });

  describe('End-to-end flow', () => {
    it('should complete full loyalty flow: earn -> check balance -> redeem', async () => {
      const customerId = 'c-test-e2e-full';
      const rewardCode = 'REWARD-E2E-FULL';

      // Step 1: Earn points
      const earnResponse = await request(app.getHttpServer())
        .post('/points/earn')
        .send({
          customerId,
          points: 200,
          origin: 'ticket_purchase',
        });
      expect(earnResponse.status).toBe(200);

      // Step 2: Check balance
      const balanceResponse = await request(app.getHttpServer())
        .get(`/customers/${customerId}/points`);
      expect(balanceResponse.status).toBe(200);
      expect(balanceResponse.body.data.balance).toBe(200);

      // Step 3: Create reward
      const createRewardResponse = await request(app.getHttpServer())
        .post('/rewards')
        .send({
          code: rewardCode,
          name: 'Full Test Reward',
          pointsCost: 150,
          isActive: true,
        });
      expect(createRewardResponse.status).toBe(200);

      // Step 4: Redeem
      const redeemResponse = await request(app.getHttpServer())
        .post('/redemptions')
        .send({
          customerId,
          rewardCode,
        });
      expect(redeemResponse.status).toBe(200);
      expect(redeemResponse.body.success).toBe(true);

      // Step 5: Verify balance is reduced
      const finalBalanceResponse = await request(app.getHttpServer())
        .get(`/customers/${customerId}/points`);
      expect(finalBalanceResponse.status).toBe(200);
      expect(finalBalanceResponse.body.data.balance).toBe(50); // 200 - 150
    });
  });
});
