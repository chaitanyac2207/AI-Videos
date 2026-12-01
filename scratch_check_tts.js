import fs from 'fs';
const s = JSON.parse(fs.readFileSync('src/AICourseV7/script.te.json', 'utf8'));

s.forEach((sc, i) => {
  console.log(`\n=== Scene ${i}: ${sc.id} (${sc.title}) [${sc.lines.length} lines] ===`);
  sc.lines.forEach((l, k) => {
    // Check if line contains code syntax or weird symbols that TTS might read awkwardly
    if (/[=\[\]{}()<>_\/\\*]/.test(l) || l.includes('"') || l.includes("'")) {
      console.log(`  Line ${k}: ${l}`);
    }
  });
});
