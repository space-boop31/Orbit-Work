/**
 * Simple script to test if the OrbitWork backend is working
 * Run this after starting the server: node test-backend.js
 */

const BASE_URL = "http://localhost:4000";

async function testEndpoint(method, path, body = null, token = null) {
  const options = {
    method,
    headers: {
      "Content-Type": "application/json",
    },
  };

  if (token) {
    options.headers.Authorization = `Bearer ${token}`;
  }

  if (body) {
    options.body = JSON.stringify(body);
  }

  try {
    const response = await fetch(`${BASE_URL}${path}`, options);
    const data = await response.json();
    return {
      status: response.status,
      ok: response.ok,
      data,
    };
  } catch (error) {
    return {
      status: 0,
      ok: false,
      error: error.message,
    };
  }
}

async function runTests() {
  console.log("🧪 Testing OrbitWork Backend API...\n");

  // Test 1: Health check
  console.log("1️⃣ Testing health endpoint...");
  const health = await testEndpoint("GET", "/health");
  if (health.ok && health.data.status === "ok") {
    console.log("✅ Health check passed\n");
  } else {
    console.log("❌ Health check failed");
    console.log("   Make sure the server is running: npm run dev\n");
    return;
  }

  // Test 2: Register a test employer
  console.log("2️⃣ Testing user registration...");
  const registerResult = await testEndpoint("POST", "/auth/register", {
    name: "Test Employer",
    email: `test-${Date.now()}@test.com`,
    password: "test123456",
    role: "EMPLOYER",
    department: "Engineering",
  });

  if (!registerResult.ok) {
    console.log("❌ Registration failed:", registerResult.data);
    return;
  }

  const employerToken = registerResult.data.token;
  const employerId = registerResult.data.user.id;
  console.log("✅ Registration successful");
  console.log(`   User ID: ${employerId}\n`);

  // Test 3: Login
  console.log("3️⃣ Testing login...");
  const loginResult = await testEndpoint("POST", "/auth/login", {
    email: registerResult.data.user.email,
    password: "test123456",
  });

  if (!loginResult.ok) {
    console.log("❌ Login failed:", loginResult.data);
    return;
  }
  console.log("✅ Login successful\n");

  // Test 4: Get current user
  console.log("4️⃣ Testing GET /auth/me...");
  const meResult = await testEndpoint("GET", "/auth/me", null, employerToken);
  if (meResult.ok) {
    console.log("✅ Get current user successful");
    console.log(`   User: ${meResult.data.name} (${meResult.data.role})\n`);
  } else {
    console.log("❌ Get current user failed:", meResult.data);
    return;
  }

  // Test 5: Create a task
  console.log("5️⃣ Testing task creation...");
  const taskResult = await testEndpoint(
    "POST",
    "/tasks",
    {
      title: "Test Task",
      description: "This is a test task",
      priority: "MEDIUM",
      status: "PENDING",
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      assignedToUserIds: [],
    },
    employerToken
  );

  if (!taskResult.ok) {
    console.log("❌ Task creation failed:", taskResult.data);
    return;
  }
  const taskId = taskResult.data.id;
  console.log("✅ Task created successfully");
  console.log(`   Task ID: ${taskId}\n`);

  // Test 6: Get all tasks
  console.log("6️⃣ Testing GET /tasks...");
  const tasksResult = await testEndpoint("GET", "/tasks", null, employerToken);
  if (tasksResult.ok && Array.isArray(tasksResult.data)) {
    console.log(`✅ Retrieved ${tasksResult.data.length} task(s)\n`);
  } else {
    console.log("❌ Get tasks failed:", tasksResult.data);
    return;
  }

  // Test 7: Create a todo
  console.log("7️⃣ Testing todo creation...");
  const todoResult = await testEndpoint(
    "POST",
    "/todos",
    {
      title: "Test Todo",
      taskId: taskId,
    },
    employerToken
  );

  if (!todoResult.ok) {
    console.log("❌ Todo creation failed:", todoResult.data);
    return;
  }
  console.log("✅ Todo created successfully\n");

  // Test 8: Get all todos
  console.log("8️⃣ Testing GET /todos...");
  const todosResult = await testEndpoint("GET", "/todos", null, employerToken);
  if (todosResult.ok && Array.isArray(todosResult.data)) {
    console.log(`✅ Retrieved ${todosResult.data.length} todo(s)\n`);
  } else {
    console.log("❌ Get todos failed:", todosResult.data);
    return;
  }

  // Test 9: Create an event
  console.log("9️⃣ Testing event creation...");
  const eventResult = await testEndpoint(
    "POST",
    "/events",
    {
      title: "Test Event",
      date: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
      scope: "COMPANY",
      participantIds: [],
    },
    employerToken
  );

  if (!eventResult.ok) {
    console.log("❌ Event creation failed:", eventResult.data);
    return;
  }
  console.log("✅ Event created successfully\n");

  // Test 10: Get all events
  console.log("🔟 Testing GET /events...");
  const eventsResult = await testEndpoint("GET", "/events", null, employerToken);
  if (eventsResult.ok && Array.isArray(eventsResult.data)) {
    console.log(`✅ Retrieved ${eventsResult.data.length} event(s)\n`);
  } else {
    console.log("❌ Get events failed:", eventsResult.data);
    return;
  }

  console.log("🎉 All tests passed! Backend is working correctly.");
}

// Check if fetch is available (Node 18+)
if (typeof fetch === "undefined") {
  console.error(
    "❌ This script requires Node.js 18+ or install node-fetch:\n   npm install node-fetch@2"
  );
  process.exit(1);
}

runTests().catch(console.error);
