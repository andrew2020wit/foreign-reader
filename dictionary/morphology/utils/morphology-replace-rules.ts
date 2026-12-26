import { IMorphologyReplaceRule } from './morphology-replace-rule.interface';

/** Consonants that are doubled before `-ed` and `-ing`: `stopped`, `travelling`. */
const doubledConsonants = ['b', 'd', 'g', 'k', 'l', 'm', 'n', 'p', 'r', 's', 't', 'v', 'z'];

/**
 * Built-in rules for the regular forms of English words.
 * The order matters: the first word that is in the dictionary is shown, the others go to "See also".
 */
export const morphologyReplaceRules: IMorphologyReplaceRule[] = [
  { ruleId: 'Possessive', index: -2, pattern: "'s", replace: '' },
  { ruleId: 'PossessiveTypographic', index: -2, pattern: '’s', replace: '' },

  // special endings go before the plain `-s`: `axes` is `axe` or `ax`, but `sexes` is not `sexe`
  { ruleId: 'PluralNounIES', index: -3, pattern: 'ies', replace: 'y' },
  { ruleId: 'PluralNounMEN', index: -3, pattern: 'men', replace: 'man' },
  { ruleId: 'PluralNounSES', index: -4, pattern: 'sses', replace: 'ss' },
  { ruleId: 'PluralNounXES', index: -3, pattern: 'xes', replace: 'x' },
  { ruleId: 'PluralNounCHES', index: -4, pattern: 'ches', replace: 'ch' },
  { ruleId: 'PluralNounSHES', index: -4, pattern: 'shes', replace: 'sh' },
  { ruleId: 'PluralNounS', index: -1, pattern: 's', replace: '' },
  { ruleId: 'PluralNounES', index: -2, pattern: 'es', replace: '' },
  { ruleId: 'PluralNounVES', index: -3, pattern: 'ves', replace: 'f' },
  { ruleId: 'PluralNounVESWithE', index: -3, pattern: 'ves', replace: 'fe' },

  { ruleId: 'AdverbILY', index: -3, pattern: 'ily', replace: 'y' },
  { ruleId: 'AdverbICALLY', index: -4, pattern: 'ally', replace: '' },
  { ruleId: 'AdverbBLY', index: -3, pattern: 'bly', replace: 'ble' },
  { ruleId: 'Adverb', index: -2, pattern: 'ly', replace: '' },

  // the word with `e` goes first: `lived` is `live`, not `liv`
  { ruleId: 'VerbIed', index: -3, pattern: 'ied', replace: 'y' },
  { ruleId: 'VerbEEd', index: -2, pattern: 'ed', replace: 'e' },
  { ruleId: 'VerbEd', index: -2, pattern: 'ed', replace: '' },
  ...doubledConsonants.map(
    (consonant): IMorphologyReplaceRule => ({
      ruleId: 'VerbDoubledConsonantEd',
      index: -4,
      pattern: `${consonant}${consonant}ed`,
      replace: consonant,
    }),
  ),

  { ruleId: 'VerbEIng', index: -3, pattern: 'ing', replace: 'e' },
  { ruleId: 'VerbIng', index: -3, pattern: 'ing', replace: '' },
  ...doubledConsonants.map(
    (consonant): IMorphologyReplaceRule => ({
      ruleId: 'VerbDoubledConsonantIng',
      index: -5,
      pattern: `${consonant}${consonant}ing`,
      replace: consonant,
    }),
  ),

  // there are no rules for a doubled consonant: `bigger` is an exception of WordNet, and `letter` is not a form of `let`
  { ruleId: 'ComparativeY', index: -3, pattern: 'ier', replace: 'y' },
  { ruleId: 'ComparativeE', index: -2, pattern: 'er', replace: 'e' },
  { ruleId: 'Comparative', index: -2, pattern: 'er', replace: '' },
  { ruleId: 'SuperlativeY', index: -4, pattern: 'iest', replace: 'y' },
  { ruleId: 'SuperlativeE', index: -3, pattern: 'est', replace: 'e' },
  { ruleId: 'Superlative', index: -3, pattern: 'est', replace: '' },

  { ruleId: 'NessSuffixY', index: -5, pattern: 'iness', replace: 'y' },
  { ruleId: 'NessSuffix', index: -4, pattern: 'ness', replace: '' },
  { ruleId: 'MentSuffix', index: -4, pattern: 'ment', replace: '' },
];
