// Google Analytics setup. gtag.js itself is loaded by a <script async> tag in index.html.
// Kept in a module rather than an inline <script> so the Content-Security-Policy
// in firebase.json can forbid inline scripts.
const GA_ID = 'G-16TKL0D3DB'

window.dataLayer = window.dataLayer || []
window.gtag = function gtag() {
  // gtag.js expects the arguments object itself, not an array
  window.dataLayer.push(arguments)
}
window.gtag('js', new Date())
window.gtag('config', GA_ID)
