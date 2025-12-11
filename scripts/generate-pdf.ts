import puppeteer, { type Browser } from 'puppeteer';
import { mkdir } from 'fs/promises';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIST_DIR = join(__dirname, '../dist');
const PDF_NAME = 'Johannes_Krumm_CV.pdf';

interface PdfConfig {
  inputPath: string;
  outputPath: string;
  label: string;
}

const configs: PdfConfig[] = [
  {
    inputPath: join(DIST_DIR, 'index.html'),
    outputPath: join(DIST_DIR, PDF_NAME),
    label: 'Public',
  },
  {
    inputPath: join(DIST_DIR, 'sensitive/index.html'),
    outputPath: join(DIST_DIR, 'sensitive', PDF_NAME),
    label: 'Sensitive',
  },
];

async function generatePdf(browser: Browser, config: PdfConfig): Promise<void> {
  const page = await browser.newPage();

  // Navigate to the local HTML file
  await page.goto(`file://${config.inputPath}`, {
    waitUntil: 'networkidle0',
  });

  // Ensure output directory exists
  const outputDir = dirname(config.outputPath);
  await mkdir(outputDir, { recursive: true });

  // Generate PDF
  await page.pdf({
    path: config.outputPath,
    format: 'A4',
    margin: { top: '0', right: '0', bottom: '0', left: '0' },
    printBackground: true,
    preferCSSPageSize: true,
  });

  console.log(`✓ ${config.label}: ${config.outputPath}`);
  await page.close();
}

async function main(): Promise<void> {
  console.log('Generating PDFs...\n');

  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  try {
    for (const config of configs) {
      await generatePdf(browser, config);
    }
    console.log('\n✓ PDF generation complete!');
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error('PDF generation failed:', error);
  process.exit(1);
});
