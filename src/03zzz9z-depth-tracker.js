/* ===========================================================================
   DEPTH TRACKER — records what each later deepen() call adds to a lesson, so
   03zzz9z9z-restore-depth.js can swap a module's added content for another
   version without moving any knowledge check. Runs right after
   03zzz9z-lesson-depth.js and before the other depth modules.
   =========================================================================== */
const DEPTH_ADDED = {};
const deepenBase = deepen;
deepen = function (key, spec) { (DEPTH_ADDED[key] = DEPTH_ADDED[key] || []).push(spec); deepenBase(key, spec); };
