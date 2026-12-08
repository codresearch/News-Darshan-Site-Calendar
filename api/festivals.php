<?php
/**
 * NewsDarshan - /api/festivals Endpoint
 * Query parameters:
 * ?year=2027
 * ?category=Major|Deity|Vrat|all
 */

require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../config/db.php';

$year = isset($_GET['year']) ? (int)$_GET['year'] : 2027;
$category = $_GET['category'] ?? 'all';

// Load default 2027 canonical festivals list
$defaultFestivals = [
    [
        'id' => 'makar-sankranti-2027',
        'slug' => 'makar-sankranti-2027',
        'name' => 'Makar Sankranti',
        'nameHi' => 'मकर संक्रांति',
        'date2027' => '2027-01-14',
        'dayOfWeek2027' => 'Thursday',
        'category' => 'Sankranti',
        'deity' => 'Surya Dev',
        'tithiText' => 'Magha Krishna Saptami',
        'hinduMonth' => 'Pausha / Magha',
        'summary' => 'Makar Sankranti marks the auspicious transition of the Sun into Makara (Capricorn) and Uttarayana commencement.'
    ],
    [
        'id' => 'vasant-panchami-2027',
        'slug' => 'vasant-panchami-2027',
        'name' => 'Vasant Panchami (Saraswati Puja)',
        'nameHi' => 'बसंत पंचमी',
        'date2027' => '2027-02-11',
        'dayOfWeek2027' => 'Thursday',
        'category' => 'Deity',
        'deity' => 'Maa Saraswati',
        'tithiText' => 'Magha Shukla Panchami',
        'hinduMonth' => 'Magha',
        'summary' => 'Arrival of spring and worship of Maa Saraswati, goddess of wisdom, learning, music, and arts.'
    ],
    [
        'id' => 'maha-shivratri-2027',
        'slug' => 'maha-shivratri-2027',
        'name' => 'Maha Shivratri',
        'nameHi' => 'महाशिवरात्रि',
        'date2027' => '2027-02-25',
        'dayOfWeek2027' => 'Thursday',
        'category' => 'Major',
        'deity' => 'Bhagwan Shiva',
        'tithiText' => 'Phalguna Krishna Chaturdashi',
        'hinduMonth' => 'Phalguna',
        'summary' => 'The great sacred night of Shiva and Parvati divine union with all-night vigil (Jagaran) and Char Pahar Rudrabhishekam.'
    ],
    [
        'id' => 'holi-2027',
        'slug' => 'holi-2027',
        'name' => 'Holi (Rangwali Holi)',
        'nameHi' => 'होली',
        'date2027' => '2027-03-22',
        'dayOfWeek2027' => 'Monday',
        'category' => 'Major',
        'deity' => 'Radha Krishna & Vishnu',
        'tithiText' => 'Chaitra Krishna Pratipada',
        'hinduMonth' => 'Phalguna / Chaitra',
        'summary' => 'Festival of colors celebrating the victory of devotion (Bhakt Prahlad) and the divine love of Radha-Krishna.'
    ],
    [
        'id' => 'gudi-padwa-2027',
        'slug' => 'gudi-padwa-ugadi-2027',
        'name' => 'Gudi Padwa / Ugadi',
        'nameHi' => 'गुड़ी पड़वा / उगादी',
        'date2027' => '2027-04-07',
        'dayOfWeek2027' => 'Wednesday',
        'category' => 'Major',
        'deity' => 'Brahma, Rama, Durga',
        'tithiText' => 'Chaitra Shukla Pratipada',
        'hinduMonth' => 'Chaitra',
        'summary' => 'Vedic Hindu New Year marking Vikram Samvat 2084 and commencement of 9-day Chaitra Navratri.'
    ],
    [
        'id' => 'ram-navami-2027',
        'slug' => 'ram-navami-2027',
        'name' => 'Ram Navami',
        'nameHi' => 'राम नवमी',
        'date2027' => '2027-04-16',
        'dayOfWeek2027' => 'Friday',
        'category' => 'Deity',
        'deity' => 'Bhagwan Rama',
        'tithiText' => 'Chaitra Shukla Navami',
        'hinduMonth' => 'Chaitra',
        'summary' => 'Appearance day of Maryada Purushottam Lord Rama at midday in Ayodhya.'
    ],
    [
        'id' => 'akshaya-tritiya-2027',
        'slug' => 'akshaya-tritiya-2027',
        'name' => 'Akshaya Tritiya (Akha Teej)',
        'nameHi' => 'अक्षय तृतीया',
        'date2027' => '2027-05-09',
        'dayOfWeek2027' => 'Sunday',
        'category' => 'Major',
        'deity' => 'Vishnu & Lakshmi',
        'tithiText' => 'Vaishakha Shukla Tritiya',
        'hinduMonth' => 'Vaishakha',
        'summary' => 'Day of imperishable prosperity, charity, and gold purchase. Opening of Badrinath portals.'
    ],
    [
        'id' => 'raksha-bandhan-2027',
        'slug' => 'raksha-bandhan-2027',
        'name' => 'Raksha Bandhan',
        'nameHi' => 'रक्षाबंधन',
        'date2027' => '2027-08-17',
        'dayOfWeek2027' => 'Tuesday',
        'category' => 'Major',
        'deity' => 'Surya & Varuna',
        'tithiText' => 'Shravana Shukla Purnima',
        'hinduMonth' => 'Shravana',
        'summary' => 'Celebration of sacred protective bond between brothers and sisters. Also Narali Purnima.'
    ],
    [
        'id' => 'krishna-janmashtami-2027',
        'slug' => 'krishna-janmashtami-2027',
        'name' => 'Krishna Janmashtami',
        'nameHi' => 'कृष्ण जन्माष्टमी',
        'date2027' => '2027-08-25',
        'dayOfWeek2027' => 'Wednesday',
        'category' => 'Major',
        'deity' => 'Bhagwan Krishna',
        'tithiText' => 'Bhadrapada Krishna Ashtami',
        'hinduMonth' => 'Bhadrapada',
        'summary' => 'Midnight birth of Lord Krishna in Mathura with fasting, Dahi Handi, and Rohini nakshatra puja.'
    ],
    [
        'id' => 'ganesh-chaturthi-2027',
        'slug' => 'ganesh-chaturthi-2027',
        'name' => 'Ganesh Chaturthi (Vinayaka Chavithi)',
        'nameHi' => 'गणेश चतुर्थी',
        'date2027' => '2027-09-04',
        'dayOfWeek2027' => 'Saturday',
        'category' => 'Major',
        'deity' => 'Bhagwan Ganesha',
        'tithiText' => 'Bhadrapada Shukla Chaturthi',
        'hinduMonth' => 'Bhadrapada',
        'summary' => '10-day Ganeshotsav festival celebrating the arrival of Lord Ganesha with grand modak offerings.'
    ],
    [
        'id' => 'sharad-navratri-2027',
        'slug' => 'sharad-navratri-2027',
        'name' => 'Sharad Navratri (Ghatasthapana)',
        'nameHi' => 'शारदीय नवरात्रि',
        'date2027' => '2027-10-01',
        'dayOfWeek2027' => 'Friday',
        'category' => 'Major',
        'deity' => 'Navdurga',
        'tithiText' => 'Ashwina Shukla Pratipada',
        'hinduMonth' => 'Ashwina',
        'summary' => 'Nine holy nights of Maa Durga worship with Ghatasthapana, Dandiya, Garba, and Durga Puja.'
    ],
    [
        'id' => 'dussehra-2027',
        'slug' => 'vijayadashami-dussehra-2027',
        'name' => 'Dussehra (Vijayadashami)',
        'nameHi' => 'दशहरा / विजयादशमी',
        'date2027' => '2027-10-10',
        'dayOfWeek2027' => 'Sunday',
        'category' => 'Major',
        'deity' => 'Rama & Durga',
        'tithiText' => 'Ashwina Shukla Dashami',
        'hinduMonth' => 'Ashwina',
        'summary' => 'Victory of good over evil: Lord Rama defeating Ravana and Maa Durga vanquishing Mahishasura.'
    ],
    [
        'id' => 'karwa-chauth-2027',
        'slug' => 'karwa-chauth-2027',
        'name' => 'Karwa Chauth',
        'nameHi' => 'करवा चौथ',
        'date2027' => '2027-10-19',
        'dayOfWeek2027' => 'Tuesday',
        'category' => 'Vrat',
        'deity' => 'Chauth Mata & Shiva-Parvati',
        'tithiText' => 'Kartika Krishna Chaturthi',
        'hinduMonth' => 'Kartika',
        'summary' => 'Nirjala fast observed by married women for longevity and well-being of their husbands.'
    ],
    [
        'id' => 'dhanteras-2027',
        'slug' => 'dhanteras-2027',
        'name' => 'Dhanteras (Dhanatrayodashi)',
        'nameHi' => 'धनतेरस',
        'date2027' => '2027-11-06',
        'dayOfWeek2027' => 'Saturday',
        'category' => 'Major',
        'deity' => 'Lord Dhanvantari & Kuber',
        'tithiText' => 'Kartika Krishna Trayodashi',
        'hinduMonth' => 'Kartika',
        'summary' => 'First day of 5-day Diwali festivities. Purchasing brass, gold, silver, and lighting Yamadeep.'
    ],
    [
        'id' => 'diwali-2027',
        'slug' => 'diwali-lakshmi-puja-2027',
        'name' => 'Diwali (Lakshmi Puja)',
        'nameHi' => 'दीपावली (लक्ष्मी पूजन)',
        'date2027' => '2027-11-08',
        'dayOfWeek2027' => 'Monday',
        'category' => 'Major',
        'deity' => 'Maa Lakshmi & Ganesha',
        'tithiText' => 'Kartika Amavasya',
        'hinduMonth' => 'Kartika',
        'summary' => 'Grand festival of lights honoring Maa Lakshmi, Lord Ganesha, and Rama return to Ayodhya.'
    ],
    [
        'id' => 'bhai-dooj-2027',
        'slug' => 'bhai-dooj-2027',
        'name' => 'Bhai Dooj (Yama Dwitiya)',
        'nameHi' => 'भाई दूज',
        'date2027' => '2027-11-10',
        'dayOfWeek2027' => 'Wednesday',
        'category' => 'Major',
        'deity' => 'Yamraj & Yamuna',
        'tithiText' => 'Kartika Shukla Dwitiya',
        'hinduMonth' => 'Kartika',
        'summary' => 'Sisters apply tilak to brothers praying for their victory and protection from death.'
    ],
    [
        'id' => 'chhath-puja-2027',
        'slug' => 'chhath-puja-2027',
        'name' => 'Chhath Puja (Surya Shashthi)',
        'nameHi' => 'छठ पूजा',
        'date2027' => '2027-11-14',
        'dayOfWeek2027' => 'Sunday',
        'category' => 'Major',
        'deity' => 'Surya Dev & Chhathi Maiya',
        'tithiText' => 'Kartika Shukla Shashthi',
        'hinduMonth' => 'Kartika',
        'summary' => 'Rigorous 36-hour nirjala fast with Sandhya and Usha Arghya offered in knee-deep river waters.'
    ]
];

