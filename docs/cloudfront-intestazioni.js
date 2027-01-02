// Intestazioni di sicurezza di www.fr-busato.it.
// CloudFront Function "intestazioni-sicurezza-sito", evento viewer response, runtime 2.0.
// La copia che gira e' in AWS: questa va cambiata insieme a quella (docs/deploy-aws.md, par. 5).
// Le altre intestazioni le mette la politica gestita SecurityHeadersPolicy, che resta collegata
// e passa prima della funzione.
function handler(event) {
  var response = event.response;
  var headers = response.headers;
  var host = event.request.headers.host ? event.request.headers.host.value : '';

  // Gli stili solo dai file .css: uno stile scritto dentro una pagina viene bloccato dal browser.
  // Il permesso c'era per le pagine di prima, tolto il 2027-01-02 (provato su 21 pagine).
  headers['content-security-policy'] = {
    value: "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'"
  };
  headers['permissions-policy'] = {
    value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()'
  };
  headers['cross-origin-opener-policy'] = { value: 'same-origin' };

  // Solo su www: dal dominio senza www varrebbe per tutti i sottodomini, e va deciso a parte.
  if (host === 'www.fr-busato.it') {
    headers['strict-transport-security'] = { value: 'max-age=31536000; includeSubDomains' };
  }
  return response;
}
