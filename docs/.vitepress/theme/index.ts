import DefaultTheme from 'vitepress/theme'
import { inBrowser, type Theme } from 'vitepress'
import './oxide.css'

export default {
  extends: DefaultTheme,
  enhanceApp() {
    if (!inBrowser) return
    const root = document.documentElement
    const sync = () => { root.dataset.theme = root.classList.contains('dark') ? 'dark' : 'light' }
    sync()
    new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ['class'] })
  },
} satisfies Theme
