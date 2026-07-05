import http from 'http';
import { io as Client } from 'socket.io-client';
import app from '../app.js';
import { connectDB } from '../config/db.js';
import { redis, createRedisClient } from '../config/redis.js';
import { initSocketService } from '../services/socketService.js';
import User from '../models/User.js';
import Project from '../models/Project.js';
import { Worker } from 'bullmq';
import { generateFingerprint } from '../utils/fingerprint.js';
import mongoose from 'mongoose';

const PORT = 5001;
const TEST_EMAIL = `test-${Date.now()}@livecrash.io`;
const TEST_PASSWORD = 'password123';

async function runTest() {
  console.log('================================================================');
  console.log('         LIVECRASH INTEGRATION PIPELINE TEST SUITE              ');
  console.log('================================================================');

  // 1. Connect to MongoDB
  console.log('[Test Setup] Connecting to MongoDB...');
  await connectDB();

  // Clean old test users to prevent cluttering
  await User.deleteMany({ email: /@livecrash.io/ });
  
  // 2. Initialize Express + HTTP + Socket.io Server
  console.log('[Test Setup] Starting Express Server with Socket.io on port', PORT);
  const server = http.createServer(app);
  initSocketService(server);
  
  await new Promise((resolve) => server.listen(PORT, resolve));
  console.log('[Test Setup] Server is listening.');

  // 3. User Registration (REST API test)
  console.log('\n[Step 1] Registering test user via POST /api/auth/register...');
  const regRes = await fetch(`http://localhost:${PORT}/api/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'System Tester',
      email: TEST_EMAIL,
      password: TEST_PASSWORD
    })
  });
  
  const regData = await regRes.json();
  if (!regRes.ok) {
    throw new Error(`Registration failed: ${JSON.stringify(regData)}`);
  }
  console.log('🟢 Registration succeeded. User ID:', regData._id);
  const token = regData.token;

  // 4. Project Creation (REST API test with Authorization)
  console.log('\n[Step 2] Creating project via POST /api/projects...');
  const projRes = await fetch(`http://localhost:${PORT}/api/projects`, {
    method: 'POST',
    headers: { 
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({
      name: 'Mobile Core SDK',
      platform: 'React Native'
    })
  });

  const projData = await projRes.json();
  if (!projRes.ok) {
    throw new Error(`Project creation failed: ${JSON.stringify(projData)}`);
  }
  console.log('🟢 Project created. SDK Key:', projData.sdkKey);
  const sdkKey = projData.sdkKey;
  const projectId = projData._id;

  // Clear previous Redis keys for this project to keep test isolated
  await redis.del(`project:${projectId}:issues`);

  // 5. Connect Socket.io client to listen to project-specific updates
  console.log('\n[Step 3] Subscribing Socket.io Client to Room:', projectId);
  const socketClient = Client(`http://localhost:${PORT}`, {
    query: { projectId }
  });

  // Setup promise to await the first update event
  const socketUpdatePromise1 = new Promise((resolve, reject) => {
    const timeout = setTimeout(() => reject(new Error('Socket.io timeout waiting for first error update')), 10000);
    socketClient.on('issue:updated', (data) => {
      resolve(data);
      clearTimeout(timeout);
    });
  });

  await new Promise((resolve, reject) => {
    socketClient.on('connect', resolve);
    setTimeout(() => reject(new Error('Socket client failed to connect to local server')), 5000);
  });
  console.log('🟢 Socket.io client joined channel.');

  // 6. Spin up the Background worker inline to process the queue
  console.log('\n[Step 4] Starting inline BullMQ Worker loop...');
  const workerConnection = createRedisClient();
  const workerPublisher = createRedisClient();
  const workerClient = createRedisClient();

  const worker = new Worker(
    'errors',
    async (job) => {
      const { projectId, message, stack, severity } = job.data;
      console.log(`[Test Worker] Dequeued job ${job.id} for project ${projectId}`);
      
      const fingerprint = generateFingerprint(message, stack);
      const timestamp = Math.floor(Date.now() / 1000);
      const issueKey = `issue:${fingerprint}`;

      // Atomic update
      const isNew = await workerClient.hsetnx(issueKey, 'firstSeen', timestamp);

      if (isNew === 1) {
        await workerClient.hset(issueKey, {
          message: message || '',
          severity: severity || 'error',
          count: '1',
          lastSeen: timestamp.toString(),
          sampleStack: stack || '',
        });
      } else {
        await workerClient.hincrby(issueKey, 'count', 1);
        await workerClient.hset(issueKey, 'lastSeen', timestamp.toString());
      }

      await workerClient.zadd(`project:${projectId}:issues`, timestamp, fingerprint);

      const updatedHash = await workerClient.hgetall(issueKey);

      const updatePayload = {
        projectId,
        fingerprint,
        message: updatedHash.message,
        severity: updatedHash.severity,
        count: parseInt(updatedHash.count, 10),
        firstSeen: parseInt(updatedHash.firstSeen, 10),
        lastSeen: parseInt(updatedHash.lastSeen, 10),
        sampleStack: updatedHash.sampleStack,
      };

      await workerPublisher.publish(`channel:project:${projectId}`, JSON.stringify(updatePayload));
      console.log('[Test Worker] Processed and published update.');
    },
    { connection: workerConnection }
  );

  // 7. Send first error ingestion
  console.log('\n[Step 5] Ingesting first error report via POST /api/ingest/:sdkKey...');
  const errorPayload = {
    message: 'ReferenceError: userData is not defined',
    stack: 'ReferenceError: userData is not defined\n    at renderProfile (c:/live/views/profile.js:12:35)\n    at callRoute (c:/live/node_modules/express/router.js:23:4)',
    severity: 'critical'
  };

  const ingestRes1 = await fetch(`http://localhost:${PORT}/api/ingest/${sdkKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(errorPayload)
  });

  console.log('Ingestion #1 Response Code:', ingestRes1.status);
  if (ingestRes1.status !== 202) {
    throw new Error(`Ingestion failed with status code ${ingestRes1.status}`);
  }
  const ingestData1 = await ingestRes1.json();
  console.log('Ingestion #1 Body:', ingestData1);

  // 8. Verify Socket.io client gets update #1
  console.log('Awaiting Socket.io event for Error #1...');
  const update1 = await socketUpdatePromise1;
  console.log('🟢 Socket.io received payload #1:');
  console.log(' - Message:', update1.message);
  console.log(' - Fingerprint:', update1.fingerprint);
  console.log(' - Count:', update1.count);
  console.log(' - Severity:', update1.severity);

  if (update1.count !== 1 || update1.severity !== 'critical') {
    throw new Error('Invalid error state for initial update.');
  }

  // 9. Send the exact same error report again to check increment logic
  console.log('\n[Step 6] Ingesting duplicate error report to test fingerprint incrementing...');
  
  const socketUpdatePromise2 = new Promise((resolve, reject) => {
    const timeout = setTimeout(() => reject(new Error('Socket.io timeout waiting for second error update')), 10000);
    socketClient.on('issue:updated', (data) => {
      if (data.count === 2) {
        resolve(data);
        clearTimeout(timeout);
      }
    });
  });

  await fetch(`http://localhost:${PORT}/api/ingest/${sdkKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(errorPayload)
  });

  console.log('Awaiting Socket.io event for Error #2...');
  const update2 = await socketUpdatePromise2;
  console.log('🟢 Socket.io received payload #2:');
  console.log(' - Message:', update2.message);
  console.log(' - Fingerprint:', update2.fingerprint);
  console.log(' - Count:', update2.count);

  if (update2.count !== 2) {
    throw new Error(`Expected incremented count: 2, got: ${update2.count}`);
  }

  // 10. Fetch dashboard GET endpoint to verify aggregations
  console.log('\n[Step 7] Checking issues via GET /api/projects/:id/issues...');
  const listRes = await fetch(`http://localhost:${PORT}/api/projects/${projectId}/issues`, {
    method: 'GET',
    headers: { 
      'Authorization': `Bearer ${token}`
    }
  });

  const issuesList = await listRes.json();
  if (!listRes.ok) {
    throw new Error(`Fetch dashboard issues failed: ${JSON.stringify(issuesList)}`);
  }

  console.log('🟢 Dashboard API returned list:');
  console.log(JSON.stringify(issuesList, null, 2));

  if (issuesList.length !== 1 || issuesList[0].count !== 2) {
    throw new Error('Assertion failed on dashboard response list size or issue details.');
  }

  console.log('\n================================================================');
  console.log('🎉   INTEGRATION PIPELINE COMPLETED AND PASSED SUCCESSFULLY!    ');
  console.log('================================================================');

  // Tear down connections and servers
  console.log('\n[Teardown] Shutting down infrastructure...');
  socketClient.disconnect();
  await worker.close();
  await workerConnection.quit();
  await workerPublisher.quit();
  await workerClient.quit();
  
  await new Promise((resolve) => server.close(resolve));
  console.log('[Teardown] Server closed.');

  await redis.quit();
  console.log('[Teardown] Redis client closed.');

  await mongoose.connection.close();
  console.log('[Teardown] Mongoose connection closed.');

  process.exit(0);
}

runTest().catch(async (err) => {
  console.error('\n🔴 PIPELINE TEST FAILED:', err);
  process.exit(1);
});
