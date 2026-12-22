[العربية](CONTRIBUTING.ar.md)

# Contributing to Bunyan

People use Bunyan to learn, so accuracy and clarity matter more than volume.

## What helps most

- Corrections to facts, mappings and references.
- Better Arabic, above all where a sentence still sounds translated.
- New patterns for recurring problems that the catalogue does not cover yet.
- New design exercises based on realistic systems.

## How the content works

The patterns, the glossary, the advisor and the catalogues are JSON files in the data folder. The pattern pages, the glossary pages, the pattern tables in the READMEs and the website data are built from them, so edit the data, then run the build and the tests:

```sh
npm run build
npm test
```

Do not edit a built page by hand. Its first line names the file it comes from.

## Writing rules

The tests check these rules, so a pull request that breaks one of them will fail.

- Write every text in English and in Arabic, with the same meaning, the same structure and the same numbers.
- Do not use long dashes anywhere. Write the sentence another way.
- In Arabic, put a full stop only at the end of a paragraph, a list item or a table cell, and join the clauses inside it with words such as `و`, `ف`, `ثم`, `أو`, `لأن`, `لذلك`, `أي`, `لكن`, `بينما` and `بل`.
- In Arabic, write no vowel signs and no semicolon, set the comma and the question mark against the word before them, and use the digits 0 to 9.
- Keep identifiers such as NIST SP 800-207 or T1078 in Latin letters.
- Follow the terms that regulators in the Arabian Gulf use, such as those of the Kuwait NBCC and the NCA ECC, unless a plainer word is in common use.
- Map every control to at least one NIST SP 800-53 control, and to CIS and ISO wherever a real match exists.

## Adding a pattern

1. Copy a file in data/patterns, give it the next number and fill in every field in both languages.
2. Add an English and an Arabic diagram in data/diagrams, then draw them for the website with node scripts/render-diagrams.mjs. It draws each one twice, as written for wide screens and top to bottom for phones. English diagrams flow left to right and Arabic ones right to left, each line of an Arabic label uses one script, and no Arabic line starts with a number. The script needs the Mermaid command line tool and the two fonts in docs/assets/fonts installed, because Mermaid measures the labels as it draws.
3. Add at least one rule in data/advisor.json that recommends the pattern, with its reason in both languages.
4. Run the build and the tests, and fix what fails.
5. Run npm run links to confirm that every reference opens.

## Commits and pull requests

Write commit messages as plain sentences that say what changed. Keep each pull request to one topic, and say in its description why the change is right, with a source for every fact.

## Conduct

Be kind and be precise. Review the work, not the person.
