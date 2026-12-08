/**
 * NewsDarshan - Calendar & Vedic Master Data Generator
 * Extracts canonical datasets from src/data/calendarData.ts & src/data/templesData.ts
 * and produces includes/calendar_data.php to guarantee 100% data parity between React and PHP SSR.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import esbuild from 'esbuild';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

async function run() {
  console.log('⚡ Generating includes/calendar_data.php from TypeScript master datasets...');

  // 1. Bundle calendarData.ts
  const calResult = await esbuild.build({
    entryPoints: [path.join(rootDir, 'src/data/calendarData.ts')],
    bundle: true,
    write: false,
    format: 'cjs',
    platform: 'node'
  });

  const calCode = calResult.outputFiles[0].text;
  const calMod = { exports: {} };
  const calFn = new Function('module', 'exports', 'require', calCode);
  calFn(calMod, calMod.exports, (pkg) => {
    if (pkg === 'react') return {};
    return {};
  });

  const {
    FESTIVALS_2027 = [],
    EKADASHI_2027 = [],
    PURNIMA_2027 = [],
    AMAVASYA_2027 = [],
    HOLIDAYS_2027 = [],
    BANK_HOLIDAYS_2027 = [],
    MUHURATS_2027 = [],
    ARTICLES_DATA = [],
    RASHIFAL_DATA = []
  } = calMod.exports;

  // 2. Bundle templesData.ts
  let FAMOUS_TEMPLES = [];
  try {
    const templeResult = await esbuild.build({
      entryPoints: [path.join(rootDir, 'src/data/templesData.ts')],
      bundle: true,
      write: false,
      format: 'cjs',
      platform: 'node'
    });
    const templeCode = templeResult.outputFiles[0].text;
    const templeMod = { exports: {} };
    const templeFn = new Function('module', 'exports', 'require', templeCode);
    templeFn(templeMod, templeMod.exports, () => ({}));
    FAMOUS_TEMPLES = templeMod.exports.FAMOUS_TEMPLES || [];
  } catch (err) {
    console.warn('⚠️ Could not bundle templesData:', err.message);
  }

  // 3. Bundle panchangEngine.ts for all 239 CITIES
  let CITIES = [];
  try {
    const panchangResult = await esbuild.build({
      entryPoints: [path.join(rootDir, 'src/data/panchangEngine.ts')],
      bundle: true,
      write: false,
      format: 'cjs',
      platform: 'node'
    });
    const panchangCode = panchangResult.outputFiles[0].text;
    const panchangMod = { exports: {} };
    const panchangFn = new Function('module', 'exports', 'require', panchangCode);
    panchangFn(panchangMod, panchangMod.exports, () => ({}));
    CITIES = panchangMod.exports.CITIES || [];
  } catch (err) {
    console.warn('⚠️ Could not bundle panchangEngine:', err.message);
  }

  // Format array to valid PHP syntax
  function toPhpValue(val, indent = '    ') {
    if (val === null || val === undefined) return 'null';
    if (typeof val === 'boolean') return val ? 'true' : 'false';
    if (typeof val === 'number') return String(val);
    if (typeof val === 'string') {
      const escaped = val.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
      return `'${escaped}'`;
    }
    if (Array.isArray(val)) {
      if (val.length === 0) return '[]';
      const items = val.map((item) => `${indent}    ${toPhpValue(item, indent + '    ')}`);
      return `[\n${items.join(',\n')}\n${indent}]`;
    }
    if (typeof val === 'object') {
      const keys = Object.keys(val);
      if (keys.length === 0) return '[]';
      const items = keys.map((k) => {
        const escapedKey = k.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
        return `${indent}    '${escapedKey}' => ${toPhpValue(val[k], indent + '    ')}`;
      });
      return `[\n${items.join(',\n')}\n${indent}]`;
    }
    return 'null';
  }

  const phpOutput = `<?php
/**
 * NewsDarshan - Master Calendar & Vedic Datasets
 * Auto-generated from src/data/calendarData.ts, src/data/templesData.ts & src/data/panchangEngine.ts
 * Guarantees 100% data parity between React Client and PHP Server-Side Rendering
 */

class CalendarData {
    public static array $FESTIVALS_2027 = ${toPhpValue(FESTIVALS_2027, '    ')};

    public static array $EKADASHI_2027 = ${toPhpValue(EKADASHI_2027, '    ')};

    public static array $PURNIMA_2027 = ${toPhpValue(PURNIMA_2027, '    ')};

    public static array $AMAVASYA_2027 = ${toPhpValue(AMAVASYA_2027, '    ')};

    public static array $HOLIDAYS_2027 = ${toPhpValue(HOLIDAYS_2027, '    ')};

    public static array $BANK_HOLIDAYS_2027 = ${toPhpValue(BANK_HOLIDAYS_2027, '    ')};

