/* ===========================================================================
   PLAIN LANGUAGE, EVERY LEVEL (December 2026)
   Runs the plain-language pass (03zz8) once more, last, so that
   - text added by the depth and audit modules gets its abbreviation links, and
   - Advanced and Expert lessons link the first use of each abbreviation in a
     lesson too. Learners often open an Advanced lesson straight from search
     or a trainer's assignment, without the Beginner lesson that defined it.
   =========================================================================== */
// Abbreviations that got glossary entries in the Dec 2026 audit (src/05zz9c2-audit-glossary.js).
// SMS is left out on purpose: in lessons it usually means a text message.
Object.assign(PLAIN_TERMS, { PTO: 'PTO', NOx: 'NOx', TPMS: 'TPMS', KPI: 'KPI', CDL: 'CDL', MRO: 'MRO', BASIC: 'BASIC', CPDP: 'CPDP', STAA: 'STAA', MFA: 'Multi-factor authentication', SLC: 'Shipper load and count' });
plainLanguagePass(() => true);
