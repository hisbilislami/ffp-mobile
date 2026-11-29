# Flat-values codemod dry-run

Corpus: `src`.

Statically safe conversions were written in place. Flagged legacy syntax remains for manual migration.

## Summary

- 0 conversion sites found
- 0 converted with no open questions
- 0 need relocation because the authored target or host cannot evaluate the conversion
- 0 have an unverified host type
- 0 use properties that cannot carry flat clauses
- 0 have nothing to convert until the runtime catches up (see below)
- 0 have syntax or ordering flags for manual work
- 0 have configuration warnings for manual review
- 0 source files skipped by `.tamagui-flat-values-ignore` markers
- 0 JSX sites: 0 clean, 0 need review
- 0 styled config sites: 0 clean, 0 need review
- 0 functional variant sites found
- 0 functional variants have automatic styled.dynamic rewrites
- 0 functional variants need manual migration
- 0 Sheet.Frame sites rewritten to Sheet.Container plus Sheet.Background
- 0 Sheet.Frame sites need a human to place a spread or a styled target
- 0 v2 transition values rewritten to the v3 spelling
- 0 v2 transition values need a hand migration

### Functional variant flag reasons

- none

### Remaining manual migration

0 of 0 files have no legacy condition object, flagged functional variant, or flagged Sheet.Frame left after
conversion. V3 has no compatibility setting; finish the remaining files directly:
every file in this corpus is fully migrated.

### Flag reasons

- none

### Configuration warning reasons

- none
