const request = require('supertest');
const app = require('../index');
test('should run', async () => { const res = await request(app).get('/'); expect(res.statusCode).toBe(200); });
