// Apply the palette before the first paint. Only an explicit system preference follows the OS.
;(()=>{
  const root=document.documentElement,system=matchMedia('(prefers-color-scheme: dark)')
  function apply(choice){
    const mode=['dark','system'].includes(choice)?choice:'light'
    const dark=mode==='system'?system.matches:mode==='dark'
    root.dataset.appearance=mode
    root.dataset.theme=dark?'dark':'light'
    document.querySelector('meta[name=theme-color]')?.setAttribute('content',dark?'#091424':'#ffffff')
  }
  function load(){
    let saved
    try{saved=localStorage.getItem('hobert.appearance')}catch(error){
      if(error.name!=='SecurityError')throw error
    }
    apply(saved)
  }
  load()
  window.addEventListener('storage',event=>{if(event.key===null||event.key==='hobert.appearance')load()})
  window.addEventListener('pageshow',event=>{if(event.persisted)load()})
  system.addEventListener('change',()=>apply(root.dataset.appearance))
  document.addEventListener('hobert-theme',event=>{
    apply(event.detail)
    try{localStorage.setItem('hobert.appearance',root.dataset.appearance)}catch(error){
      if(!['SecurityError','QuotaExceededError'].includes(error.name))throw error
      // Session-only when persistent storage is blocked or full.
    }
  })
})()
