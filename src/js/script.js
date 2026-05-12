"use strict"

import { initInputMode } from './inputMode';
import { initDropdowns } from './dropdownMenu';
import { initEffects } from './effects';
import { formUtils } from './formUtils';
import { initUtils } from './initUtils';
import { initLoadAnimation } from './appInit';
import { playground } from './playground';
// ===========================================================================================
// -----------------------------
// ГОЛОВНИЙ ЗАПУСК
// -----------------------------
function initApp() {
  initInputMode();
  initLoadAnimation();
  initUtils();
  playground();
  // initDropdowns()
  // initEffects()
  // movingElements()
  // formUtils()
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
