// Check database for custom additions / removals
$festivals = $defaultFestivals;
if (Database::isConnected()) {
    $dbCustom = Database::fetchAll('SELECT * FROM festivals WHERE is_deleted = 0 ORDER BY date_2027 ASC');
    if (!empty($dbCustom)) {
        $customMapped = array_map(function($f) {
            return [
                'id' => $f['id'],
                'slug' => $f['slug'],
                'name' => $f['name'],
                'nameHi' => $f['name_hi'],
                'date2027' => $f['date_2027'],
                'dayOfWeek2027' => $f['day_of_week'],
                'category' => $f['category'],
                'deity' => $f['deity'],
                'tithiText' => $f['tithi_text'],
                'hinduMonth' => $f['hindu_month'],
                'summary' => $f['summary']
            ];
        }, $dbCustom);

        // Merge custom festivals
        $festivals = array_merge($festivals, $customMapped);
    }

    // Filter out deleted IDs
    $deletedRows = Database::fetchAll('SELECT id FROM festivals WHERE is_deleted = 1');
    $deletedIds = array_column($deletedRows, 'id');
    if (!empty($deletedIds)) {
        $festivals = array_filter($festivals, function($f) use ($deletedIds) {
            return !in_array($f['id'], $deletedIds);
        });
    }
}

// Filter by category if requested
if ($category !== 'all') {
    $festivals = array_values(array_filter($festivals, function($f) use ($category) {
        return strcasecmp($f['category'], $category) === 0;
    }));
}

echo json_encode([
    'success' => true,
    'count' => count($festivals),
    'data' => array_values($festivals)
], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
