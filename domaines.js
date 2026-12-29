'use strict';

// domaines.js - Liste officielle des 12 domaines d'activité de RegistreTPE
// Source unique, utilisée par verifVcard.js, exportVcard.js, afficher.js et chrono.js.
const DOMAINES = Object.freeze([
  'Nettoyage de locaux',
  'Portiques de sécurité',
  'Sécurité électronique',
  'Transport',
  'Travaux et aménagement',
  'Véhicules Utilitaires Légers',
  'Comptabilité et gestion',
  'Cession et transmission entreprise',
  'Permanence Téléphonique',
  'Recouvrement amiable et judiciaire',
  'Boissons et fontaine à eau',
  'Imprimante Multifonction & Photocopieur'
]);

module.exports = { DOMAINES };