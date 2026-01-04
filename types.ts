
export interface Conjugation {
  io: string;
  tu: string;
  lui_lei: string;
  noi: string;
  voi: string;
  loro: string;
}

export interface Verb {
  infinitive: string;
  translation: string;
  present: Conjugation;
}

export type PronounKey = keyof Conjugation;

export const PRONOUN_LABELS: Record<PronounKey, string> = {
  io: 'Io',
  tu: 'Tu',
  lui_lei: 'Lui/Lei',
  noi: 'Noi',
  voi: 'Voi',
  loro: 'Loro',
};
