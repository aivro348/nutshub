const { spawn } = require('child_process');

const child = spawn('node', ['/Users/hrishi/.npm/_npx/a7204b5813574340/node_modules/.bin/hostinger-hosting-mcp'], { stdio: ['pipe', 'pipe', 'inherit'] });

let initDone = false;
let responseBuffer = "";

function sendMsg(msg) {
    const json = JSON.stringify(msg);
    console.log("SENDING:", json);
    child.stdin.write(json + '\n');
}

child.stdout.on('data', (data) => {
    responseBuffer += data.toString();
    
    let boundary = responseBuffer.indexOf('\n');
    while (boundary !== -1) {
        const line = responseBuffer.slice(0, boundary);
        responseBuffer = responseBuffer.slice(boundary + 1);
        boundary = responseBuffer.indexOf('\n');
        
        if (!line.trim()) continue;
        
        console.log("RECEIVED LINE:", line);
        
        try {
            const parsed = JSON.parse(line);
            if (parsed.id === 1 && !initDone) {
                initDone = true;
                
                // Send initialized notification
                sendMsg({
                    jsonrpc: "2.0",
                    method: "notifications/initialized"
                });
                
                // Send tool call
                sendMsg({
                    jsonrpc: "2.0",
                    id: 2,
                    method: "tools/call",
                    params: {
                        name: "hosting_deployStaticWebsite",
                        arguments: {
                            domain: "tan-toad-495137.hostingersite.com",
                            archivePath: "/Users/hrishi/Desktop/nutshub/nutshub_release.zip"
                        }
                    }
                });
            } else if (parsed.id === 2) {
                console.log("TOOL RESPONSE:", JSON.stringify(parsed, null, 2));
                process.exit(0);
            }
        } catch (e) {
            // Not JSON or parse error, ignore
        }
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
