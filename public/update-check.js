;(() => {
  const versionTag = document.querySelector('meta[name="site-version"]')
  const currentVersion = versionTag?.content
  if (!currentVersion) return

  const pollInterval = 60_000
  const refreshDelay = 5
  let checking = false
  let updating = false

  function showUpdateDialog() {
    if (updating) return
    updating = true

    const style = document.createElement('style')
    style.textContent = `
      .site-update-backdrop {
        position: fixed; inset: 0; z-index: 2147483647; display: grid;
        place-items: center; padding: 20px; background: rgba(15, 15, 18, .62);
        backdrop-filter: blur(4px);
      }
      .site-update-dialog {
        width: min(400px, 100%); padding: 28px 24px; border-radius: 16px;
        background: #fff; color: #1a1a1a; text-align: center;
        box-shadow: 0 16px 48px rgba(0, 0, 0, .24);
        font: 16px/1.6 -apple-system, BlinkMacSystemFont, "Segoe UI",
          "PingFang SC", "Microsoft YaHei", sans-serif;
      }
      .site-update-dialog h2 { margin: 0 0 8px; font-size: 20px; }
      .site-update-dialog p { margin: 0; color: #666; }
      .site-update-dialog button {
        margin-top: 20px; padding: 10px 24px; border: 0; border-radius: 999px;
        background: #2563eb; color: #fff; cursor: pointer; font: inherit;
        font-weight: 700;
      }
      @media (prefers-color-scheme: dark) {
        .site-update-dialog { background: #1e1f24; color: #e8e8ea; }
        .site-update-dialog p { color: #a8a8ae; }
      }
    `
    document.head.append(style)

    const backdrop = document.createElement('div')
    backdrop.className = 'site-update-backdrop'
    backdrop.setAttribute('role', 'alertdialog')
    backdrop.setAttribute('aria-modal', 'true')
    backdrop.setAttribute('aria-labelledby', 'site-update-title')
    backdrop.innerHTML = `
      <div class="site-update-dialog">
        <h2 id="site-update-title">网站已更新</h2>
        <p>页面将在 <span class="site-update-countdown">${refreshDelay}</span> 秒后自动刷新，请稍候。</p>
        <button type="button">立即更新</button>
      </div>
    `
    document.body.append(backdrop)

    const reload = () => window.location.reload()
    backdrop.querySelector('button').addEventListener('click', reload)
    const countdown = backdrop.querySelector('.site-update-countdown')
    let remaining = refreshDelay
    const timer = window.setInterval(() => {
      remaining -= 1
      countdown.textContent = String(remaining)
      if (remaining <= 0) {
        window.clearInterval(timer)
        reload()
      }
    }, 1000)
  }

  async function checkForUpdate() {
    if (checking || updating) return
    checking = true

    try {
      const response = await fetch(`/version.json?t=${Date.now()}`, {
        cache: 'no-store',
        credentials: 'same-origin'
      })
      if (!response.ok) throw new Error(`Version check failed: HTTP ${response.status}`)

      const data = await response.json()
      if (typeof data.version !== 'string' || !data.version) {
        throw new Error('Version check returned an invalid version')
      }
      if (data.version !== currentVersion) showUpdateDialog()
    } catch (error) {
      console.warn('Unable to check for site updates.', error)
    } finally {
      checking = false
    }
  }

  checkForUpdate()
  window.setInterval(checkForUpdate, pollInterval)
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') checkForUpdate()
  })
})()
