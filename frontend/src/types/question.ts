export interface QuestionBase {
  id: number;
  test_id: number;
  text: string;
  options: string[];
  correct_option: number;
}

export interface QuestionCreate {
  test_id: number;
  text: string;
  options: string[];
  correct_option: number;
}

export type QuestionOut = QuestionBase;
