// main.js — titik masuk situs: jalankan perute hash saat DOM siap.
import { initRouter } from './ui/router.js';

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initRouter);
} else {
  initRouter();
}
