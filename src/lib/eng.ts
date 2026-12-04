// Parser for RASP .eng motor files (the format rocket-sim reads).
// Header line: name diameter(mm) length(mm) delays propellant-mass(kg) total-mass(kg) maker.
// Then "time thrust" pairs in seconds and newtons.

export type Motor = {
  name: string;
  maker: string;
  points: { t: number; f: number }[];
};

export function parseEng(text: string): Motor {
  const lines = text
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith(";"));
  const [header, ...rows] = lines;
  const parts = header.split(/\s+/);
  const points = rows.map((row) => {
    const [t, f] = row.split(/\s+/).map(Number);
    return { t, f };
  });
  return { name: parts[0], maker: parts[parts.length - 1], points };
}
