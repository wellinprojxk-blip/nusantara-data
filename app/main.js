// main.js — site entry point: run the hash router once the DOM is ready.
import { initRouter } from './ui/router.js';

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initRouter);
} else {
  initRouter();
}
