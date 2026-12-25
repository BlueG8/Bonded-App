/**
 * Environment Variable Debug Utility
 * Use this to check if EmailJS environment variables are loaded in the browser.
 * Logs only whether each VITE_EMAILJS_* variable is set or missing. Never logs values.
 */

function emailJsVarStatus(value) {
  return value ? 'set' : 'NOT FOUND';
}

export function logEnvironmentVariables() {
  console.log('🔧 Vite Environment Variables (import.meta.env)');
  console.log('==================================================');

  console.log('\n📧 EmailJS Configuration:');
  console.log('VITE_EMAILJS_SERVICE_ID:', emailJsVarStatus(import.meta.env.VITE_EMAILJS_SERVICE_ID));
  console.log('VITE_EMAILJS_TEMPLATE_ID:', emailJsVarStatus(import.meta.env.VITE_EMAILJS_TEMPLATE_ID));
  console.log('VITE_EMAILJS_PUBLIC_KEY:', emailJsVarStatus(import.meta.env.VITE_EMAILJS_PUBLIC_KEY));

  console.log('\n🌐 ICP Configuration:');
  console.log('VITE_DFX_NETWORK:', import.meta.env.VITE_DFX_NETWORK || 'NOT FOUND');
  console.log('VITE_API_HOST:', import.meta.env.VITE_API_HOST || 'NOT FOUND');
  console.log('VITE_BACKEND_CANISTER_ID:', import.meta.env.VITE_BACKEND_CANISTER_ID || 'NOT FOUND');

  // Return EmailJS config status without values
  return {
    emailJSConfigured: !!(
      import.meta.env.VITE_EMAILJS_SERVICE_ID &&
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID &&
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    ),
    serviceId: emailJsVarStatus(import.meta.env.VITE_EMAILJS_SERVICE_ID),
    templateId: emailJsVarStatus(import.meta.env.VITE_EMAILJS_TEMPLATE_ID),
    publicKey: emailJsVarStatus(import.meta.env.VITE_EMAILJS_PUBLIC_KEY)
  };
}

// Auto-run in development mode
if (import.meta.env.DEV) {
  console.log('🚀 Development Mode - Auto-logging environment variables');
  logEnvironmentVariables();
}