    public static array $MUHURATS_2027 = ${toPhpValue(MUHURATS_2027, '    ')};

    public static array $ARTICLES_DATA = ${toPhpValue(ARTICLES_DATA, '    ')};

    public static array $RASHIFAL_DATA = ${toPhpValue(RASHIFAL_DATA, '    ')};

    public static array $TEMPLES = ${toPhpValue(FAMOUS_TEMPLES, '    ')};

    public static array $CITIES = ${toPhpValue(CITIES, '    ')};

    /**
     * Find city by id across all 239 cities
     */
    public static function getCityById(string $id): ?array {
        $clean = strtolower(trim($id));
        foreach (self::$CITIES as $c) {
            if (isset($c['id']) && strtolower($c['id']) === $clean) {
                return $c;
            }
        }
        return null;
    }

    /**
     * Get festivals occurring in a specific month
     */
    public static function getFestivalsForMonth(int $year, int $month): array {
        $prefix = sprintf('%04d-%02d-', $year, $month);
        $results = [];
        foreach (self::$FESTIVALS_2027 as $f) {
            if (isset($f['date2027']) && strpos($f['date2027'], $prefix) === 0) {
                $results[] = $f;
            }
        }
        return $results;
    }

    /**
     * Get festival occurring on a specific date (YYYY-MM-DD)
     */
    public static function getFestivalForDate(string $dateStr): ?array {
        foreach (self::$FESTIVALS_2027 as $f) {
            if (isset($f['date2027']) && $f['date2027'] === $dateStr) {
                return $f;
            }
        }
        return null;
    }

    /**
     * Get Ekadashi for a specific date (YYYY-MM-DD)
     */
    public static function getEkadashiForDate(string $dateStr): ?array {
        foreach (self::$EKADASHI_2027 as $e) {
            if (isset($e['date2027']) && $e['date2027'] === $dateStr) {
                return $e;
            }
        }
        return null;
    }

    /**
     * Get Purnima for a specific date (YYYY-MM-DD)
     */
    public static function getPurnimaForDate(string $dateStr): ?array {
        foreach (self::$PURNIMA_2027 as $p) {
            if (isset($p['date2027']) && $p['date2027'] === $dateStr) {
                return $p;
            }
        }
        return null;
    }

    /**
     * Get Amavasya for a specific date (YYYY-MM-DD)
     */
    public static function getAmavasyaForDate(string $dateStr): ?array {
        foreach (self::$AMAVASYA_2027 as $a) {
            if (isset($a['date2027']) && $a['date2027'] === $dateStr) {
                return $a;
            }
        }
        return null;
    }

    /**
     * Find temple by slug/id
     */
    public static function getTempleById(string $id): ?array {
        foreach (self::$TEMPLES as $t) {
            if (isset($t['id']) && $t['id'] === $id) {
                return $t;
            }
        }
        return null;
    }

    /**
     * Find festival by slug
     */
    public static function getFestivalBySlug(string $slug): ?array {
        foreach (self::$FESTIVALS_2027 as $f) {
            if (isset($f['slug']) && $f['slug'] === $slug) {
                return $f;
            }
        }
        return null;
    }

    /**
     * Find Ekadashi by slug
     */
    public static function getEkadashiBySlug(string $slug): ?array {
        foreach (self::$EKADASHI_2027 as $e) {
            if (isset($e['slug']) && $e['slug'] === $slug) {
                return $e;
            }
        }
        return null;
    }

    /**
     * Find Muhurat category by slug
     */
    public static function getMuhuratBySlug(string $slug): ?array {
        foreach (self::$MUHURATS_2027 as $m) {
            if (isset($m['slug']) && $m['slug'] === $slug) {
                return $m;
            }
        }
        return null;
    }

    /**
     * Find editorial article by slug
     */
    public static function getArticleBySlug(string $slug): ?array {
        foreach (self::$ARTICLES_DATA as $a) {
            if (isset($a['slug']) && $a['slug'] === $slug) {
                return $a;
            }
        }
        return null;
    }

    /**
     * Find Rashifal sign by rashiId (accepts both 'mesha' and 'mesha-rashi')
     */
    public static function getRashiById(string $id): ?array {
        $cleanId = preg_replace('/-rashi$/', '', strtolower(trim($id)));
        foreach (self::$RASHIFAL_DATA as $r) {
            if (isset($r['rashiId']) && strtolower($r['rashiId']) === $cleanId) {
                return $r;
            }
        }
        return null;
    }
}
`;

  const targetFile = path.join(rootDir, 'includes/calendar_data.php');
  fs.writeFileSync(targetFile, phpOutput, 'utf8');
  console.log(`✅ includes/calendar_data.php successfully generated! (${phpOutput.length} bytes)`);
}

run().catch((err) => {
  console.error('❌ Error generating calendar data:', err);
  process.exit(1);
});
