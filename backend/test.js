// Test script for authentication API endpoints
const http = require('http');

// Helper function to make HTTP requests
function makeRequest(path, method, data) {
    return new Promise((resolve, reject) => {
        const options = {
            hostname: 'localhost',
            port: 5000,
            path: path,
            method: method,
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(JSON.stringify(data))
            }
        };

        const req = http.request(options, (res) => {
            let body = '';
            res.on('data', (chunk) => body += chunk);
            res.on('end', () => {
                try {
                    resolve({
                        statusCode: res.statusCode,
                        data: JSON.parse(body)
                    });
                } catch (e) {
                    resolve({
                        statusCode: res.statusCode,
                        data: body
                    });
                }
            });
        });

        req.on('error', reject);
        req.write(JSON.stringify(data));
        req.end();
    });
}

// Run tests
async function runTests() {
    console.log('🧪 Testing Authentication System\n');
    console.log('='.repeat(50));

    try {
        // Test 1: Register a new user
        console.log('\n📝 Test 1: User Registration');
        console.log('-'.repeat(50));
        const registerResult = await makeRequest('/register', 'POST', {
            username: 'testuser123',
            password: 'password123'
        });
        console.log('Status Code:', registerResult.statusCode);
        console.log('Response:', JSON.stringify(registerResult.data, null, 2));

        if (registerResult.statusCode === 201) {
            console.log('✅ Registration successful!');
        } else {
            console.log('❌ Registration failed!');
        }

        // Test 2: Try to register duplicate user
        console.log('\n📝 Test 2: Duplicate Username Prevention');
        console.log('-'.repeat(50));
        const duplicateResult = await makeRequest('/register', 'POST', {
            username: 'testuser123',
            password: 'password123'
        });
        console.log('Status Code:', duplicateResult.statusCode);
        console.log('Response:', JSON.stringify(duplicateResult.data, null, 2));

        if (duplicateResult.statusCode === 409) {
            console.log('✅ Duplicate prevention working!');
        } else {
            console.log('❌ Duplicate prevention failed!');
        }

        // Test 3: Login with correct credentials
        console.log('\n🔐 Test 3: Login with Correct Credentials');
        console.log('-'.repeat(50));
        const loginResult = await makeRequest('/login', 'POST', {
            username: 'testuser123',
            password: 'password123'
        });
        console.log('Status Code:', loginResult.statusCode);
        console.log('Response:', JSON.stringify(loginResult.data, null, 2));

        if (loginResult.statusCode === 200 && loginResult.data.token) {
            console.log('✅ Login successful!');
            console.log('🎟️  JWT Token received (first 50 chars):', loginResult.data.token.substring(0, 50) + '...');
        } else {
            console.log('❌ Login failed!');
        }

        // Test 4: Login with wrong password
        console.log('\n🔐 Test 4: Login with Wrong Password');
        console.log('-'.repeat(50));
        const wrongPasswordResult = await makeRequest('/login', 'POST', {
            username: 'testuser123',
            password: 'wrongpassword'
        });
        console.log('Status Code:', wrongPasswordResult.statusCode);
        console.log('Response:', JSON.stringify(wrongPasswordResult.data, null, 2));

        if (wrongPasswordResult.statusCode === 401) {
            console.log('✅ Invalid credentials properly rejected!');
        } else {
            console.log('❌ Security check failed!');
        }

        // Test 5: Invalid input validation
        console.log('\n📝 Test 5: Input Validation (Empty Fields)');
        console.log('-'.repeat(50));
        const emptyFieldsResult = await makeRequest('/register', 'POST', {
            username: '',
            password: ''
        });
        console.log('Status Code:', emptyFieldsResult.statusCode);
        console.log('Response:', JSON.stringify(emptyFieldsResult.data, null, 2));

        if (emptyFieldsResult.statusCode === 400) {
            console.log('✅ Input validation working!');
        } else {
            console.log('❌ Input validation failed!');
        }

        // Test 6: Username format validation
        console.log('\n📝 Test 6: Username Format Validation');
        console.log('-'.repeat(50));
        const invalidUsernameResult = await makeRequest('/register', 'POST', {
            username: 'ab',  // Too short
            password: 'password123'
        });
        console.log('Status Code:', invalidUsernameResult.statusCode);
        console.log('Response:', JSON.stringify(invalidUsernameResult.data, null, 2));

        if (invalidUsernameResult.statusCode === 400) {
            console.log('✅ Username format validation working!');
        } else {
            console.log('❌ Username format validation failed!');
        }

        console.log('\n' + '='.repeat(50));
        console.log('✨ All tests completed!');
        console.log('='.repeat(50));

    } catch (error) {
        console.error('❌ Test error:', error.message);
    }
}

// Run the tests
runTests();
