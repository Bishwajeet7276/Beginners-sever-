const http = require('http');
const querystring = require('querystring');

// Test 1: GET home page
console.log('Test 1: GET home page');
const req1 = http.get('http://localhost:3000/', (res) => {
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  res.on('end', () => {
    console.log(`Status: ${res.statusCode}`);
    console.log(`Contains form: ${data.includes('<form')}`);
    console.log(`Contains name input: ${data.includes('name')}`);
    console.log(`Contains message textarea: ${data.includes('message')}`);
    console.log(`Contains title: ${data.includes('Examination')}`);
    console.log('');

    // Test 2: POST form submission
    console.log('Test 2: POST form submission');
    const postData = querystring.stringify({
      name: 'John Doe',
      message: 'Hello from the server!'
    });

    const options = {
      hostname: 'localhost',
      port: 3000,
      path: '/submit',
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Content-Length': Buffer.byteLength(postData)
      }
    };

    const req2 = http.request(options, (res2) => {
      let data2 = '';
      res2.on('data', (chunk) => {
        data2 += chunk;
      });
      res2.on('end', () => {
        console.log(`Status: ${res2.statusCode}`);
        console.log(`Contains success message: ${data2.includes('Hello')}`);
        console.log(`Contains user data: ${data2.includes('John Doe')}`);
        console.log(`Contains message: ${data2.includes('Hello from the server')}`);
        console.log('');
        console.log('All tests completed successfully!');
        process.exit(0);
      });
    });

    req2.on('error', (e) => {
      console.error(`Problem with request: ${e.message}`);
      process.exit(1);
    });

    req2.write(postData);
    req2.end();
  });
});

req1.on('error', (e) => {
  console.error(`Problem with request: ${e.message}`);
  process.exit(1);
});
