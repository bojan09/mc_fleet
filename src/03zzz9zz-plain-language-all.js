/* ===========================================================================
   PLAIN LANGUAGE, EVERY LEVEL (December 2026)
   Runs the plain-language pass (03zz8) once more, last, so that
   - text added by the depth and audit modules gets its abbreviation links, and
   - Advanced and Expert lessons link the first use of each abbreviation in a
     lesson too. Learners often open an Advanced lesson straight from search
     or a trainer's assignment, without the Beginner lesson that defined it.
   =========================================================================== */
plainLanguagePass(() => true);
