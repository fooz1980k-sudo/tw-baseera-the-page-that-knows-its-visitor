import { LitElement } from 'lit';
LitElement.registerSallaComponent = function (n) { if (!customElements.get(n)) customElements.define(n, this); };
await import('../dist/baseera-device.js');
await import('../dist/baseera-for-you.js');
await import('../dist/baseera-hero.js');
await import('../dist/baseera-lifecycle.js');
await import('../dist/baseera-sky.js');
await import('../dist/baseera-welcome-bar.js');
window.__ready = true;
