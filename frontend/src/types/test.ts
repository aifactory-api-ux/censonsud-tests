export interface TestBase {
  id: number;
  title: string;
  description?: string;
  created_by: number;
  created_at: string;
}

export interface TestCreate {
  title: string;
  description?: string;
}

export type TestOut = TestBase;
