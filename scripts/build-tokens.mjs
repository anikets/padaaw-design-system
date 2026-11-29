import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// const fs = require("fs");
// const path = require("path");

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const filePath = path.join(__dirname, '../tokens/tokens.json');

const tokenToStr = (token, fallbackTokens, theme = 'light') => {
    let str = '';
    if (!token.value[theme].startsWith('{')) {
        str = `--${token.name}: ${token.value[theme]}; `;
    } else {
        // handle reference
        // remove first and last character from the name
        const referenceName = token.value[theme].slice(1, -1);
        const referenceToken = fallbackTokens.find(t => t.name === referenceName);
        if (referenceToken) {
            str = `--${token.name}: ${referenceToken.value[theme]}; `;
        } else {
            console.warn(`Reference token not found for ${token.value[theme]} in ${token.name} `);
        }
    }
    return str;
};

fs.readFile(filePath, 'utf8', (err, data) => {
  if (err) {
    console.error('Error reading the file:', err);
    return;
  }

  let parsedData = {};
  try {
    parsedData.colorTokens = JSON.parse(data).color.tokens;
    parsedData.typeFamilies = JSON.parse(data).type.families;
    parsedData.typeGroups = JSON.parse(data).type.groups;
    parsedData.spacingTokens = JSON.parse(data).spacing.tokens;
    parsedData.radiusTokens = JSON.parse(data).radius.tokens;
    parsedData.shadowTokens = JSON.parse(data).shadow.tokens;
    parsedData.layoutTokens = JSON.parse(data).layout.tokens;
  } catch (parseError) {
    console.error('Error parsing JSON:', parseError);
  }
  const filePathToWrite = path.join(__dirname, '../src/styles/tokens.css');
  let rootAndLight = ':root, [data-theme="light"] { ';
  let dark = '[data-theme="dark"] { ';
  let root = ':root { ';

  const { colorTokens, shadowTokens, typeFamilies } = parsedData;
  colorTokens.forEach((token) => {
    const tokenString = tokenToStr(token, colorTokens);
    if (tokenString) {
        rootAndLight += tokenString;
    }
  });
  shadowTokens.forEach((token) => {
    const tokenString = tokenToStr(token, shadowTokens);
    if (tokenString) {
        rootAndLight += tokenString;
    }
  });
  rootAndLight += '}\n';

  colorTokens.forEach((token) => {
    const tokenString = tokenToStr(token, colorTokens, 'dark');
    if (tokenString) {
        dark += tokenString;
    }
  });
  shadowTokens.forEach((token) => {
    const tokenString = tokenToStr(token, shadowTokens, 'dark');
    if (tokenString) {
        dark += tokenString;
    }
  });
  dark += '}\n';

  Object.entries(parsedData.typeFamilies).forEach(([key, value]) => {
    root += `--font-family-${key}: ${value}; `;
  });
  root += '}\n';

  const newFileStr = `${rootAndLight}\n\n${dark}\n\n${root}\n`;
  fs.writeFile(filePathToWrite, newFileStr, (err) => {
    if (err) {
      console.error('Error writing the file:', err);
      return;
    }
    console.info(`${filePathToWrite} file written successfully!`);
  });
});
