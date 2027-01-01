// Only run on the isolated Windows runner with an empty profile.
import { setTimeout as pause } from 'node:timers/promises'

for (let attempt = 0; attempt < 45; attempt++) {
  await pause(1000)
  const response = await fetch('http://127.0.0.1:9222/json/list').catch(() => null)
  if (!response?.ok) {
    if (attempt === 5) console.log('Debugger unavailable')
    continue
  }
  const targets = await response.json()
  if (attempt === 5) console.log(targets.map(t => [t.type, t.url.slice(0,100)]))
  const page = targets.find(item => item.type === 'page' && item.url.startsWith('http://tauri.localhost/'))
  if (!page) continue
  const ws = new WebSocket(page.webSocketDebuggerUrl)
  const ready = await new Promise(resolve => {
    const timer = setTimeout(() => resolve(false), 3000)
    ws.onopen = () => ws.send(JSON.stringify({
      id: 1, method: 'Runtime.evaluate',
      params: { expression: '!!document.querySelector("#planner-sidebar nav") && document.body.innerText.includes("今日")' }
    }))
    ws.onerror = () => resolve(false)
    ws.onmessage = event => {
      const reply = JSON.parse(event.data)
      if (reply.id === 1) {
        clearTimeout(timer)
        resolve(reply.result?.result?.value === true)
      }
    }
  })
  if (!ready && attempt === 5) {
    ws.onmessage = event => console.log(event.data.slice(0,600))
    if (ws.readyState === 1) {
      ws.send(JSON.stringify({id:2,method:'Runtime.evaluate',params:{expression:'document.body.innerText.slice(0,220)'}}))
      await pause(500)
    } else console.log('Socket state', ws.readyState)
  }
  ws.close()
  if (ready) process.exit(0)
}
throw Error('Missing sidebar or Today navigation in WebView2')
