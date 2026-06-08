const http = require('http');

async function request(method, path, data = null, token = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: '127.0.0.1',
      port: 5001,
      path: path,
      method: method,
      headers: {
        'Content-Type': 'application/json',
      }
    };
    if (token) {
      options.headers['Authorization'] = `Bearer ${token}`;
    }
    
    const req = http.request(options, (res) => {
      let body = '';
      res.on('data', chunk => body += chunk.toString());
      res.on('end', () => {
        try {
          resolve({ status: res.statusCode, data: JSON.parse(body || '{}') });
        } catch (e) {
          resolve({ status: res.statusCode, data: body });
        }
      });
    });
    
    req.on('error', reject);
    if (data) {
      req.write(JSON.stringify(data));
    }
    req.end();
  });
}

async function runTests() {
  console.log('--- Starting API Tests ---');
  let token = null;
  let projectId = null;
  
  try {
    // 1. Root endpoint
    const root = await request('GET', '/');
    console.log('Root GET /:', root.status, root.data);

    // 2. Auth Seed
    const seed = await request('POST', '/api/auth/seed');
    console.log('Seed Admin POST /api/auth/seed:', seed.status);
    
    // 3. Auth Login
    const login = await request('POST', '/api/auth/login', { email: 'admin@admin.com', password: 'password123' });
    console.log('Login POST /api/auth/login:', login.status);
    if (login.data.token) {
      token = login.data.token;
      console.log('JWT received successfully.');
    }

    // 4. Create Project (Protected)
    if (token) {
      const project = await request('POST', '/api/projects', {
        title: 'Test Project',
        description: 'Test Description',
        imageUrl: 'http://example.com/image.png'
      }, token);
      console.log('Create Project POST /api/projects:', project.status);
      projectId = project.data._id;
    }

    // 5. Get Projects
    const projects = await request('GET', '/api/projects');
    console.log('Get Projects GET /api/projects:', projects.status, `Count: ${projects.data.length || 0}`);

    // 6. Delete Project (Cleanup)
    if (token && projectId) {
      const del = await request('DELETE', `/api/projects/${projectId}`, null, token);
      console.log('Delete Project DELETE /api/projects:', del.status);
    }

    // 7. Submit Contact Form
    const msg = await request('POST', '/api/messages', {
      name: 'Test User',
      email: 'test@example.com',
      message: 'Hello, this is a test message.'
    });
    console.log('Create Message POST /api/messages:', msg.status);

    // 8. Get Messages (Protected)
    if (token) {
      const msgs = await request('GET', '/api/messages', null, token);
      console.log('Get Messages GET /api/messages:', msgs.status, `Count: ${msgs.data.length || 0}`);
    }

    console.log('--- API Tests Completed ---');
  } catch (error) {
    console.error('Test script failed:', error);
  }
}

runTests();
