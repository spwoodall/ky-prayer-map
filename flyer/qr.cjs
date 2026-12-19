// Writes qr-pray.svg / qr-pray.png for https://trinityhill.org/pray (uses the ui repo's qrcode package).
const QR = require('/Users/stephenwoodall/payhoa/ui/node_modules/qrcode');
const url = 'https://trinityhill.org/pray', opts = { errorCorrectionLevel: 'M', margin: 2, color: { dark: '#313567', light: '#ffffff' } };
(async () => {
  require('fs').writeFileSync(__dirname + '/qr-pray.svg', await QR.toString(url, { ...opts, type: 'svg' }));
  await QR.toFile(__dirname + '/qr-pray.png', url, { ...opts, width: 1200 });
  console.log('qr-pray.svg, qr-pray.png ->', url);
})();
