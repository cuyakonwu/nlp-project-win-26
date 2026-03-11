/**
 * Generate LaTeX code for including screenshots in the report
 *
 * Usage:
 *   node generate_latex_figures.js > figures.tex
 */

import { readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const SCREENSHOT_DIR = join(__dirname, 'screenshots');

function generateLatexFigures() {
  try {
    const files = readdirSync(SCREENSHOT_DIR).filter(f => f.endsWith('.png')).sort();

    console.log('% Auto-generated LaTeX figures for News From The Future screenshots\n');
    console.log('% Include this in your main .tex file\n\n');

    // Group by market
    const marketGroups = {};
    files.forEach(file => {
      const marketMatch = file.match(/^market_(\d+)_(.+?)_prob_(.+?)_(\d+)\.png$/);
      if (marketMatch) {
        const [, marketNum, marketName, probLevel, probValue] = marketMatch;
        const marketKey = `${marketNum}_${marketName}`;

        if (!marketGroups[marketKey]) {
          marketGroups[marketKey] = {
            marketNum,
            marketName: marketName.replace(/_/g, ' '),
            screenshots: []
          };
        }

        marketGroups[marketKey].screenshots.push({
          file,
          probLevel,
          probValue
        });
      }
    });

    // Generate LaTeX for each market
    Object.values(marketGroups).forEach(market => {
      console.log(`\\subsection{Market ${market.marketNum}: ${market.marketName}}`);
      console.log('');

      market.screenshots.forEach(shot => {
        const caption = `Article variant at ${shot.probValue}\\% market confidence (${shot.probLevel} probability)`;

        console.log('\\begin{figure}[H]');
        console.log('  \\centering');
        console.log(`  \\includegraphics[width=0.9\\textwidth]{screenshots/${shot.file}}`);
        console.log(`  \\caption{${caption}}`);
        console.log(`  \\label{fig:${shot.file.replace('.png', '')}}`);
        console.log('\\end{figure}');
        console.log('');
      });

      console.log('\\clearpage\n');
    });

    console.log('\n% Total screenshots: ' + files.length);

  } catch (error) {
    console.error('Error reading screenshot directory:', error.message);
    console.error('Make sure to run capture_screenshots.js first!');
  }
}

generateLatexFigures();
