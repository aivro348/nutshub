const { spawn } = require('child_process');

const child = spawn('node', ['/Users/hrishi/.npm/_npx/a7204b5813574340/node_modules/.bin/hostinger-hosting-mcp'], { stdio: ['pipe', 'pipe', 'inherit'] });

let initDone = false;
let responseBuffer = "";

function sendMsg(msg) {
  child.stdin.write(JSON.stringify(msg) + '\n');
}

child.stdout.on('data', (data) => {
  responseBuffer += data.toString();
  let boundary = responseBuffer.indexOf('\n');
  while (boundary !== -1) {
    const line = responseBuffer.slice(0, boundary);
    responseBuffer = responseBuffer.slice(boundary + 1);
    boundary = responseBuffer.indexOf('\n');
    if (!line.trim()) continue;
    try {
      const parsed = JSON.parse(line);
      if (parsed.id === 1 && !initDone) {
        initDone = true;
        sendMsg({ jsonrpc: "2.0", method: "notifications/initialized" });
        sendMsg({
          jsonrpc: "2.0",
          id: 2,
          method: "tools/call",
          params: {
            name: "hosting_listOrdersV1",
            arguments: {}
          }
        });
      } else if (parsed.id === 2) {
        console.log("ORDERS RESULT:", JSON.stringify(parsed, null, 2));
        process.exit(0);
      }
    } catch (e) {}
  }
});

sendMsg({
  jsonrpc: "2.0",
  id: 1,
  method: "initialize",
  params: {
    protocolVersion: "2024-11-05",
    capabilities: {},
    clientInfo: { name: "script", version: "1.0.0" }
  }
});
