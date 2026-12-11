export type Character = {
  id: string;
  age: number;
  birthdate: string;
  gender: string;
  name: string;
  occupation: string;
  portrait_path: string;
  phrases: string[];
  status: string;
};

export type Episode = {
  id: string;
  airdate: string;
  episode_number: number;
  image_path: string;
  name: string;
  season: number;
  synopsis: string;
  season_episode_number?: number;
  imdb_rating?: number | null;
  imdb_id?: string | null;
};

export type PaginatedResponse<T> = {
  count: number;
  next: string | null;
  prev: string | null;
  pages: number;
  results: T[];
};
