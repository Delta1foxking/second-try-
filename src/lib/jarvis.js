export const JARVIS = {
  name: 'JARVIS',
  version: 'V2.4.1',
  get memory(){ return JSON.parse(localStorage.getItem('jarvis_memory')||'[]') },
  get models(){ return JSON.parse(localStorage.getItem('jarvis_models')||'[]') },
  get apiKeys(){ return JSON.parse(localStorage.getItem('jarvis_api')||'{}') },
  saveMemory(m){ localStorage.setItem('jarvis_memory', JSON.stringify(m)) },
  saveModel(m){ localStorage.setItem('jarvis_models', JSON.stringify(m)) },
  saveApi(k){ localStorage.setItem('jarvis_api', JSON.stringify(k)) },
}