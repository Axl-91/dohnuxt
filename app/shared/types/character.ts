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

export type CharacterWithImg = Character & {
  img: string;
};
