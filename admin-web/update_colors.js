const fs = require('fs');
const path = require('path');

function replaceColors(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      replaceColors(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts') || fullPath.endsWith('.css')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      const original = content;
      content = content.replace(/#FF5A5A/gi, '#FFD400');
      content = content.replace(/#ff4040/gi, '#E6BE00');
      content = content.replace(/#E63946/gi, '#CCAA00');
      
      // Fix some contrast issues: white text on yellow (#FFD400) is hard to read.
      // So let's change text-white to text-[#111111] when it's on the primary button/bg.
      // E.g. bg-[#FFD400] text-white -> bg-[#FFD400] text-[#111111]
      content = content.replace(/bg-\[#FFD400\] text-white/g, 'bg-[#FFD400] text-[#111111]');
      
      if (content !== original) {
        fs.writeFileSync(fullPath, content);
        console.log(`Updated ${fullPath}`);
      }
    }
  }
}

replaceColors('./src');
