export type WaterLog = {
  id: string;
  ml: number;
  time: string; // "HH:MM"
};

export type Medicine = {
  id: string;
  name: string;
  dose: string; // ex.: "50 mg"
  quantity: string; // ex.: "1 comprimido"
  time: string; // "HH:MM"
  taken: boolean;
};
