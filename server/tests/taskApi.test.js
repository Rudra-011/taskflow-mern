const path = require('node:path');

process.env.NODE_ENV = 'test';

require('dotenv').config({
  path: path.resolve(__dirname, '../.env'),
  quiet: true,
});

const mongoose = require('mongoose');
const request = require('supertest');

const app = require('../src/app');
const Task = require('../src/models/Task');

const {
  connectDB,
  disconnectDB,
} = require('../src/config/db');

jest.setTimeout(90000);

// Unique identifier for each test run
const runId = `__task_api_${Date.now()}_${Math.random()
  .toString(36)
  .slice(2)}__`;

const title = (name) => `${runId} ${name}`;

const escapedRunId = runId.replace(
  /[.*+?^${}()|[\]\\]/g,
  '\\$&'
);

let connectedToTestDatabase = false;

// Extract database name safely
function databaseName(uri) {
  try {
    return decodeURIComponent(
      new URL(uri).pathname.replace(/^\//, '').split('/')[0]
    );
  } catch {
    throw new Error('Invalid MongoDB test connection URI');
  }
}

// Ensure the application database is protected
function assertTestDatabase() {
  if (
    mongoose.connection.readyState !== 1 ||
    mongoose.connection.name !== 'taskflow_test'
  ) {
    throw new Error(
      'Unsafe database connection. Expected taskflow_test.'
    );
  }
}

// Remove only records created by this test run
async function cleanup() {
  assertTestDatabase();

  await Task.deleteMany({
    title: {
      $regex: `^${escapedRunId}`,
    },
  });
}

describe('TaskFlow task API', () => {
  beforeAll(async () => {
    const uri = process.env.MONGO_TEST_URI;

    if (!uri) {
      throw new Error('MONGO_TEST_URI is required');
    }

    if (uri === process.env.MONGO_URI) {
      throw new Error(
        'MONGO_TEST_URI must not equal MONGO_URI'
      );
    }

    if (databaseName(uri) !== 'taskflow_test') {
      throw new Error(
        'MONGO_TEST_URI must target taskflow_test'
      );
    }

    await connectDB(uri);

    assertTestDatabase();

    connectedToTestDatabase = true;

    if ((await Task.countDocuments()) !== 0) {
      throw new Error(
        'Test database must be empty before running tests.'
      );
    }
  });

  beforeEach(async () => {
    await cleanup();

    if ((await Task.countDocuments()) !== 0) {
      throw new Error(
        'Unexpected records in the test database.'
      );
    }
  });

  afterAll(async () => {
    try {
      if (
        connectedToTestDatabase &&
        mongoose.connection.readyState === 1
      ) {
        await cleanup();
      }
    } finally {
      await disconnectDB();
    }
  });

  // TEST 1: Health endpoint
  test('returns a healthy response', async () => {
    const response = await request(app).get('/api/health');

    expect(response.status).toBe(200);

    expect(response.body).toMatchObject({
      message: 'TaskFlow API is running',
      database: 'Connected',
    });
  });

  // TEST 2: CRUD operations
  test('creates, retrieves, updates, and deletes a task', async () => {
    const created = await request(app)
      .post('/api/tasks')
      .send({
        title: title('CRUD'),
        description: 'Initial description',
        priority: 'low',
        deadline: new Date(
          Date.now() + 86400000
        ).toISOString(),
      });

    expect(created.status).toBe(201);
    expect(created.body._id).toBeDefined();
    expect(created.body.title).toBe(title('CRUD'));
    expect(created.body.priority).toBe('low');
    expect(created.body.status).toBe('todo');

    const id = created.body._id;

    const retrieved = await request(app).get(
      `/api/tasks/${id}`
    );

    expect(retrieved.status).toBe(200);
    expect(retrieved.body._id).toBe(id);

    const updated = await request(app)
      .patch(`/api/tasks/${id}`)
      .send({
        status: 'in-progress',
      });

    expect(updated.status).toBe(200);
    expect(updated.body.status).toBe('in-progress');

    const deleted = await request(app).delete(
      `/api/tasks/${id}`
    );

    expect(deleted.status).toBe(204);

    const missing = await request(app).get(
      `/api/tasks/${id}`
    );

    expect(missing.status).toBe(404);
    expect(missing.body.message).toBe('Task not found');
  });

  // TEST 3: Search and filtering
  test('supports search and priority filtering', async () => {
    await Task.create([
      {
        title: title('alpha'),
        priority: 'high',
      },
      {
        title: title('beta'),
        priority: 'low',
      },
    ]);

    const search = await request(app)
      .get('/api/tasks')
      .query({
        search: 'alpha',
      });

    expect(search.status).toBe(200);
    expect(search.body).toHaveLength(1);
    expect(search.body[0].title).toBe(title('alpha'));

    const filtered = await request(app)
      .get('/api/tasks')
      .query({
        priority: 'low',
      });

    expect(filtered.status).toBe(200);
    expect(filtered.body).toHaveLength(1);
    expect(filtered.body[0].priority).toBe('low');
  });

  // TEST 4: Statistics and overdue tasks
  test('reports dashboard statistics and overdue tasks', async () => {
    await Task.create([
      {
        title: title('overdue'),
        deadline: new Date(Date.now() - 86400000),
        status: 'todo',
      },
      {
        title: title('completed overdue'),
        deadline: new Date(Date.now() - 86400000),
        status: 'done',
      },
    ]);

    const overdue = await request(app).get(
      '/api/tasks/overdue'
    );

    expect(overdue.status).toBe(200);
    expect(overdue.body).toHaveLength(1);
    expect(overdue.body[0].title).toBe(title('overdue'));

    const stats = await request(app).get(
      '/api/tasks/stats'
    );

    expect(stats.status).toBe(200);

    expect(stats.body).toMatchObject({
      total: 2,
      todo: 1,
      inProgress: 0,
      done: 1,
      overdue: 1,
    });
  });

  // TEST 5: Input validation and error handling
  test('rejects invalid input, invalid ObjectId, and missing task', async () => {
    const invalidTitle = await request(app)
      .post('/api/tasks')
      .send({
        title: '',
      });

    expect(invalidTitle.status).toBe(400);

    const invalidPriority = await request(app)
      .post('/api/tasks')
      .send({
        title: title('invalid priority'),
        priority: 'urgent',
      });

    expect(invalidPriority.status).toBe(400);

    const invalidStatus = await request(app)
      .post('/api/tasks')
      .send({
        title: title('invalid status'),
        status: 'unknown',
      });

    expect(invalidStatus.status).toBe(400);

    const invalidId = await request(app).get(
      '/api/tasks/not-an-object-id'
    );

    expect(invalidId.status).toBe(400);

    const missingId = new mongoose.Types.ObjectId();

    const missingTask = await request(app).get(
      `/api/tasks/${missingId}`
    );

    expect(missingTask.status).toBe(404);
    expect(missingTask.body.message).toBe('Task not found');
  });
});