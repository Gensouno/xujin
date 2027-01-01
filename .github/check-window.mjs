// Only run on the isolated Windows runner with an empty profile.
import { setTimeout as pause } from 'node:timers/promises'

for (let attempt = 0; attempt < 45; attempt++) {
  await pause(1000)
  const response = await fetch('http://127.0.0.1:9222/json/list').catch(() => null)
  if (!response?.ok) continue
  const page = (await response.json()).find(item => item.type === 'page' && item.url.startsWith('http://tauri.localhost/'))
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
  ws.close()
  if (ready) process.exit(0)
}
throw Error('Missing sidebar or Today navigation in WebView2')
