const API_BASE = "https://hp-api.onrender.com";

export type HPCharacter = {
  id: string;
  name: string;
  alternate_names: string[];
  species: string;
  gender: string;
  house: string;
  dateOfBirth: string | null;
  yearOfBirth: number | null;
  wizard: boolean;
  ancestry: string;
  eyeColour: string;
  hairColour: string;
  wand: { wood: string; core: string; length: number | null };
  patronus: string;
  hogwartsStudent: boolean;
  hogwartsStaff: boolean;
  actor: string;
  alternate_actors: string[];
  alive: boolean;
  image: string;
};

export async function fetchFirst12Characters(): Promise<HPCharacter[]> {
  const res = await fetch(`${API_BASE}/api/characters`, {
    next: { revalidate: 60 },
  });
  if (!res.ok) return [];
  const data: HPCharacter[] = await res.json();
  return data.slice(0, 12);
}

export async function fetchCharacterById(
  id: string
): Promise<HPCharacter | null> {
  const res = await fetch(`${API_BASE}/api/character/${id}`, {
    next: { revalidate: 60 },
  });
  if (!res.ok) return null;
  const data = await res.json();
  if (Array.isArray(data) && data.length > 0) return data[0] as HPCharacter;
  if (data && typeof data === "object" && !Array.isArray(data))
    return data as HPCharacter;
  return null;
}

const BgColorHouses: Record<string, string> = {
  Gryffindor: "bg-[#740001]",
  Slytherin: "bg-[#1A472A]",
  Ravenclaw: "bg-[#0E1A40]",
  Hufflepuff: "bg-[#FFD800]",
  NoHouse: "bg-[#D1D5DB]",
};

const BorderColorHouses: Record<string, string> = {
  Gryffindor: "border-[#740001]",
  Slytherin: "border-[#1A472A]",
  Ravenclaw: "border-[#0E1A40]",
  Hufflepuff: "border-[#FFD800]",
  NoHouse: "border-[#D1D5DB]",
};

export function getHouseBgClass(house: string): string {
  return BgColorHouses[house?.trim() || "NoHouse"] ?? BgColorHouses.NoHouse;
}

export function getHouseBorderClass(house: string): string {
  return BorderColorHouses[house?.trim() || "NoHouse"] ?? BorderColorHouses.NoHouse;
}
