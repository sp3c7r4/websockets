import { WebSocketServer } from 'ws';
import si from 'systeminformation'

const wss = new WebSocketServer({ port: 8080 });

wss.on("connection", (ws) => {
  console.log(`Connected`)
  ws.on("message", (data) => {
    console.log(`recieved: ${data}`)
  })
  setInterval( async () => {
    const cpuTemp = JSON.stringify( await si.currentLoad())
    ws.send(cpuTemp) 
  }, 2000)
})