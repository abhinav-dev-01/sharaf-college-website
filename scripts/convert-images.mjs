import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const artifactDir = 'C:\\Users\\abhin\\.gemini\\antigravity\\brain\\ffdbd651-5eda-4fdc-af6f-5205045d21d8';
const outputDir = path.resolve(import.meta.dirname, '..', 'public', 'images');
fs.mkdirSync(outputDir, { recursive: true });

const MAPPING = [
  {
    src: 'kerala_college_campus_1797827417216.jpg',
    dest: 'sharaf-college-campus-padanna.webp',
    width: 1440,
  },
  {
    src: 'modern_indian_college_library_1797827399790.jpg',
    dest: 'sharaf-college-library.webp',
    width: 1200,
  },
  {
    src: 'microbiology_biotech_lab_1797827412233.jpg',
    dest: 'sharaf-college-microbiology-lab.webp',
    width: 1200,
  },
  {
    src: 'college_computer_lab_1797827399656.jpg',
    dest: 'sharaf-college-computer-lab.webp',
    width: 1200,
  },
  {
    src: 'college_seminar_hall_auditorium_1797827549570.jpg',
    dest: 'sharaf-college-seminar-hall.webp',
    width: 1200,
  },
  {
    src: 'kerala_college_sports_ground_1797827565689.jpg',
    dest: 'sharaf-college-campus-grounds.webp',
    width: 1200,
  },
];

async function convertAll() {
  for (const item of MAPPING) {
    const inputPath = path.join(artifactDir, item.src);
    const outputPath = path.join(outputDir, item.dest);
    await sharp(inputPath)
      .resize({ width: item.width, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toFile(outputPath);
    const stats = fs.statSync(outputPath);
    console.log(`Converted ${item.dest} (${Math.round(stats.size / 1024)} KB)`);
  }
}

convertAll().catch((err) => {
  console.error(err);
  process.exit(1);
});
