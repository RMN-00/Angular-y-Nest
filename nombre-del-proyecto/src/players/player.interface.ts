export interface Player {
  name: string;
  imgURL: string;
  info: string;
}

/**
 * Shape returned by the public demo API (https://dummyjson.com/users).
 * Only the fields the app needs are declared.
 */
export interface DummyJsonUser {
  firstName: string;
  lastName: string;
  age: number;
  image: string;
  address?: {
    city?: string;
  };
}

export interface DummyJsonUsersResponse {
  users: DummyJsonUser[];
  total: number;
  skip: number;
  limit: number;
}
