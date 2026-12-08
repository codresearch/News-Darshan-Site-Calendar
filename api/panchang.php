<?php
/**
 * NewsDarshan - /api/panchang Endpoint
 * Query parameters:
 * ?date=YYYY-MM-DD
 * ?city=delhi (or any supported city ID)
 */

require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../includes/seo_engine.php';
require_once __DIR__ . '/../includes/panchang_calc.php';

$dateStr = $_GET['date'] ?? date('Y-m-d');
$cityId = strtolower($_GET['city'] ?? 'delhi');

try {
    $dateObj = new DateTime($dateStr);
} catch (Exception $e) {
    $dateObj = new DateTime();
}

$panchang = PanchangCalculator::calculate($dateObj, $cityId);

echo json_encode([
    'success' => true,
    'data' => $panchang
], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
