
export enum Voltage {
  MV = 'mv',
  LV = 'lv',
  NONE = '',
}

export enum NetworkType {
  WIRE = 'wire',
  SELF_SUPPORTING = 'self-supporting',
  NONE = '',
}

export enum BuildingType {
    NONE = '',
    VILLA = 'villa', // ساختمان ویلایی / با حیاط
    NO_YARD = 'no_yard', // ساختمان بدون حیاط
    AGRICULTURAL = 'agricultural', // کشاورزی
    COMMERCIAL = 'commercial', // تجاری
    GUARD_ROOM = 'guard_room', // اتاقک سرایداری
}

export enum AnswerState {
  UNANSWERED = 'unanswered',
  YES = 'yes',
  NO = 'no',
}

export interface Question {
  id: string;
  text: string;
  passingAnswer: AnswerState.YES | AnswerState.NO;
  subQuestions?: {
    [AnswerState.YES]?: Question[];
    [AnswerState.NO]?: Question[];
  };
}

export interface Rule {
  id: string;
  voltage: Voltage;
  // FIX: Made networkType optional to allow rules that apply to all network types, resolving the error in constants/rules.ts.
  networkType?: NetworkType;
  buildingType?: BuildingType;
  description: string;
  fullText: string;
  questions: Question[];
}

export type Answers = Record<string, AnswerState>;