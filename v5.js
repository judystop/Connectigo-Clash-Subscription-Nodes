(() => {
  const page = document.querySelector('.rec5').dataset.page
  const preview = location.protocol === 'file:' || ['localhost','127.0.0.1'].includes(location.hostname)
  const endpoint = '' // Set only after approval of a production collector
  const track = e => {
    if (!e.isTrusted || (e.type==='auxclick' && e.button!==1)) return
    const a = e.target.closest('a[data-place]')
    if (!a) return
    const place = a.dataset.place
    if (preview) {
      const key = 'v5-test:'+page+':'+place
      try { localStorage.setItem(key, String(1+Number(localStorage.getItem(key)||0))) } catch {}
      if (parent!==window) parent.postMessage({type:'v5-test',page,place},'*')
    } else if (endpoint && navigator.globalPrivacyControl!==true && navigator.doNotTrack!=='1') {
      fetch(endpoint,{method:'POST',body:JSON.stringify({page,place}),credentials:'omit',referrerPolicy:'no-referrer',keepalive:true}).catch(()=>{})
    }
  }
  document.addEventListener('click',track)
  document.addEventListener('auxclick',track)
})()
