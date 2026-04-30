export interface TestResultBase {
  id: number;
  test_id: number;
  user_id: number;
  score: number;
  submitted_at: string;
}

export interface TestResultCreate {
  test_id: number;
  answers: number[];
}

export type TestResultOut = TestResultBase;
