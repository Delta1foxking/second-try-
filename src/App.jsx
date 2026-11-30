import { useState, useRef } from 'react'
import { JARVIS } from './lib/jarvis.js'
export default function App(){
  const [sidebar, setSidebar] = useState(false)
  const [plus, setPlus] = useState(false)
  const [msgs, setMsgs] = useState([{who:'bot', text:`Hello, I'm ${JARVIS.name} ${JARVIS.version}. All systems linked.`}])
  const [input, setInput] = useState('')
  const fileRef = useRef(null); const camRef = useRef(null)
  const addMsg = (who,text)=> setMsgs(m=>[...m,{who,text}])
  const send = ()=>{ if(!input.trim()) return; const text=input; setInput(''); addMsg('user',text); const mem=[...JARVIS.memory,{type:'chat',text,date:new Date().toISOString()}]; JARVIS.saveMemory(mem); setTimeout(()=> addMsg('bot', `Got it. Saved to Memory + Storage. ${JARVIS.name} Brain is connected.`),300) }
  const addLocalModel = ()=>{ const name=prompt('Local model name?'); const path=prompt('Model path / URL?'); if(!name) return; const models=[...JARVIS.models,{name,path}]; JARVIS.saveModel(models); addMsg('bot',`✅ Local model added: ${name} - Linked and ready.`); setPlus(false) }
  const handleFile = (e)=>{ const f=e.target.files[0]; if(!f) return; const mem=[...JARVIS.memory,{type:'file',name:f.name,size:f.size}]; JARVIS.saveMemory(mem); addMsg('bot',`📁 Uploaded: ${f.name} - Saved to Storage / Database.`); setPlus(false) }
  return (
  <div className="page"><div className="app">
    {sidebar && <div className="overlay" onClick={()=>setSidebar(false)} />}
    <aside className={`sidebar ${sidebar?'open':''}`}>
      <div className="sb-top"><span>☰</span><span>✎</span></div>
      <h2>{JARVIS.name} <span>{JARVIS.version}</span></h2>
      <input className="search" placeholder="🔍  Search chat content..." />
      <div className="card" onClick={()=>{addMsg('bot',`🧠 Memory: ${JARVIS.memory.length} items`); setSidebar(false)}}><i className="purple">🧠</i><div><b>JARVIS Memory</b><p>Remembers your style & projects</p></div></div>
      <div className="card" onClick={()=>{const k=prompt('Paste API Key?'); if(k){JARVIS.saveApi({key:k}); addMsg('bot','🔑 API Key saved & connected.')} setSidebar(false)}}><i className="blue">🔑</i><div><b>API Keys & Connections</b><p>GitHub, keys & integrations</p></div></div>
      <div className="card" onClick={()=>{addMsg('bot','💾 Storage: 2.4 GB - Database connected.'); setSidebar(false)}}><i className="teal">💾</i><div><b>Storage / Database</b><p>2.4 GB saved</p></div></div>
      <div className="card" onClick={()=>{addMsg('bot','⚙️ Board Settings: Voice, theme & controls'); setSidebar(false)}}><i className="grey">⚙️</i><div><b>Board Settings</b><p>Voice, theme & controls</p></div></div>
      <div className="profile"><div className="avatar">C</div><div><b>Childen Bongani</b><p>Free Plan</p></div><span>⬆️</span></div>
    </aside>
    <header><button onClick={()=>setSidebar(true)}>☰</button><h1 onClick={()=>setSidebar(true)}>{JARVIS.name} <small>⌄</small></h1><button onClick={()=>setMsgs([{who:'bot',text:'New chat started. Memory kept.'}])}>✎</button></header>
    <main>{msgs.map((m,i)=><div key={i} className={`msg ${m.who}`}>{m.text}</div>)}</main>
    {plus && <div className="plusMenu"><button onClick={addLocalModel}>🤖 Add Local Model</button><button onClick={()=>camRef.current.click()}>📷 Camera</button><button onClick={()=>fileRef.current.click()}>📁 Upload Files</button></div>}
    <input ref={fileRef} type="file" hidden onChange={handleFile}/>
    <input ref={camRef} type="file" accept="image/*" capture="environment" hidden onChange={handleFile}/>
    <footer><div className="inputRow"><button className="iconBtn" onClick={()=>setPlus(!plus)}>+</button><input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==='Enter'&&send()} placeholder={`Message ${JARVIS.name}...`} /><button className="reactor" onClick={()=>addMsg('bot','🎙️ Listening... Arc Reactor voice active.')}><div/></button><button className="pill">Search</button><button className="pill">Reason</button><button className="send" onClick={send}>➤</button></div></footer>
  </div></div>
  )
}