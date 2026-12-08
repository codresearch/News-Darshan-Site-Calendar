<?php
/**
 * NewsDarshan - Server-Side SEO & Schema.org Structured Data Engine
 * Compatible with Apache + PHP on Hostinger Shared Hosting
 * Guarantees 100% crawlable unique titles, descriptions, canonical tags, JSON-LD schema,
 * and complete HTML data tables and visual grids for every single month and homepage section.
 */

require_once __DIR__ . '/../config/config.php';
require_once __DIR__ . '/../config/db.php';
require_once __DIR__ . '/calendar_data.php';
require_once __DIR__ . '/panchang_calc.php';

class SEOEngine {
    public const SITE_URL = 'https://www.newsdarshan.in';
    public const SITE_NAME = 'NewsDarshan';

    public static array $MONTH_NUMBERS = [
        'january' => 1,
        'february' => 2,
        'march' => 3,
        'april' => 4,
        'may' => 5,
        'june' => 6,
        'july' => 7,
        'august' => 8,
        'september' => 9,
        'october' => 10,
        'november' => 11,
        'december' => 12
    ];

    public static array $MONTHS = [
        'january' => 'January',
        'february' => 'February',
        'march' => 'March',
        'april' => 'April',
        'may' => 'May',
        'june' => 'June',
        'july' => 'July',
        'august' => 'August',
        'september' => 'September',
        'october' => 'October',
        'november' => 'November',
        'december' => 'December'
    ];

    public static array $MONTH_LIST = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];

    public static array $REGIONAL_INFO = [
        'hindi' => [
            'name' => 'Hindi Panchang 2027',
            'nameHi' => 'हिन्दी पंचांग २०२७',
            'era' => 'Vikram Samvat 2083-2084',
            'monthType' => 'Purnimant (पूर्णिमांत)',
            'months' => ['Chaitra', 'Vaishakha', 'Jyeshtha', 'Ashadha', 'Shravana', 'Bhadrapada', 'Ashwin', 'Kartika', 'Margashirsha', 'Pausha', 'Magha', 'Phalguna'],
            'newYearFestival' => 'Chaitra Shukla Pratipada / Nav Samvatsar',
            'summary' => 'The traditional North Indian Hindi Panchang follows the Purnimant lunar month system where each month ends on the Full Moon (Purnima) day.'
        ],
        'marathi' => [
            'name' => 'Marathi Calendar 2027',
            'nameHi' => 'मराठी दिनदर्शिका २०२७',
            'era' => 'Shalivahana Shaka 1948-1949',
            'monthType' => 'Amavasyant (अमावस्यांत)',
            'months' => ['Chaitra', 'Vaishakh', 'Jyeshtha', 'Ashadh', 'Shravan', 'Bhadrapad', 'Ashwin', 'Kartik', 'Margashirsha', 'Poush', 'Magh', 'Falgun'],
            'newYearFestival' => 'Gudi Padwa (गुढीपाडवा)',
            'summary' => 'The authentic Marathi Panchang and Dindarshika follows the Shalivahana Shaka era and Amavasyant system, marking the New Year with Gudi Padwa.'
        ],
        'gujarati' => [
            'name' => 'Gujarati Calendar 2027',
            'nameHi' => 'ગુજરાતી પંચાંગ ૨૦૨૭',
            'era' => 'Vikram Samvat 2083-2084',
            'monthType' => 'Amavasyant (અમાવસ્યાંત)',
            'months' => ['Kartak', 'Magshar', 'Posh', 'Maha', 'Fagan', 'Chaitra', 'Vaishakh', 'Jeth', 'Ashadh', 'Shravan', 'Bhadarvo', 'Aso'],
            'newYearFestival' => 'Bestu Varas (બેસતું વર્ષ / Diwali Pratipada)',
            'summary' => 'The Gujarati calendar commences on the day following Diwali (Kartak Sud Ekam / Bestu Varas) and follows the Amavasyant system.'
        ],
        'telugu' => [
            'name' => 'Telugu Calendar 2027',
            'nameHi' => 'తెలుగు పంచాంగం 2027',
            'era' => 'Shalivahana Shaka 1949 (Plavanga / Kilaka)',
            'monthType' => 'Chandramana (చాంద్రమానం Amavasyant)',
            'months' => ['Chaitramu', 'Vaishakhamu', 'Jyeshthamu', 'Ashadhamu', 'Shravanamu', 'Bhadrapadamu', 'Ashwayujamu', 'Karthikamu', 'Margashirshamu', 'Pushyamu', 'Maghamu', 'Phalgunamu'],
            'newYearFestival' => 'Ugadi (ఉगाది)',
            'summary' => 'Telugu Panchangam follows the Chandramana lunar calendar commencing on Chaitra Suddha Padyami celebrated as Ugadi with Shadruchula Pacchadi.'
        ],
        'tamil' => [
            'name' => 'Tamil Calendar 2027',
            'nameHi' => 'தமிழ் காலண்டர் 2027',
            'era' => 'Kalyabda 5128 (Parabhava / Pingala)',
            'monthType' => 'Solar Sauramana (சூரியமானம்)',
            'months' => ['Chithirai', 'Vaikasi', 'Aani', 'Aadi', 'Avani', 'Purattasi', 'Aippasi', 'Karthigai', 'Margazhi', 'Thai', 'Masi', 'Panguni'],
            'newYearFestival' => 'Puthandu (புத்தாண்டு / Chithirai 1)',
            'summary' => 'The Tamil calendar is a sidereal solar calendar starting on the first day of Chithirai (mid-April) aligning with Mesha Sankranti.'
        ],
        'bengali' => [
            'name' => 'Bengali Calendar 1433–1434',
            'nameHi' => 'বাংলা ক্যালেন্ডার ১৪৩৩–১৪৩৪',
            'era' => 'Bangabda 1433-1434',
            'monthType' => 'Solar Sauramana (সূর্যসিদ্ধান্ত)',
            'months' => ['Boishakh', 'Joishtho', 'Asharh', 'Shrabon', 'Bhadro', 'Ashwin', 'Kartik', 'Agrahayan', 'Poush', 'Magh', 'Falgun', 'Choitro'],
            'newYearFestival' => 'Pohela Boishakh (পয়লা বৈশাখ)',
            'summary' => 'The traditional Bengali Panjika marks the Bangabda era starting on 1st Boishakh with Hal Khata and blessings from Goddess Lakshmi and Ganesha.'
        ],
        'kannada' => [
            'name' => 'Kannada Calendar 2027',
            'nameHi' => 'ಕನ್ನಡ ಕ್ಯಾಲೆಂಡರ್ 2027',
            'era' => 'Shalivahana Shaka 1949',
            'monthType' => 'Chandramana (ಚಾಂದ್ರಮಾನ)',
            'months' => ['Chaitra', 'Vaishakha', 'Jyeshtha', 'Ashadha', 'Shravana', 'Bhadrapada', 'Ashwayuja', 'Karthika', 'Margashira', 'Pushya', 'Magha', 'Phalguna'],
            'newYearFestival' => 'Yugadi (ಯುಗಾದಿ)',
            'summary' => 'Kannada Dindarshike follows the Chandramana calculation across Karnataka, inaugurating the year with Yugadi and Bevu-Bella distribution.'
        ],
        'malayalam' => [
            'name' => 'Malayalam Calendar 1202–1203',
            'nameHi' => 'മലയാളം കലണ്ടർ 1202–1203',
            'era' => 'Kollam Era 1202-1203 (കൊല്ലവർഷം)',
            'months' => ['Chingam', 'Kanni', 'Thulam', 'Vrischikam', 'Dhanu', 'Makaram', 'Kumbham', 'Meenam', 'Medam', 'Edavam', 'Mithunam', 'Karkidakam'],
            'monthType' => 'Kollavarsham Solar',
            'newYearFestival' => 'Chingam 1 / Vishu (വിഷു - Medam 1)',
            'summary' => 'Kollavarsham is the official traditional solar calendar of Kerala, with Chingam marking the cultural commencement and Vishu marking astronomical spring.'
        ],
        'odia' => [
            'name' => 'Odia Kohinoor Calendar 2027',
            'nameHi' => 'ଓଡ଼ିଆ କ୍ୟାଲେଣ୍ଡର ୨୦୨୭',
            'era' => 'Amli / Sakabda 1948-1949',
            'months' => ['Baisakha', 'Jyestha', 'Asadha', 'Srabana', 'Bhadrava', 'Aswina', 'Kartika', 'Margasira', 'Pausa', 'Magha', 'Falguna', 'Chaitra'],
            'monthType' => 'Purnimant Solar-Lunar',
            'newYearFestival' => 'Pana Sankranti / Maha Vishuba Sankranti',
            'summary' => 'The authentic Odia Kohinoor Panjika tracks Jagannath Temple rituals in Puri, commencing on Pana Sankranti with the offering of Bela Pana.'
        ],
        'punjabi' => [
            'name' => 'Punjabi Nanakshahi Calendar 2027',
            'nameHi' => 'ਪੰਜਾਬੀ ਕੈਲੰਡਰ 2027 (ਨਾਨਕਸ਼ਾਹੀ)',
            'era' => 'Nanakshahi 558-559',
            'months' => ['Chet', 'Vaisakh', 'Jeth', 'Harh', 'Sawan', 'Bhadon', 'Assu', 'Katak', 'Magghar', 'Poh', 'Magh', 'Phaggan'],
            'monthType' => 'Solar Solar-Nanakshahi',
            'newYearFestival' => 'Vaisakhi (ਵਿਸਾਖੀ) / Chet 1',
            'summary' => 'The Punjabi Nanakshahi calendar tracks traditional Punjab agricultural seasons and historic Gurpurab observances.'
        ],
        'assamese' => [
            'name' => 'Assamese Bhaskar Calendar 2027',
            'nameHi' => 'অসমীয়া দিনপঞ্জী ২০২৭ (ভাস্কৰাব্দ)',
            'era' => 'Bhaskar Era 1433-1434',
            'months' => ['Bohag', 'Jeth', 'Ahar', 'Saun', 'Bhada', 'Ahin', 'Kati', 'Aghon', 'Puh', 'Magh', 'Fagun', 'Sot'],
            'monthType' => 'Solar Solar-Sauramana',
            'newYearFestival' => 'Bohag Bihu (ব’হাগ বিহু / ৰঙালী বিহু)',
            'summary' => 'The authentic Assamese calendar starts with Bohag Bihu (Rongali Bihu) celebrating the New Year and spring sowing.'
        ]
    ];

    // Regional Weekday Names
    public static array $REGIONAL_WEEKDAYS = [
        'gujarati' => [
            ['en' => 'Sun', 'native' => 'રવિવાર', 'short' => 'રવિ'],
            ['en' => 'Mon', 'native' => 'સોમવાર', 'short' => 'સોમ'],
            ['en' => 'Tue', 'native' => 'મંગળવાર', 'short' => 'મંગળ'],
            ['en' => 'Wed', 'native' => 'બુધવાર', 'short' => 'બુધ'],
            ['en' => 'Thu', 'native' => 'ગુરુવાર', 'short' => 'ગુરુ'],
            ['en' => 'Fri', 'native' => 'શુક્રવાર', 'short' => 'શુક્ર'],
            ['en' => 'Sat', 'native' => 'શનિવાર', 'short' => 'શનિ']
        ],
        'marathi' => [
            ['en' => 'Sun', 'native' => 'रविवार', 'short' => 'रवि'],
            ['en' => 'Mon', 'native' => 'सोमवार', 'short' => 'सोम'],
            ['en' => 'Tue', 'native' => 'मंगळवार', 'short' => 'मंगळ'],
            ['en' => 'Wed', 'native' => 'बुधवार', 'short' => 'बुध'],
            ['en' => 'Thu', 'native' => 'गुरूवार', 'short' => 'गुरू'],
            ['en' => 'Fri', 'native' => 'शुक्रवार', 'short' => 'शुक्र'],
            ['en' => 'Sat', 'native' => 'शनिवार', 'short' => 'शनि']
        ],
        'telugu' => [
            ['en' => 'Sun', 'native' => 'ఆదివారం', 'short' => 'ఆది'],
            ['en' => 'Mon', 'native' => 'సోమవారం', 'short' => 'సోమ'],
            ['en' => 'Tue', 'native' => 'మంగళవారం', 'short' => 'మంగళ'],
            ['en' => 'Wed', 'native' => 'బుధవారం', 'short' => 'బుధ'],
            ['en' => 'Thu', 'native' => 'గురువారం', 'short' => 'గురు'],
            ['en' => 'Fri', 'native' => 'శుక్రవారం', 'short' => 'శుక్ర'],
            ['en' => 'Sat', 'native' => 'శనివారం', 'short' => 'శని']
        ],
        'tamil' => [
            ['en' => 'Sun', 'native' => 'ஞாயிறு', 'short' => 'ஞாயி'],
            ['en' => 'Mon', 'native' => 'திங்கள்', 'short' => 'திங்'],
            ['en' => 'Tue', 'native' => 'செவ்வாய்', 'short' => 'செவ்'],
            ['en' => 'Wed', 'native' => 'புதன்', 'short' => 'புதன்'],
            ['en' => 'Thu', 'native' => 'வியாழன்', 'short' => 'வியா'],
            ['en' => 'Fri', 'native' => 'வெள்ளி', 'short' => 'வெள்'],
            ['en' => 'Sat', 'native' => 'சனி', 'short' => 'சனி']
        ],
        'kannada' => [
            ['en' => 'Sun', 'native' => 'ಭಾನುವಾರ', 'short' => 'ಭಾನು'],
            ['en' => 'Mon', 'native' => 'ಸೋಮವಾರ', 'short' => 'ಸೋಮ'],
            ['en' => 'Tue', 'native' => 'ಮಂಗಳವಾರ', 'short' => 'ಮಂಗಳ'],
            ['en' => 'Wed', 'native' => 'ಬುಧವಾರ', 'short' => 'ಬುಧ'],
            ['en' => 'Thu', 'native' => 'ಗುರುವಾರ', 'short' => 'ಗುರು'],
            ['en' => 'Fri', 'native' => 'ಶುಕ್ರವಾರ', 'short' => 'ಶುಕ್ರ'],
            ['en' => 'Sat', 'native' => 'ಶನಿವಾರ', 'short' => 'ಶನಿ']
        ],
        'malayalam' => [
            ['en' => 'Sun', 'native' => 'ഞായറാഴ്ച', 'short' => 'ഞായർ'],
            ['en' => 'Mon', 'native' => 'തിങ്കളാഴ്ച', 'short' => 'തിങ്കൾ'],
            ['en' => 'Tue', 'native' => 'ചൊവ്വാഴ്ച', 'short' => 'ചൊവ്വ'],
            ['en' => 'Wed', 'native' => 'ബുധനാഴ്ച', 'short' => 'ബുധൻ'],
            ['en' => 'Thu', 'native' => 'വ്യാഴാഴ്ച', 'short' => 'വ്യാഴം'],
            ['en' => 'Fri', 'native' => 'വെള്ളിയാഴ്ച', 'short' => 'വെള്ളി'],
            ['en' => 'Sat', 'native' => 'ശനിയാഴ്ച', 'short' => 'ശനി']
        ],
        'bengali' => [
            ['en' => 'Sun', 'native' => 'রবিবার', 'short' => 'রবি'],
            ['en' => 'Mon', 'native' => 'সোমવાર', 'short' => 'সোম'],
            ['en' => 'Tue', 'native' => 'মঙ্গলবার', 'short' => 'মঙ্গল'],
            ['en' => 'Wed', 'native' => 'বুধবার', 'short' => 'বুধ'],
            ['en' => 'Thu', 'native' => 'বৃহস্পতিবার', 'short' => 'বৃহঃ'],
            ['en' => 'Fri', 'native' => 'শুক্রবার', 'short' => 'শুক্র'],
            ['en' => 'Sat', 'native' => 'শনিবার', 'short' => 'শনি']
        ],
        'odia' => [
            ['en' => 'Sun', 'native' => 'ରବିବାର', 'short' => 'ରବି'],
            ['en' => 'Mon', 'native' => 'ସୋମବାର', 'short' => 'ସୋମ'],
            ['en' => 'Tue', 'native' => 'ମଙ୍ଗଳବାର', 'short' => 'ମଙ୍ଗଳ'],
            ['en' => 'Wed', 'native' => 'ବୁଧବାର', 'short' => 'ବୁଧ'],
            ['en' => 'Thu', 'native' => 'ଗୁରୁବାର', 'short' => 'ଗୁରୁ'],
            ['en' => 'Fri', 'native' => 'ଶୁକ୍ରବାର', 'short' => 'ଶୁକ୍ର'],
            ['en' => 'Sat', 'native' => 'ଶନିବାର', 'short' => 'ଶନି']
        ],
        'punjabi' => [
            ['en' => 'Sun', 'native' => 'ਐਤਵਾਰ', 'short' => 'ਐਤ'],
            ['en' => 'Mon', 'native' => 'ਸੋਮਵਾਰ', 'short' => 'ਸੋਮ'],
            ['en' => 'Tue', 'native' => 'ਮੰਗਲਵਾਰ', 'short' => 'ਮੰਗਲ'],
            ['en' => 'Wed', 'native' => 'ਬੁੱਧਵਾਰ', 'short' => 'ਬੁੱਧ'],
            ['en' => 'Thu', 'native' => 'ਵੀਰਵਾਰ', 'short' => 'ਵੀਰ'],
            ['en' => 'Fri', 'native' => 'ਸ਼ੁੱਕਰਵਾਰ', 'short' => 'ਸ਼ੁੱਕਰ'],
            ['en' => 'Sat', 'native' => 'ਸ਼ਨੀਵਾਰ', 'short' => 'ਸ਼ਨੀ']
        ],
        'assamese' => [
            ['en' => 'Sun', 'native' => 'দেওবাৰ', 'short' => 'দেও'],
            ['en' => 'Mon', 'native' => 'সোমবাৰ', 'short' => 'সোম'],
            ['en' => 'Tue', 'native' => 'মঙলবাৰ', 'short' => 'মঙল'],
            ['en' => 'Wed', 'native' => 'বুধবাৰ', 'short' => 'বুধ'],
            ['en' => 'Thu', 'native' => 'বৃহস্পতিবাৰ', 'short' => 'বৃহঃ'],
            ['en' => 'Fri', 'native' => 'শুক্ৰবাৰ', 'short' => 'শুক্ৰ'],
            ['en' => 'Sat', 'native' => 'শনিবাৰ', 'short' => 'শনি']
        ],
        'hindi' => [
            ['en' => 'Sun', 'native' => 'रविवार', 'short' => 'रवि'],
            ['en' => 'Mon', 'native' => 'सोमवार', 'short' => 'सोम'],
            ['en' => 'Tue', 'native' => 'मंगलवार', 'short' => 'मंगल'],
            ['en' => 'Wed', 'native' => 'बुधवार', 'short' => 'बुध'],
            ['en' => 'Thu', 'native' => 'गुरुवार', 'short' => 'गुरु'],
            ['en' => 'Fri', 'native' => 'शुक्रवार', 'short' => 'शुक्र'],
            ['en' => 'Sat', 'native' => 'शनिवार', 'short' => 'शनि']
        ]
    ];

    // Map of Indic numerals for 12 languages/scripts
    public static array $INDIC_DIGITS = [
        'gujarati' => ['૦', '૧', '૨', '૩', '૪', '૫', '૬', '૭', '૮', '૯'],
        'gu' => ['૦', '૧', '૨', '૩', '૪', '૫', '૬', '૭', '૮', '૯'],
        'marathi' => ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'],
        'mr' => ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'],
        'hindi' => ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'],
        'hi' => ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'],
        'telugu' => ['౦', '౧', '౨', '౩', '౪', '౫', '౬', '౭', '౮', '౯'],
        'te' => ['౦', '౧', '౨', '౩', '౪', '౫', '౬', '౭', '౮', '౯'],
        'tamil' => ['௦', '௧', '௨', '௩', '௪', '௫', '௬', '௭', '௮', '௯'],
        'ta' => ['௦', '௧', '௨', '௩', '௪', '௫', '௬', '௭', '௮', '௯'],
        'kannada' => ['೦', '೧', '೨', '೩', '೪', '೫', '೬', '೭', '೮', '೯'],
        'kn' => ['೦', '೧', '೨', '೩', '೪', '೫', '೬', '೭', '೮', '೯'],
        'bengali' => ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'],
        'bn' => ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'],
        'odia' => ['୦', '୧', '୨', '୩', '୪', '୫', '୬', '୭', '୮', '୯'],
        'or' => ['୦', '୧', '୨', '୩', '୪', '୫', '୬', '୭', '୮', '୯'],
        'malayalam' => ['൦', '൧', '൨', '൩', '൪', '൫', '൬', '൭', '൮', '൯'],
        'ml' => ['൦', '൧', '൨', '൩', '൪', '൫', '൬', '൭', '൮', '൯'],
        'punjabi' => ['੦', '੧', '੨', '੩', '੪', '੫', '੬', '੭', '੮', '੯'],
        'pa' => ['੦', '੧', '੨', '੩', '੪', '੫', '੬', '੭', '੮', '੯'],
        'assamese' => ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'],
        'as' => ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯']
    ];

    public static array $REGIONAL_MONTH_NATIVE = [
        'gujarati' => ['પોષ - મહા', 'મહા - ફાગણ', 'ફાગણ - ચૈત્ર', 'ચૈત્ર - વૈશાખ', 'વૈશાખ - જેઠ', 'જેઠ - અષાઢ', 'અષાઢ - શ્રાવણ', 'શ્રાવણ - ભાદરવો', 'ભાદરવો - આસો', 'આસો - કારતક', 'કારતક - માગશર', 'માગશર - પોષ'],
        'marathi' => ['पौष - माघ', 'माघ - फाल्गुन', 'फाल्गुन - चैत्र', 'चैत्र - वैशाख', 'वैशाख - ज्येष्ठ', 'ज्येष्ठ - आषाढ', 'आषाढ - श्रावण', 'श्रावण - भाद्रपद', 'भाद्रपद - अश्विन', 'अश्विन - कार्तिक', 'कार्तिक - मार्गशीर्ष', 'मार्गशीर्ष - पौष'],
        'telugu' => ['పుష్యము - మాఘము', 'మాఘము - ఫాల్గుణము', 'ఫాల్గుణము - చైత్రము', 'చైత్రము - వైశాఖము', 'వైశాఖము - జ్యేష్ఠము', 'జ్యేష్ఠము - ఆషాఢము', 'ఆషాఢము - శ్రావణము', 'శ్రావణము - భాద్రపదము', 'భాద్రపదము - ఆశ్వయుజము', 'ఆశ్వయుజము - కార్తీకము', 'కార్తీకము - మార్గశిరము', 'మార్గశిరము - పుష్యము'],
        'tamil' => ['மார்கழி - தை', 'தை - மாசி', 'மாசி - பங்குனி', 'பங்குனி - சித்திரை', 'சித்திரை - வைகாசி', 'வைகாசி - ஆனி', 'ஆனி - ஆடி', 'ஆடி - ஆவணி', 'ஆவணி - புரட்டாசி', 'புரட்டாசி - ஐப்பசி', 'ஐப்பசி - கார்த்திகை', 'கார்த்திகை - மார்கழி'],
        'kannada' => ['ಪುಷ್ಯ - ಮಾಘ', 'ಮಾಘ - ಫಾಲ್ಗುಣ', 'ಫಾಲ್ಗುಣ - ಚೈತ್ರ', 'ಚೈತ್ರ - ವೈಶಾಖ', 'ವೈಶಾಖ - ಜ್ಯೇಷ್ಠ', 'ಜ್ಯೇಷ್ಠ - ಆಷಾಢ', 'ಆಷಾಢ - ಶ್ರಾವಣ', 'ಶ್ರಾವಣ - ಭಾದ್ರಪದ', 'ಭಾದ್ರಪದ - ಆಶ್ವಯುಜ', 'ಆಶ್ವಯುಜ - ಕಾರ್ತಿಕ', 'ಕಾರ್ತಿಕ - ಮಾರ್ಗಶಿರ', 'ಮಾರ್ಗಶಿರ - ಪುಷ್ಯ'],
        'bengali' => ['পৌষ - মাঘ', 'মাঘ - ফাল্গুন', 'ফাল্গুন - চৈত্র', 'চৈত্র - বৈশাখ', 'বৈশাখ - জ্যৈষ্ঠ', 'জ্যৈষ্ঠ - আষাঢ়', 'আষাঢ় - শ্রাবণ', 'শ্রাবণ - ভাদ্র', 'ভাদ্র - আশ্বিন', 'আশ্বিন - কার্তিক', 'কার্তিক - অগ্রহায়ণ', 'অগ্রহায়ণ - পৌষ'],
        'odia' => ['ପୌଷ - ମାଘ', 'ମାଘ - ଫାଲ୍ଗୁନ', 'ଫାଲ୍ଗୁନ - ଚୈତ୍ର', 'ଚୈତ୍ର - ବୈଶାଖ', 'ବୈଶାଖ - ଜ୍ୟେଷ୍ଠ', 'ଜ୍ୟେଷ୍ଠ - ଆଷାଢ଼', 'ଆଷାଢ଼ - ଶ୍ରାବଣ', 'ଶ୍ରାବଣ - ଭାଦ୍ରବ', 'ଭାଦ୍ରବ - ଆଶ୍ୱିନ', 'ଆଶ୍ୱିନ - କାର୍ତ୍ତିକ', 'କାର୍ତ୍ତିକ - ମାର୍ଗଶିର', 'ମାର୍ଗଶିର - ପୌଷ'],
        'malayalam' => ['ധനു - മകരം', 'മകരം - കുംഭം', 'കുംഭം - മീനം', 'മീനം - മേടം', 'മേടം - ഇടവം', 'ഇടവം - മിഥുനം', 'മിഥുനം - കർക്കടകം', 'കർക്കടകം - ചിങ്ങം', 'ചിങ്ങം - കന്നി', 'കന്നി - തുലാം', 'തുലാം - വൃശ്ചികം', 'വൃശ്ചികം - ധനു'],
        'punjabi' => ['ਪੋਹ - ਮਾਘ', 'ਮਾਘ - ਫੱਗਣ', 'ਫੱਗਣ - ਚੇਤ', 'ਚੇਤ - ਵਿਸਾਖ', 'ਵਿਸਾਖ - ਜੇਠ', 'ਜੇਠ - ਹਾੜ', 'ਹਾੜ - ਸਾਵਣ', 'ਸਾਵਣ - ਭਾਦੋਂ', 'ਭਾਦੋਂ - ਅੱਸੂ', 'ਅੱਸੂ - ਕੱਤਕ', 'ਕੱਤਕ - ਮੱਘਰ', 'ਮੱਘਰ - ਪੋਹ'],
        'assamese' => ['পুহ - মাঘ', 'মাঘ - ফাগুন', 'ফাগুন - চ’ত', 'চ’ত - ব’হাগ', 'ব’হাগ - জেঠ', 'জেঠ - আহাৰ', 'আহাৰ - শাওণ', 'শাওণ - ভাদ', 'ভাদ - আহিন', 'আহিন - কাতি', 'কাতি - আঘোণ', 'আঘোণ - পুহ'],
        'hindi' => ['पौष - माघ', 'माघ - फाल्गुन', 'फाल्गुन - चैत्र', 'चैत्र - वैशाख', 'वैशाख - ज्येष्ठ', 'ज्येष्ठ - आषाढ़', 'आषाढ़ - श्रावण', 'श्रावण - भाद्रपद', 'भाद्रपद - अश्विन', 'अश्विन - कार्तिक', 'कार्तिक - मार्गशीर्ष', 'मार्गशीर्ष - पौष']
    ];

    public static array $NAKSHATRA_TRANSLATIONS = [
        'Ashwini' => ['en' => 'Ashwini', 'hi' => 'अश्विनी', 'mr' => 'अश्विनी', 'gu' => 'અશ્વિની', 'te' => 'అశ్విని', 'ta' => 'அசுவினி', 'kn' => 'ಅಶ್ವಿನಿ', 'ml' => 'അശ്വതി', 'bn' => 'অশ্বিনী', 'or' => 'ଅଶ୍ୱିନୀ', 'pa' => 'ਅਸ਼ਵਿਨੀ', 'as' => 'অশ্বিনী'],
        'Bharani' => ['en' => 'Bharani', 'hi' => 'भरणी', 'mr' => 'भरणी', 'gu' => 'ભરણી', 'te' => 'భరణి', 'ta' => 'பரணி', 'kn' => 'ಭರಣಿ', 'ml' => 'ഭരണി', 'bn' => 'ভরণী', 'or' => 'ଭରଣୀ', 'pa' => 'ਭਰਣੀ', 'as' => 'ভৰণী'],
        'Krittika' => ['en' => 'Krittika', 'hi' => 'कृत्तिका', 'mr' => 'कृतिका', 'gu' => 'કૃતિકા', 'te' => 'కృత్తిక', 'ta' => 'கார்த்திகை', 'kn' => 'ಕೃತಿಕಾ', 'ml' => 'കാർത്തിക', 'bn' => 'কৃত্তিকা', 'or' => 'କୃତ୍ତିକା', 'pa' => 'ਕ੍ਰਿਤਿਕਾ', 'as' => 'কৃত্তিকা'],
        'Rohini' => ['en' => 'Rohini', 'hi' => 'रोहिणी', 'mr' => 'रोहिणी', 'gu' => 'રોહિણી', 'te' => 'రోహిణి', 'ta' => 'ரோகிணி', 'kn' => 'ರೋಹಿಣಿ', 'ml' => 'രോഹിണി', 'bn' => 'রোহিণী', 'or' => 'ରୋହିଣୀ', 'pa' => 'ਰੋਹਿਣੀ', 'as' => 'ৰোহিণী'],
        'Mrigashirsha' => ['en' => 'Mrigashirsha', 'hi' => 'मृगशिरा', 'mr' => 'मृगशीर्ष', 'gu' => 'મૃગશીર્ષ', 'te' => 'మృగశిర', 'ta' => 'மிருகசீரிடம்', 'kn' => 'ಮೃಗಶಿರ', 'ml' => 'മകയിരം', 'bn' => 'মৃগশিরা', 'or' => 'ମୃଗଶିରା', 'pa' => 'ਮ੍ਰਿਗਸ਼ਿਰਾ', 'as' => 'মৃগশিৰা'],
        'Ardra' => ['en' => 'Ardra', 'hi' => 'आर्द्रा', 'mr' => 'आर्द्रा', 'gu' => 'આર્દ્રા', 'te' => 'ఆర్ద్ర', 'ta' => 'திருவாதிரை', 'kn' => 'ಆರಿದ್ರಾ', 'ml' => 'തിരുവാതിര', 'bn' => 'আর্দ্রা', 'or' => 'ଆର୍ଦ୍ରା', 'pa' => 'ਆਰਦਰਾ', 'as' => 'আৰ্দ্ৰা'],
        'Punarvasu' => ['en' => 'Punarvasu', 'hi' => 'पुनर्वसु', 'mr' => 'पुनर्वसु', 'gu' => 'પુનર્વસુ', 'te' => 'పునర్వసు', 'ta' => 'புனர்பூசம்', 'kn' => 'ಪುನರ್ವಸು', 'ml' => 'പുണർതം', 'bn' => 'পুনর্বসু', 'or' => 'ପୁନର୍ବସୁ', 'pa' => 'ਪੁਨਰਵਸੂ', 'as' => 'পুনৰ্বসু'],
        'Pushya' => ['en' => 'Pushya', 'hi' => 'पुष्य', 'mr' => 'पुष्य', 'gu' => 'પુષ્ય', 'te' => 'పుష్యమి', 'ta' => 'பூசம்', 'kn' => 'ಪುಷ್ಯ', 'ml' => 'പൂയം', 'bn' => 'পুষ্যা', 'or' => 'ପୁଷ୍ୟା', 'pa' => 'ਪੁੱਖ', 'as' => 'পুষ্যা'],
        'Ashlesha' => ['en' => 'Ashlesha', 'hi' => 'आश्लेषा', 'mr' => 'आश्लेषा', 'gu' => 'આશ્લેષા', 'te' => 'ఆశ్లేష', 'ta' => 'ஆயில்யம்', 'kn' => 'ಆಶ್ಲೇಷಾ', 'ml' => 'ആയില്യം', 'bn' => 'অশ্লেষা', 'or' => 'ଅଶ୍ଳେଷା', 'pa' => 'ਅਸ਼ਲੇਸ਼ਾ', 'as' => 'অশ্লেষা'],
        'Magha' => ['en' => 'Magha', 'hi' => 'मघा', 'mr' => 'मघा', 'gu' => 'મઘા', 'te' => 'మఖ', 'ta' => 'மகம்', 'kn' => 'ಮಘಾ', 'ml' => 'മകം', 'bn' => 'মঘা', 'or' => 'ମଘା', 'pa' => 'ਮਘਾ', 'as' => 'মঘা'],
        'Purva Phalguni' => ['en' => 'Purva Phalguni', 'hi' => 'पूर्वाफाल्गुनी', 'mr' => 'पूर्वा फाल्गुनी', 'gu' => 'પૂર્વા ફાલ્ગુની', 'te' => 'పూర్వ ఫల్గుణి', 'ta' => 'பூரம்', 'kn' => 'ಪೂರ್ವ ಫಲ್ಗುಣಿ', 'ml' => 'പൂരം', 'bn' => 'পূর্ব ফল্গুনী', 'or' => 'ପୂର୍ବ ଫାଲ୍ଗୁନୀ', 'pa' => 'ਪੂਰਵਾ ਫਾਲਗੁਨੀ', 'as' => 'পূৰ্ব ফাল্গুনী'],
        'Uttara Phalguni' => ['en' => 'Uttara Phalguni', 'hi' => 'उत्तराफाल्गुनी', 'mr' => 'उत्तरा फाल्गुनी', 'gu' => 'ઉત્તરા ફાલ્ગુની', 'te' => 'ఉత్తర ఫల్గుణి', 'ta' => 'உத்திரம்', 'kn' => 'ಉತ್ತರ ಫಲ್ಗುಣಿ', 'ml' => 'ഉത്രം', 'bn' => 'উত্তর ফল্গুনী', 'or' => 'ଉତ୍ତର ଫାଲ୍ଗୁନୀ', 'pa' => 'ਉੱਤਰਾ ਫਾਲਗੁਨੀ', 'as' => 'উত্তৰ ফাল্গুনী'],
        'Hasta' => ['en' => 'Hasta', 'hi' => 'हस्त', 'mr' => 'हस्त', 'gu' => 'હસ્ત', 'te' => 'హస్త', 'ta' => 'அஸ்தம்', 'kn' => 'ಹಸ್ತ', 'ml' => 'അത്തം', 'bn' => 'হস্ত', 'or' => 'ହସ୍ତା', 'pa' => 'ਹਸਤ', 'as' => 'হস্ত'],
        'Chitra' => ['en' => 'Chitra', 'hi' => 'चित्रा', 'mr' => 'चित्रा', 'gu' => 'ચિત્રા', 'te' => 'చిత్త', 'ta' => 'சித்திரை', 'kn' => 'ಚಿತ್ತಾ', 'ml' => 'ചിത്തിര', 'bn' => 'চিত্রা', 'or' => 'ଚିତ୍ରା', 'pa' => 'ਚਿੱਤਰਾ', 'as' => 'চিত্ৰা'],
        'Swati' => ['en' => 'Swati', 'hi' => 'स्वाति', 'mr' => 'स्वाती', 'gu' => 'સ્વાતિ', 'te' => 'స్వాతి', 'ta' => 'சுவாதி', 'kn' => 'ಸ್ವಾತಿ', 'ml' => 'ചോതി', 'bn' => 'স্বাতী', 'or' => 'ସ୍ୱାତୀ', 'pa' => 'ਸਵਾਤੀ', 'as' => 'স্বাতী'],
        'Vishakha' => ['en' => 'Vishakha', 'hi' => 'विशाखा', 'mr' => 'विशाखा', 'gu' => 'વિશાખા', 'te' => 'విశాఖ', 'ta' => 'விசாகம்', 'kn' => 'ವಿಶಾಖಾ', 'ml' => 'വിശാഖം', 'bn' => 'বিশাখা', 'or' => 'ବିଶାଖା', 'pa' => 'ਵਿਸ਼ਾਖਾ', 'as' => 'বিশাখা'],
        'Anuradha' => ['en' => 'Anuradha', 'hi' => 'अनुराधा', 'mr' => 'अनुराधा', 'gu' => 'અનુરાધા', 'te' => 'అనూరాధ', 'ta' => 'அனுஷம்', 'kn' => 'ಅನುರಾಧಾ', 'ml' => 'അനിഴം', 'bn' => 'অনুরাধা', 'or' => 'ଅନୁରାଧା', 'pa' => 'ਅਨੁਰਾਧਾ', 'as' => 'অনুৰাধা'],
        'Jyeshtha' => ['en' => 'Jyeshtha', 'hi' => 'ज्येष्ठा', 'mr' => 'ज्येष्ठा', 'gu' => 'જ્યેષ્ઠા', 'te' => 'జ్యేష్ఠ', 'ta' => 'கேட்டை', 'kn' => 'ಜ್ಯೇಷ್ಠಾ', 'ml' => 'തൃക്കേട്ട', 'bn' => 'জ্যেষ্ঠা', 'or' => 'ଜ୍ୟେଷ୍ଠା', 'pa' => 'ਜੇਠਾ', 'as' => 'জ্যেষ্ঠা'],
        'Mula' => ['en' => 'Mula', 'hi' => 'मूल', 'mr' => 'मूळ', 'gu' => 'મૂળ', 'te' => 'మూల', 'ta' => 'மூலம்', 'kn' => 'ಮೂಲಾ', 'ml' => 'മൂലം', 'bn' => 'মূলা', 'or' => 'ମୂଳା', 'pa' => 'ਮੂਲ', 'as' => 'মূলা'],
        'Purva Ashadha' => ['en' => 'Purva Ashadha', 'hi' => 'पूर्वाषाढ़ा', 'mr' => 'पूर्वाषाढा', 'gu' => 'પૂર્વાષાઢા', 'te' => 'పూర్వాషాఢ', 'ta' => 'பூராடம்', 'kn' => 'ಪೂರ್ವಾಷಾಢ', 'ml' => 'പൂരാടം', 'bn' => 'পূর্বাষাঢ়া', 'or' => 'ପୂର୍ବାଷାଢ଼ା', 'pa' => 'ਪੂਰਵਾਸ਼ਾੜਾ', 'as' => 'পূৰ্বাষাঢ়া'],
        'Uttara Ashadha' => ['en' => 'Uttara Ashadha', 'hi' => 'उत्तराषाढ़ा', 'mr' => 'उत्तराषाढा', 'gu' => 'ઉત્તરાષાઢા', 'te' => 'ఉత్తరాషాఢ', 'ta' => 'உத்திராடம்', 'kn' => 'ಉತ್ತರಾಷಾಢ', 'ml' => 'ഉത്രാടം', 'bn' => 'উত্তরাষাঢ়া', 'or' => 'ଉତ୍ତରାଷାଢ଼ା', 'pa' => 'ਉੱਤਰਾਸ਼ਾੜਾ', 'as' => 'উত্তৰাষাঢ়া'],
        'Shravana' => ['en' => 'Shravana', 'hi' => 'श्रवण', 'mr' => 'श्रवण', 'gu' => 'શ્રવણ', 'te' => 'శ్రవణం', 'ta' => 'திருவோணம்', 'kn' => 'ಶ್ರವಣ', 'ml' => 'തിരുവോണം', 'bn' => 'শ্রবণা', 'or' => 'ଶ୍ରବଣା', 'pa' => 'ਸ਼੍ਰਵਣ', 'as' => 'শ্ৰৱণা'],
        'Dhanishta' => ['en' => 'Dhanishta', 'hi' => 'धनिष्ठा', 'mr' => 'धनिष्ठा', 'gu' => 'ધનિષ્ઠા', 'te' => 'ధనిష్ఠ', 'ta' => 'அவிட்டம்', 'kn' => 'ಧನಿಷ್ಠಾ', 'ml' => 'അവിട്ടം', 'bn' => 'ধনিষ্ঠা', 'or' => 'ଧନିଷ୍ଠା', 'pa' => 'ਧਨਿਸ਼ਠਾ', 'as' => 'ধনিষ্ঠਾ'],
        'Shatabhisha' => ['en' => 'Shatabhisha', 'hi' => 'शतभिषा', 'mr' => 'शततारका', 'gu' => 'શતભિષા', 'te' => 'శతభిషం', 'ta' => 'சதயம்', 'kn' => 'ಶತಭಿಷಾ', 'ml' => 'ചതയം', 'bn' => 'শতভিষা', 'or' => 'ଶତଭିଷା', 'pa' => 'ਸ਼ਤਭਿਸ਼ਾ', 'as' => 'শতভিষা'],
        'Purva Bhadrapada' => ['en' => 'Purva Bhadrapada', 'hi' => 'पूर्वाभाद्रपद', 'mr' => 'पूर्वा भाद्रपदा', 'gu' => 'પૂર્વા ભાદ્રપદ', 'te' => 'పూర్వాభాద్ర', 'ta' => 'பூரட்டாதி', 'kn' => 'ಪೂರ್ವಾಭಾದ್ರ', 'ml' => 'പൂരുരുട്ടാതി', 'bn' => 'পূর্বভাদ্রপদ', 'or' => 'ପୂର୍ବ ଭାଦ୍ରପଦ', 'pa' => 'ਪੂਰਵਾ ਭਾਦਰਪਦ', 'as' => 'পূৰ্বভাদ্ৰপদ'],
        'Uttara Bhadrapada' => ['en' => 'Uttara Bhadrapada', 'hi' => 'उत्तराभाद्रपद', 'mr' => 'उत्तरा भाद्रपदा', 'gu' => 'ઉત્તરા ભાદ્રપદ', 'te' => 'ఉత్తరాభాద్ర', 'ta' => 'உத்திரட்டாதி', 'kn' => 'ಉತ್ತರಾಭಾದ್ರ', 'ml' => 'ഉത്രട്ടാതി', 'bn' => 'উত্তরভাদ্রপদ', 'or' => 'ଉତ୍ତର ଭାଦ୍ରପଦ', 'pa' => 'ਉੱਤਰਾ ਭਾਦਰਪਦ', 'as' => 'উত্তৰভাদ্ৰপদ'],
        'Revati' => ['en' => 'Revati', 'hi' => 'रेवती', 'mr' => 'रेवती', 'gu' => 'રેવતી', 'te' => 'రేవతి', 'ta' => 'ரேவதி', 'kn' => 'ರೇವತಿ', 'ml' => 'രേവതി', 'bn' => 'রেবতী', 'or' => 'ରେବତୀ', 'pa' => 'ਰੇਵਤੀ', 'as' => 'ৰেৱতী']
    ];

    public static function normalizeRegionKey(string $rawKey): string {
        $clean = strtolower(trim($rawKey));
        if ($clean === 'gujarat' || $clean === 'gujarati') return 'gujarati';
        if ($clean === 'bangla' || $clean === 'bengali') return 'bengali';
        if ($clean === 'oriya' || $clean === 'odia') return 'odia';
        if ($clean === 'kannad' || $clean === 'kannada') return 'kannada';
        if ($clean === 'kerala' || $clean === 'malayalam') return 'malayalam';
        if ($clean === 'tamil' || $clean === 'tamilnadu') return 'tamil';
        if ($clean === 'telugu' || $clean === 'andhra') return 'telugu';
        if ($clean === 'punjab' || $clean === 'punjabi') return 'punjabi';
        if ($clean === 'hindi' || $clean === 'north-india') return 'hindi';
        if ($clean === 'assam' || $clean === 'assamese') return 'assamese';
        return 'marathi';
    }

    public static function getRegionalDigits(int|string $num, string $regionKey): string {
        $norm = self::normalizeRegionKey($regionKey);
        $digits = self::$INDIC_DIGITS[$norm] ?? (self::$INDIC_DIGITS['hindi'] ?? []);
        if (empty($digits)) return (string)$num;
        return preg_replace_callback('/[0-9]/', function($m) use ($digits) {
            $d = (int)$m[0];
            return $digits[$d] ?? $m[0];
        }, (string)$num);
    }

    public static function getRegionalTithiDisplay(string $tithiName, string $paksha, string $regionKey): array {
        $norm = self::normalizeRegionKey($regionKey);
        $isShukla = ($paksha === 'Shukla');
        $tithiMap = [
            'Pratipada' => 1, 'Dwitiya' => 2, 'Tritiya' => 3, 'Chaturthi' => 4, 'Panchami' => 5,
            'Shashthi' => 6, 'Saptami' => 7, 'Ashtami' => 8, 'Navami' => 9, 'Dashami' => 10,
            'Ekadashi' => 11, 'Dwadashi' => 12, 'Trayodashi' => 13, 'Chaturdashi' => 14,
            'Purnima' => 15, 'Amavasya' => 30
        ];
        $num = $tithiMap[$tithiName] ?? 1;
        $isPurnima = ($tithiName === 'Purnima');
        $isAmavasya = ($tithiName === 'Amavasya');
        $isEkadashi = ($tithiName === 'Ekadashi');
        $nativeNum = self::getRegionalDigits($num, $norm);

        if ($norm === 'gujarati') {
            if ($isPurnima) return ['short' => 'પૂનમ', 'full' => 'શુદ્ધ પૂનમ', 'badge' => 'પૂનમ'];
            if ($isAmavasya) return ['short' => 'અમાસ', 'full' => 'વદ અમાસ', 'badge' => 'અમાસ'];
            $prefix = $isShukla ? 'સુદ' : 'વદ';
            $badge = $isEkadashi ? 'અગિયારસ' : null;
            $gujNames = [
                1 => 'એકમ', 2 => 'બીજ', 3 => 'ત્રીજ', 4 => 'ચોથ', 5 => 'પાંચમ', 6 => 'છઠ',
                7 => 'સાતમ', 8 => 'આઠમ', 9 => 'નોમ', 10 => 'દસમ', 11 => 'અગિયારસ',
                12 => 'બારસ', 13 => 'તેરસ', 14 => 'ચૌદશ'
            ];
            $nameStr = $gujNames[$num] ?? $nativeNum;
            return [
                'short' => "{$prefix} {$nativeNum}",
                'full' => "{$prefix} {$nameStr}",
                'badge' => $badge
            ];
        }

        if ($norm === 'marathi') {
            if ($isPurnima) return ['short' => 'पौर्णिमा', 'full' => 'पौर्णिमा', 'badge' => 'पौर्णिमा'];
            if ($isAmavasya) return ['short' => 'अमावास्या', 'full' => 'अमावास्या', 'badge' => 'अमावास्या'];
            $prefix = $isShukla ? 'शु.' : 'कृ.';
            $badge = $isEkadashi ? 'एकादशी' : null;
            $tName = ($tithiName === 'Pratipada') ? 'पाडवा' : $tithiName;
            return [
                'short' => "{$prefix} {$nativeNum}",
                'full' => ($isShukla ? 'शुक्ल' : 'कृष्ण') . " {$tName}",
                'badge' => $badge
            ];
        }

        if ($norm === 'telugu') {
            if ($isPurnima) return ['short' => 'పౌర్ణమి', 'full' => 'శుద్ధ పౌర్ణమి', 'badge' => 'పౌర్ణమి'];
            if ($isAmavasya) return ['short' => 'అమావాస్య', 'full' => 'బహుళ అమావాస్య', 'badge' => 'అమావాస్య'];
            $prefix = $isShukla ? 'శు.' : 'బ.';
            $badge = $isEkadashi ? 'ఏకాదశి' : null;
            $telNames = [
                1 => 'పాడ్యమి', 2 => 'విదియ', 3 => 'తదియ', 4 => 'చవితి', 5 => 'పంచమి', 6 => 'షష్ఠి',
                7 => 'సప్తమి', 8 => 'అష్టమి', 9 => 'నవమి', 10 => 'దశమి', 11 => 'ఏకాదశి',
                12 => 'ద్వాదశి', 13 => 'త్రయోదశి', 14 => 'చతుర్దశి'
            ];
            return [
                'short' => "{$prefix} {$nativeNum}",
                'full' => ($isShukla ? 'శుక్ల' : 'కృష్ణ') . ' ' . ($telNames[$num] ?? $nativeNum),
                'badge' => $badge
            ];
        }

        if ($norm === 'tamil') {
            if ($isPurnima) return ['short' => 'பௌர்ணமி', 'full' => 'பௌர்ணமி', 'badge' => 'பௌர்ணமி'];
            if ($isAmavasya) return ['short' => 'அமாவாசை', 'full' => 'அமாவாசை', 'badge' => 'அமாவாசை'];
            $prefix = $isShukla ? 'வள.' : 'தேய்.';
            $badge = $isEkadashi ? 'ஏகாதசி' : null;
            $tamNames = [
                1 => 'பிரதமை', 2 => 'துவிதியை', 3 => 'திருதியை', 4 => 'சதுர்த்தி', 5 => 'பஞ்சமி', 6 => 'சஷ்டி',
                7 => 'சப்தமி', 8 => 'அஷ்டமி', 9 => 'நவமி', 10 => 'தசமி', 11 => 'ஏகாதசி',
                12 => 'துவாதசி', 13 => 'திரயோதசி', 14 => 'சதுர்தசி'
            ];
            return [
                'short' => "{$prefix} {$nativeNum}",
                'full' => ($isShukla ? 'வளர்பிறை' : 'தேய்பிறை') . ' ' . ($tamNames[$num] ?? $nativeNum),
                'badge' => $badge
            ];
        }

        if ($norm === 'kannada') {
            if ($isPurnima) return ['short' => 'ಹುಣ್ಣಿಮೆ', 'full' => 'ಹುಣ್ಣಿಮೆ', 'badge' => 'ಹುಣ್ಣಿಮೆ'];
            if ($isAmavasya) return ['short' => 'ಅಮಾವಾಸ್ಯೆ', 'full' => 'ಅಮಾವಾಸ್ಯೆ', 'badge' => 'ಅಮಾವಾಸ್ಯೆ'];
            $prefix = $isShukla ? 'ಶು.' : 'ಕೃ.';
            $badge = $isEkadashi ? 'ಏಕಾದಶಿ' : null;
            $knNames = [
                1 => 'ಪಾಡ್ಯ', 2 => 'ಬಿದಿಗೆ', 3 => 'ತದಿಗೆ', 4 => 'ಚೌತಿ', 5 => 'ಪಂಚಮಿ', 6 => 'ಷಷ್ಠಿ',
                7 => 'ಸಪ್ತಮಿ', 8 => 'ಅಷ್ಟಮಿ', 9 => 'ನವಮಿ', 10 => 'ದಶಮಿ', 11 => 'ಏಕಾದಶಿ',
                12 => 'ದ್ವಾದಶಿ', 13 => 'ತ್ರಯೋದಶಿ', 14 => 'ಚತುರ್ದಶಿ'
            ];
            return [
                'short' => "{$prefix} {$nativeNum}",
                'full' => ($isShukla ? 'ಶುಕ್ಲ' : 'ಕೃಷ್ಣ') . ' ' . ($knNames[$num] ?? $nativeNum),
                'badge' => $badge
            ];
        }

        if ($norm === 'bengali') {
            if ($isPurnima) return ['short' => 'পূর্ণিমা', 'full' => 'পূর্ণিমা', 'badge' => 'পূর্ণিমা'];
            if ($isAmavasya) return ['short' => 'অমাবস্যা', 'full' => 'অমাবস্যা', 'badge' => 'অমাবস্যা'];
            $prefix = $isShukla ? 'শু.' : 'কৃ.';
            $badge = $isEkadashi ? 'একাদশী' : null;
            $bnNames = [
                1 => 'প্রতিপদ', 2 => 'দ্বিতীয়া', 3 => 'তৃতীয়া', 4 => 'চতুর্থী', 5 => 'পঞ্চমী', 6 => 'ষষ্ঠী',
                7 => 'সপ্তমী', 8 => 'অষ্টমী', 9 => 'নবমী', 10 => 'দশমী', 11 => 'একাদশী',
                12 => 'দ্বাদশী', 13 => 'ত্রয়োদশী', 14 => 'চতুর্দশী'
            ];
            return [
                'short' => "{$prefix} {$nativeNum}",
                'full' => ($isShukla ? 'শুক্ল' : 'কৃষ্ণ') . ' ' . ($bnNames[$num] ?? $nativeNum),
                'badge' => $badge
            ];
        }

        if ($norm === 'odia') {
            if ($isPurnima) return ['short' => 'ପୂର୍ଣ୍ଣିମା', 'full' => 'ପୂର୍ଣ୍ଣିମା', 'badge' => 'ପୂର୍ଣ୍ଣିମା'];
            if ($isAmavasya) return ['short' => 'ଅମାବାସ୍ୟା', 'full' => 'ଅମାବାସ୍ୟା', 'badge' => 'ଅମାବାସ୍ୟା'];
            $prefix = $isShukla ? 'ଶୁ.' : 'କୃ.';
            $badge = $isEkadashi ? 'ଏକାଦଶୀ' : null;
            $orNames = [
                1 => 'ପ୍ରତିପଦା', 2 => 'ଦ୍ୱିତୀୟା', 3 => 'ତୃତୀୟା', 4 => 'ଚତୁର୍ଥୀ', 5 => 'ପଞ୍ଚମୀ', 6 => 'ଷଷ୍ଠୀ',
                7 => 'ସପ୍ତମୀ', 8 => 'ଅଷ୍ଟମୀ', 9 => 'ନବମୀ', 10 => 'ଦଶମୀ', 11 => 'ଏକାଦଶୀ',
                12 => 'ଦ୍ୱାଦଶୀ', 13 => 'ତ୍ରୟୋଦଶୀ', 14 => 'ଚତୁର୍ଦ୍ଦଶୀ'
            ];
            return [
                'short' => "{$prefix} {$nativeNum}",
                'full' => ($isShukla ? 'ଶୁକ୍ଳ' : 'କୃଷ୍ଣ') . ' ' . ($orNames[$num] ?? $nativeNum),
                'badge' => $badge
            ];
        }

        if ($norm === 'malayalam') {
            if ($isPurnima) return ['short' => 'പൗർണ്ണമി', 'full' => 'പൗർണ്ണമി', 'badge' => 'പൗർണ്ണമി'];
            if ($isAmavasya) return ['short' => 'അമാവാസി', 'full' => 'അമാവാസി (വാവ്)', 'badge' => 'അമാവാസി'];
            $prefix = $isShukla ? 'ശു.' : 'കൃ.';
            $badge = $isEkadashi ? 'ഏകാദശി' : null;
            $mlNames = [
                1 => 'പ്രഥമ', 2 => 'ദ്വിതീയ', 3 => 'തൃതീയ', 4 => 'ചതുർത്ഥി', 5 => 'പഞ്ചമി', 6 => 'ഷഷ്ഠി',
                7 => 'സപ്തമി', 8 => 'അഷ്ടമി', 9 => 'നവമി', 10 => 'ദശമി', 11 => 'ഏകാദശി',
                12 => 'ദ്വാദശി', 13 => 'ത്രയോദശി', 14 => 'ചതുർദ്ദശി'
            ];
            return [
                'short' => "{$prefix} {$nativeNum}",
                'full' => ($isShukla ? 'ശുക്ല' : 'കൃഷ്ണ') . ' ' . ($mlNames[$num] ?? $nativeNum),
                'badge' => $badge
            ];
        }

        if ($norm === 'punjabi') {
            if ($isPurnima) return ['short' => 'ਪੂਰਨਮਾਸ਼ੀ', 'full' => 'ਪੂਰਨਮਾਸ਼ੀ', 'badge' => 'ਪੂਰਨਮਾਸ਼ੀ'];
            if ($isAmavasya) return ['short' => 'ਮੱਸਿਆ', 'full' => 'ਮੱਸਿਆ', 'badge' => 'ਮੱਸਿਆ'];
            $prefix = $isShukla ? 'ਸ਼ੁ.' : 'ਕ੍ਰਿ.';
            $badge = $isEkadashi ? 'ਇਕਾਦਸ਼ੀ' : null;
            return [
                'short' => "{$prefix} {$nativeNum}",
                'full' => ($isShukla ? 'ਸ਼ੁਕਲ' : 'ਕ੍ਰਿਸ਼ਨ') . " ਪੱਖ ਤਿਥੀ {$nativeNum}",
                'badge' => $badge
            ];
        }

        if ($norm === 'assamese') {
            if ($isPurnima) return ['short' => 'পূৰ্ণিমা', 'full' => 'পূৰ্ণিমা', 'badge' => 'পূৰ্ণিমা'];
            if ($isAmavasya) return ['short' => 'অমাৱস্যা', 'full' => 'অমাৱস্যা', 'badge' => 'অমাৱস্যা'];
            $prefix = $isShukla ? 'শু.' : 'কৃ.';
            $badge = $isEkadashi ? 'একাদশী' : null;
            $asNames = [
                1 => 'প্ৰতিপদ', 2 => 'দ্বিতীয়া', 3 => 'তৃতীয়া', 4 => 'চতুৰ্থী', 5 => 'পঞ্চমী', 6 => 'ষষ্ঠী',
                7 => 'সপ্তমী', 8 => 'অષ્ટমী', 9 => 'নৱমী', 10 => 'দশমী', 11 => 'একাদশী',
                12 => 'দ্বাদশী', 13 => 'ত্ৰয়োদশী', 14 => 'চতুৰ্দ্দশী'
            ];
            return [
                'short' => "{$prefix} {$nativeNum}",
                'full' => ($isShukla ? 'শুক্ল' : 'কৃষ্ণ') . ' ' . ($asNames[$num] ?? $nativeNum),
                'badge' => $badge
            ];
        }

        // Default Hindi / Devanagari
        if ($isPurnima) return ['short' => 'पूर्णिमा', 'full' => 'पूर्णिमा', 'badge' => 'पूर्णिमा'];
        if ($isAmavasya) return ['short' => 'अमावस्या', 'full' => 'अमावस्या', 'badge' => 'अमावस्या'];
        $prefix = $isShukla ? 'शु.' : 'कृ.';
        return [
            'short' => "{$prefix} {$nativeNum}",
            'full' => ($isShukla ? 'शुक्ल' : 'कृष्ण') . " {$tithiName}",
            'badge' => $isEkadashi ? 'एकादशी' : null
        ];
    }

    public static function getLocalizedNakshatraName(string $nakshatra, string $regionKey): string {
        $norm = self::normalizeRegionKey($regionKey);
        $regionToLang = [
            'gujarati' => 'gu', 'marathi' => 'mr', 'telugu' => 'te', 'tamil' => 'ta',
            'kannada' => 'kn', 'malayalam' => 'ml', 'bengali' => 'bn', 'odia' => 'or',
            'punjabi' => 'pa', 'assamese' => 'as', 'hindi' => 'hi'
        ];
        $lang = $regionToLang[$norm] ?? 'hi';
        $match = self::$NAKSHATRA_TRANSLATIONS[$nakshatra] ?? null;
        if ($match && isset($match[$lang])) {
            return $match[$lang];
        }
        return $nakshatra;
    }

    public static function getLocalizedFestivalName(array|string $fest, string $regionKey): string {
        $norm = self::normalizeRegionKey($regionKey);
        $regionToLang = [
            'gujarati' => 'gu', 'marathi' => 'mr', 'telugu' => 'te', 'tamil' => 'ta',
            'kannada' => 'kn', 'malayalam' => 'ml', 'bengali' => 'bn', 'odia' => 'or',
            'punjabi' => 'pa', 'assamese' => 'as', 'hindi' => 'hi'
        ];
        $lang = $regionToLang[$norm] ?? 'hi';

        if (is_array($fest)) {
            if (!empty($fest['nameRegional'][$lang])) {
                return $fest['nameRegional'][$lang];
            }
            if (($lang === 'hi' || $lang === 'mr') && !empty($fest['nameHi'])) {
                return $fest['nameHi'];
            }
            $slug = $fest['slug'] ?? ($fest['id'] ?? '');
            if ($slug === 'makar-sankranti-2027') {
                $m = ['gu' => 'મકર સંક્રાંતિ (ઉત્તરાયણ)', 'mr' => 'मकर संक्रांत', 'te' => 'మకర సంక్రాంతి', 'ta' => 'தை பொங்கல்', 'kn' => 'ಮಕರ ಸಂಕ್ರಾಂತಿ', 'bn' => 'পৌষ সংক্রান্তি', 'or' => 'ମକର ସଂକ୍ରାନ୍ତି', 'ml' => 'മകരസംക്રાന്തി', 'pa' => 'ਮਾਘੀ / ਮਕਰ ਸੰਕ੍ਰਾਂਤੀ', 'as' => 'মাঘ বিহু'];
                if (isset($m[$lang])) return $m[$lang];
            }
            return $fest['name'] ?? '';
        }
        return (string)$fest;
    }

    public static function getRegionalTableHeaders(string $regionKey): array {
        $norm = self::normalizeRegionKey($regionKey);
        $headers = [
            'gujarati' => [
                'date' => 'તારીખ અને વાર',
                'tithi' => 'સ્થાનિક તિથિ અને પક્ષ',
                'nakshatra' => 'નક્ષત્ર',
                'sun' => 'સૂર્યોદય / સૂર્યાસ્ત',
                'fest' => 'તહેવાર અને વ્રત',
                'panchang' => 'પંચાંગ',
                'hint' => 'દૈનિક તિથિ, નક્ષત્ર, તહેવાર અને શુભ મુહૂર્ત જોવા માટે કોઈપણ તારીખ પર ક્લિક કરો.',
                'monthSelect' => '૧૨ મહિનાનું પંચાંગ (મહિનો પસંદ કરો):',
                'gridTitle' => 'કેલેન્ડર ગ્રીડ',
                'tableTitle' => 'તારીખ સૂચિ (દૈનિક પંચાંગ કોષ્ટક)',
                'viewPanchang' => 'પંચાંગ જુઓ →'
            ],
            'marathi' => [
                'date' => 'दिनांक व वार',
                'tithi' => 'स्थानिक तिथी व पक्ष',
                'nakshatra' => 'नक्षत्र',
                'sun' => 'सूर्योदय / सूर्यास्त',
                'fest' => 'सण व उपवास',
                'panchang' => 'पंचांग',
                'hint' => 'दैनिक तिथी, नक्षत्र, सण, एकादशी व शुभ मुहूर्त जाणून घेण्यासाठी कोणत्याही तारखेवर क्लिक करा.',
                'monthSelect' => '१२ महिन्यांची दिनदर्शिका (महिना निवडा):',
                'gridTitle' => 'दिनदर्शिका ग्रिड',
                'tableTitle' => 'तारीख सूची (दैनिक पंचांग तक्ता)',
                'viewPanchang' => 'पंचांग पहा →'
            ],
            'telugu' => [
                'date' => 'తేదీ & వారం',
                'tithi' => 'ప్రాంతీయ తిథి & పక్షం',
                'nakshatra' => 'నక్షత్రం',
                'sun' => 'సూర్యోదయం / సూర్యాస్తమయం',
                'fest' => 'పండుగలు & వ్రతాలు',
                'panchang' => 'పంచాంగం',
                'hint' => 'రోజువారీ తిథి, నక్షత్రం, పండుగలు మరియు శుభ ముహూర్తాల కోసం ఏదైనా తేదీపై క్లిక్ చేయండి.',
                'monthSelect' => '12 నెలల క్యాలెండర్ (నెల ఎంచుకోండి):',
                'gridTitle' => 'క్యాలెండర్ గ్రిడ్',
                'tableTitle' => 'తేదీల పట్టిక',
                'viewPanchang' => 'పంచాంగం →'
            ],
            'tamil' => [
                'date' => 'தேதி & நாள்',
                'tithi' => 'திதி & பட்சம்',
                'nakshatra' => 'நட்சத்திரம்',
                'sun' => 'சூரியோதயம் / சூரிய அஸ்தமனம்',
                'fest' => 'திருவிழா & விரதம்',
                'panchang' => 'பஞ்சாங்கம்',
                'hint' => 'தினசரி திதி, நட்சத்திரம், விரதம் மற்றும் சுப முகூர்த்தங்களை அறிய தேதியை கிளிக் செய்யவும்.',
                'monthSelect' => '12 மாத காலண்டர் (மாதத்தை தேர்ந்தெடுக்கவும்):',
                'gridTitle' => 'காலண்டர் கட்டம்',
                'tableTitle' => 'தேதி பட்டியல்',
                'viewPanchang' => 'பஞ்சாங்கம் →'
            ],
            'kannada' => [
                'date' => 'ದಿನಾಂಕ & ವಾರ',
                'tithi' => 'ಸ್ಥಳೀಯ ತಿಥಿ & ಪಕ್ಷ',
                'nakshatra' => 'ನಕ್ಷತ್ರ',
                'sun' => 'ಸೂರ್ಯೋದಯ / ಸೂರ್ಯಾಸ್ತ',
                'fest' => 'ಹಬ್ಬಗಳು & ವ್ರತಗಳು',
                'panchang' => 'ಪಂಚಾಂಗ',
                'hint' => 'ದೈನಂದಿನ ತಿಥಿ, ನಕ್ಷತ್ರ, ಹಬ್ಬಗಳು ಮತ್ತು ಶುಭ ಮುಹೂರ್ತಗಳನ್ನು ತಿಳಿಯಲು ಯಾವುದೇ ದಿನಾಂಕವನ್ನು ಕ್ಲಿಕ್ ಮಾಡಿ.',
                'monthSelect' => '12 ತಿಂಗಳ ಕ್ಯಾಲೆಂಡರ್ (ತಿಂಗಳು ಆಯ್ಕೆಮಾಡಿ):',
                'gridTitle' => 'ಕ್ಯಾಲೆಂಡರ್ ಗ್ರಿಡ್',
                'tableTitle' => 'ದಿನಾಂಕ ಪಟ್ಟಿ',
                'viewPanchang' => 'ಪಂಚಾಂಗ →'
            ],
            'bengali' => [
                'date' => 'তারিখ ও বার',
                'tithi' => 'স্থানীয় তিথি ও পক্ষ',
                'nakshatra' => 'নক্ষত্র',
                'sun' => 'সূর্যোদয় / সূর্যাস্ত',
                'fest' => 'উৎসব ও ব্রত',
                'panchang' => 'পঞ্জিকা',
                'hint' => 'দৈনিক তিথি, নক্ষত্র, উৎসব ও শুভ মুহূর্ত দেখতে যে কোনো তারিখে ক্লিক করুন।',
                'monthSelect' => '১২ মাসের ক্যালেন্ডার (মাস নির্বাচন করুন):',
                'gridTitle' => 'পঞ্জিকা গ্রিড',
                'tableTitle' => 'তারিখ তালিকা',
                'viewPanchang' => 'পঞ্জিকা দেখুন →'
            ],
            'odia' => [
                'date' => 'ତାରିଖ ଓ ବାର',
                'tithi' => 'ସ୍ଥାନୀୟ ତିଥି ଓ ପକ୍ଷ',
                'nakshatra' => 'ନକ୍ଷତ୍ର',
                'sun' => 'ସୂର୍ଯ୍ୟୋଦୟ / ସୂର୍ଯ୍ୟାସ୍ତ',
                'fest' => 'ପର୍ବ ଓ ବ୍ରତ',
                'panchang' => 'ପଞ୍ଜିକା',
                'hint' => 'ଦୈନିକ ତିଥି, ନକ୍ଷତ୍ର, ପର୍ବ ଏବଂ ଶୁଭ ମୁହୂର୍ତ୍ତ ଦେଖିବା ପାଇଁ ଯେକୌଣସି ତାରିଖ ଉପରେ କ୍ଲିକ୍ କରନ୍ତୁ।',
                'monthSelect' => '୧୨ ମାସର ପଞ୍ଜିକା (ମାସ ଚୟନ କରନ୍ତୁ):',
                'gridTitle' => 'କ୍ୟାଲେଣ୍ଡର ଗ୍ରିଡ୍',
                'tableTitle' => 'ତାରିଖ ସୂଚୀ',
                'viewPanchang' => 'ପଞ୍ଜିକା ଦେଖନ୍ତୁ →'
            ],
            'malayalam' => [
                'date' => 'തീയതിയും ദിവസവും',
                'tithi' => 'പ്രാദേശിക തിഥിയും പക്ഷവും',
                'nakshatra' => 'നക്ഷത്രം',
                'sun' => 'സൂര്യോദയം / സൂര್ಯಾസ്തമയം',
                'fest' => 'ഉത്സവങ്ങളും വ്രതങ്ങളും',
                'panchang' => 'പഞ്ചാംഗം',
                'hint' => 'ദിവസേനയുള്ള തിഥി, നക്ഷത്രം, വ്രതങ്ങൾ, ശുഭ മുഹൂർത്തങ്ങൾ എന്നിവ അറിയാൻ തീയതിയിൽ ക്ലിക്ക് ചെയ്യുക.',
                'monthSelect' => '12 മാസത്തെ കലണ്ടർ (മാസം തിരഞ്ഞെടുക്കുക):',
                'gridTitle' => 'കലണ്ടർ ഗ്രിഡ്',
                'tableTitle' => 'തീയതി പട്ടിക',
                'viewPanchang' => 'പഞ്ചാംഗം →'
            ],
            'punjabi' => [
                'date' => 'ਮਿਤੀ ਅਤੇ ਵਾਰ',
                'tithi' => 'ਤਿਥੀ ਅਤੇ ਪੱਖ',
                'nakshatra' => 'ਨਕਸ਼ਤਰ',
                'sun' => 'ਸੂਰਜ ਚੜ੍ਹਨਾ / ਡੁੱਬਣਾ',
                'fest' => 'ਤਿਉਹਾਰ ਅਤੇ ਵਰਤ',
                'panchang' => 'ਪੰਚਾਂਗ',
                'hint' => 'ਰੋਜ਼ਾਨਾ ਤਿਥੀ, ਨਕਸ਼ਤਰ, ਤਿਉਹਾਰ ਅਤੇ ਸ਼ੁਭ ਮਹੂਰਤ ਦੇਖਣ ਲਈ ਕਿਸੇ ਵੀ ਮਿਤੀ ਤੇ ਕਲਿੱਕ ਕਰੋ।',
                'monthSelect' => '12 ਮਹੀਨਿਆਂ ਦਾ ਕੈਲੰਡਰ (ਮਹੀਨਾ ਚੁਣੋ):',
                'gridTitle' => 'ਕੈਲੰਡਰ ਗ੍ਰਿਡ',
                'tableTitle' => 'ਮਿਤੀ ਸੂਚੀ',
                'viewPanchang' => 'ਪੰਚਾਂਗ ਦੇਖੋ →'
            ],
            'assamese' => [
                'date' => 'তাৰিখ আৰু বাৰ',
                'tithi' => 'স্থানীয় তিথি আৰু পক্ষ',
                'nakshatra' => 'নক্ষত্ৰ',
                'sun' => 'সূৰ্যোদয় / সূৰ্যাস্ত',
                'fest' => 'উৎসৱ আৰু ব্ৰত',
                'panchang' => 'পঞ্জিকা',
                'hint' => 'দৈনিক তিথি, নক্ষত্ৰ, উৎসৱ আৰু শুভ মুহূৰ্ত চাবলৈ যিকোনো তাৰিখত ক্লিক কৰক।',
                'monthSelect' => '১২ মাহৰ পঞ্জিকা (মাহ বাছক):',
                'gridTitle' => 'পঞ্জিকা গ্ৰিড',
                'tableTitle' => 'তাৰিখ তালিকা',
                'viewPanchang' => 'পঞ্জিকা চাওক →'
            ]
        ];

        return $headers[$norm] ?? [
            'date' => 'Date & Day',
            'tithi' => 'Tithi & Paksha',
            'nakshatra' => 'Nakshatra',
            'sun' => 'Sunrise / Sunset',
            'fest' => 'Festival / Vrat',
            'panchang' => 'Panchang',
            'hint' => 'Click on any calendar date to inspect full daily astronomical Panchang and Choghadiya.',
            'monthSelect' => 'Select Month (12 Months Calendar):',
            'gridTitle' => 'Calendar Grid',
            'tableTitle' => 'Date Table (Daily Panchang & Tithi Table)',
            'viewPanchang' => 'View Panchang →'
        ];
    }

    public static array $CITIES = [
        'delhi' => ['name' => 'New Delhi', 'nameHi' => 'नई दिल्ली', 'state' => 'Delhi', 'country' => 'India', 'timezone' => 'Asia/Kolkata'],
        'mumbai' => ['name' => 'Mumbai', 'nameHi' => 'मुंबई', 'state' => 'Maharashtra', 'country' => 'India', 'timezone' => 'Asia/Kolkata'],
        'pune' => ['name' => 'Pune', 'nameHi' => 'पुणे', 'state' => 'Maharashtra', 'country' => 'India', 'timezone' => 'Asia/Kolkata'],
        'nagpur' => ['name' => 'Nagpur', 'nameHi' => 'नागपुर', 'state' => 'Maharashtra', 'country' => 'India', 'timezone' => 'Asia/Kolkata'],
        'ahmedabad' => ['name' => 'Ahmedabad', 'nameHi' => 'અમદાવાદ', 'state' => 'Gujarat', 'country' => 'India', 'timezone' => 'Asia/Kolkata'],
        'surat' => ['name' => 'Surat', 'nameHi' => 'સુરત', 'state' => 'Gujarat', 'country' => 'India', 'timezone' => 'Asia/Kolkata'],
        'bengaluru' => ['name' => 'Bengaluru', 'nameHi' => 'ಬೆಂಗಳೂರು', 'state' => 'Karnataka', 'country' => 'India', 'timezone' => 'Asia/Kolkata'],
        'hyderabad' => ['name' => 'Hyderabad', 'nameHi' => 'హైదరాబాద్', 'state' => 'Telangana', 'country' => 'India', 'timezone' => 'Asia/Kolkata'],
        'chennai' => ['name' => 'Chennai', 'nameHi' => 'சென்னை', 'state' => 'Tamil Nadu', 'country' => 'India', 'timezone' => 'Asia/Kolkata'],
        'kolkata' => ['name' => 'Kolkata', 'nameHi' => 'কলকাতা', 'state' => 'West Bengal', 'country' => 'India', 'timezone' => 'Asia/Kolkata'],
        'jaipur' => ['name' => 'Jaipur', 'nameHi' => 'जयपुर', 'state' => 'Rajasthan', 'country' => 'India', 'timezone' => 'Asia/Kolkata'],
        'lucknow' => ['name' => 'Lucknow', 'nameHi' => 'लखनऊ', 'state' => 'Uttar Pradesh', 'country' => 'India', 'timezone' => 'Asia/Kolkata'],
        'varanasi' => ['name' => 'Varanasi', 'nameHi' => 'वाराणसी', 'state' => 'Uttar Pradesh', 'country' => 'India', 'timezone' => 'Asia/Kolkata'],
        'patna' => ['name' => 'Patna', 'nameHi' => 'पटना', 'state' => 'Bihar', 'country' => 'India', 'timezone' => 'Asia/Kolkata'],
        'newyork' => ['name' => 'New York', 'nameHi' => 'न्यूयॉर्क', 'state' => 'NY', 'country' => 'USA', 'timezone' => 'America/New_York'],
        'london' => ['name' => 'London', 'nameHi' => 'लंदन', 'state' => 'England', 'country' => 'UK', 'timezone' => 'Europe/London'],
        'dubai' => ['name' => 'Dubai', 'nameHi' => 'दुबई', 'state' => 'Dubai', 'country' => 'UAE', 'timezone' => 'Asia/Dubai'],
        'toronto' => ['name' => 'Toronto', 'nameHi' => 'टोरंटो', 'state' => 'ON', 'country' => 'Canada', 'timezone' => 'America/Toronto'],
        'sydney' => ['name' => 'Sydney', 'nameHi' => 'सिडनी', 'state' => 'NSW', 'country' => 'Australia', 'timezone' => 'Australia/Sydney']
    ];

    public static function sanitizeTitle(string $title): string {
        $title = trim($title);
        if (mb_strlen($title, 'UTF-8') <= 58) return $title;
        $pipeParts = explode('|', $title);
        if (count($pipeParts) > 1 && mb_strlen(trim($pipeParts[0]), 'UTF-8') <= 58 && mb_strlen(trim($pipeParts[0]), 'UTF-8') >= 25) {
            return trim($pipeParts[0]);
        }
        $dashParts = explode(' – ', $title);
        if (count($dashParts) > 1 && mb_strlen(trim($dashParts[0]), 'UTF-8') <= 58 && mb_strlen(trim($dashParts[0]), 'UTF-8') >= 25) {
            return trim($dashParts[0]);
        }
        $hyphenParts = explode(' - ', $title);
        if (count($hyphenParts) > 1 && mb_strlen(trim($hyphenParts[0]), 'UTF-8') <= 58 && mb_strlen(trim($hyphenParts[0]), 'UTF-8') >= 25) {
            return trim($hyphenParts[0]);
        }
        $cut = mb_substr($title, 0, 55, 'UTF-8');
        $lastSpace = mb_strrpos($cut, ' ', 0, 'UTF-8');
        return ($lastSpace > 30 ? mb_substr($cut, 0, $lastSpace, 'UTF-8') : $cut) . '...';
    }

    public static function sanitizeDescription(string $desc): string {
        $desc = trim($desc);
        $len = mb_strlen($desc, 'UTF-8');
        if ($len <= 158 && $len >= 70) return $desc;
        if ($len > 158) {
            $cut = mb_substr($desc, 0, 154, 'UTF-8');
            $lastSpace = mb_strrpos($cut, ' ', 0, 'UTF-8');
            return ($lastSpace > 115 ? mb_substr($cut, 0, $lastSpace, 'UTF-8') : $cut) . '.';
        }
        return $desc;
    }

    /**
     * Resolve SEO Metadata for any incoming URI path
     */
    public static function getMetadata(string $path): array {
        $cleanPath = trim(parse_url($path, PHP_URL_PATH) ?? '/', '/');
        $cleanPath = '/' . $cleanPath;
        if ($cleanPath !== '/') {
            $cleanPath = rtrim($cleanPath, '/');
        }

        $meta = self::resolveRouteMetadata($cleanPath);
        $meta['path'] = $cleanPath;
        $meta['title'] = self::sanitizeTitle($meta['title'] ?? '');
        $meta['description'] = self::sanitizeDescription($meta['description'] ?? '');
        $meta['ogTitle'] = self::sanitizeTitle($meta['ogTitle'] ?? $meta['title']);
        $meta['ogDescription'] = self::sanitizeDescription($meta['ogDescription'] ?? $meta['description']);
        $meta['ogImage'] = $meta['ogImage'] ?? (self::SITE_URL . '/og-image.jpg');
        $meta['ogType'] = $meta['ogType'] ?? (($meta['schemaType'] ?? '') === 'Article' ? 'article' : 'website');
        if (!empty($meta['canonicalUrl']) && $meta['canonicalUrl'] !== (self::SITE_URL . '/')) {
            $meta['canonicalUrl'] = rtrim($meta['canonicalUrl'], '/');
        }
        if (!empty($meta['breadcrumbs'])) {
            foreach ($meta['breadcrumbs'] as &$b) {
                if (!empty($b['url']) && $b['url'] !== '/' && !str_starts_with($b['url'], 'http')) {
                    $b['url'] = rtrim($b['url'], '/');
                }
            }
            unset($b);
        }
        return $meta;
    }

    /**
     * Internal resolver for route metadata
     */
    private static function resolveRouteMetadata(string $cleanPath): array {
        // Homepage
        if ($cleanPath === '/' || $cleanPath === '') {
            return [
                'title' => 'Hindu Calendar 2027 & Daily Panchang | NewsDarshan',
                'description' => 'Accurate Hindu Calendar 2027 with daily Panchang, Tithi, Nakshatra, Shubh Muhurat, Choghadiya, 11 regional calendars, festivals, and temple timings.',
                'h1' => 'Hindu Calendar 2027 & Daily Panchang (पंचांग एवं हिंदू कैलेंडर २०२७)',
                'canonicalUrl' => self::SITE_URL . '/',
                'ogTitle' => 'Hindu Calendar 2027 & Daily Panchang | NewsDarshan',
                'ogDescription' => 'Explore 12-month Hindu Calendar 2027, daily tithi calculations, sunrise/sunset, festival lists, and auspicious muhurats.',
                'robots' => 'index, follow',
                'breadcrumbs' => [['name' => 'Home', 'url' => '/']],
                'schemaType' => 'WebSite',
                'faq' => [
                    ['question' => 'What is Hindu Calendar 2027 on NewsDarshan?', 'answer' => 'NewsDarshan provides a real-time astronomical Vedic Hindu Calendar 2027 with daily Panchang (Tithi, Vara, Nakshatra, Yoga, Karana), auspicious Choghadiya, and festivals across all regional traditions.'],
                    ['question' => 'Which Samvat era is used in 2027?', 'answer' => 'The year 2027 corresponds to Vikram Samvat 2083-2084 and Shalivahana Shaka Samvat 1948-1949.']
                ]
            ];
        }

        // Today / Panchang / City Panchang
        if ($cleanPath === '/today' || $cleanPath === '/panchang' || preg_match('#^/panchang/([a-z0-9-]+)$#i', $cleanPath, $cm)) {
            $cityId = isset($cm[1]) ? strtolower($cm[1]) : '';
            $city = $cityId ? (CalendarData::getCityById($cityId) ?? (self::$CITIES[$cityId] ?? null)) : null;
            if ($city) {
                $cName = $city['name'];
                return [
                    'title' => "Today's Panchang {$cName} – Tithi & Rahu Kaal",
                    'description' => "Live Vedic Panchang for {$cName} ({$city['country']}). Check today's exact sunrise, sunset, Tithi, Nakshatra, Yoga, Karana, Abhijit Muhurat, and Rahu Kaal.",
                    'h1' => "Today's Panchang in {$cName} – Daily Vedic Almanac",
                    'canonicalUrl' => self::SITE_URL . "/panchang/{$cityId}",
                    'robots' => 'index, follow',
                    'breadcrumbs' => [
                        ['name' => 'Home', 'url' => '/'],
                        ['name' => 'Panchang', 'url' => '/panchang'],
                        ['name' => $cName, 'url' => "/panchang/{$cityId}"]
                    ],
                    'schemaType' => 'Place',
                    'place' => $city,
                    'faq' => [
                        ['question' => "How are {$cName} Panchang timings calculated?", 'answer' => "NewsDarshan calculates local sunrise, sunset, Tithi, and Rahu Kaal specifically for {$cName}'s geographic coordinates and timezone."]
                    ]
                ];
            }
            $isToday = ($cleanPath === '/today');
            return [
                'title' => $isToday ? "Today's Panchang – Live Tithi, Nakshatra & Muhurat" : 'Daily Vedic Panchang – Tithi, Nakshatra & Rahu Kaal',
                'description' => "Check today's accurate Hindu Panchang with live Tithi, Nakshatra, Yoga, Karana, Sunrise, Sunset, Abhijit Muhurat, and Rahu Kaal across 100+ cities.",
                'h1' => $isToday ? "Today's Panchang – Live Tithi, Nakshatra & Muhurat" : 'Daily Vedic Panchang & Astronomical Almanac',
                'canonicalUrl' => self::SITE_URL . ($isToday ? '/today' : '/panchang'),
                'robots' => 'index, follow',
                'breadcrumbs' => [
                    ['name' => 'Home', 'url' => '/'],
                    ['name' => $isToday ? "Today's Panchang" : 'Panchang', 'url' => $isToday ? '/today' : '/panchang']
                ],
                'schemaType' => 'WebPage',
                'faq' => [
                    ['question' => 'What are the five limbs of daily Panchang?', 'answer' => 'The five limbs (Pancha-Anga) are Tithi (lunar day), Vara (weekday), Nakshatra (lunar mansion), Yoga (solar-lunar sum), and Karana (half-tithi).']
                ]
            ];
        }

        // Choghadiya & City Choghadiya
        if ($cleanPath === '/choghadiya' || preg_match('#^/choghadiya/([a-z0-9-]+)$#i', $cleanPath, $cm)) {
            $cityId = isset($cm[1]) ? strtolower($cm[1]) : '';
            $city = $cityId ? (CalendarData::getCityById($cityId) ?? (self::$CITIES[$cityId] ?? null)) : null;
            if ($city) {
                $cName = $city['name'];
                return [
                    'title' => "Today's Choghadiya {$cName} – Day & Night Muhurat",
                    'description' => "Accurate day and night Choghadiya timings for {$cName}. Find Amrit, Shubh, Labh, and Char auspicious windows alongside Rahu Kaal and Kaal slots.",
                    'h1' => "Today's Choghadiya in {$cName} (Day & Night Timings)",
                    'canonicalUrl' => self::SITE_URL . "/choghadiya/{$cityId}",
                    'robots' => 'index, follow',
                    'breadcrumbs' => [
                        ['name' => 'Home', 'url' => '/'],
                        ['name' => 'Choghadiya', 'url' => '/choghadiya'],
                        ['name' => $cName, 'url' => "/choghadiya/{$cityId}"]
                    ],
                    'schemaType' => 'Place',
                    'place' => $city,
                    'faq' => []
                ];
            }
            return [
                'title' => "Today's Choghadiya – Day & Night Shubh Timings",
                'description' => "Live Day and Night Choghadiya Muhurat table with Amrit, Shubh, Labh, Char, Rog, Kaal, and Udveg time slots calculated from local sunrise and sunset.",
                'h1' => "Today's Choghadiya – Day & Night Auspicious Timings",
                'canonicalUrl' => self::SITE_URL . '/choghadiya',
                'robots' => 'index, follow',
                'breadcrumbs' => [
                    ['name' => 'Home', 'url' => '/'],
                    ['name' => 'Choghadiya', 'url' => '/choghadiya']
                ],
                'schemaType' => 'WebPage',
                'faq' => [
                    ['question' => 'Which Choghadiya slots are most auspicious?', 'answer' => 'Amrit, Shubh, and Labh Choghadiya slots are considered most auspicious for new ventures, puja, and commerce, while Char is favorable for travel.']
                ]
            ];
        }

        // Full Year Calendar: /hindu-calendar-2027
        if ($cleanPath === '/hindu-calendar-2027' || $cleanPath === '/hindu-calendar') {
            return [
                'title' => 'Hindu Calendar 2027 – 12 Months Schedule & Panchang',
                'description' => 'Complete 12-month Hindu Calendar 2027 with Vikram Samvat 2083-2084, daily tithis, Ekadashi, Purnima, Amavasya, and major festival dates.',
                'h1' => 'Hindu Calendar 2027 (१२ महीने पंचांग २०२७)',
                'canonicalUrl' => self::SITE_URL . '/hindu-calendar-2027',
                'robots' => 'index, follow',
                'breadcrumbs' => [
                    ['name' => 'Home', 'url' => '/'],
                    ['name' => 'Hindu Calendar 2027', 'url' => '/hindu-calendar-2027']
                ],
                'schemaType' => 'CollectionPage',
                'faq' => [
                    ['question' => 'What are the main festivals in Hindu Calendar 2027?', 'answer' => 'Major 2027 festivals include Makar Sankranti (Jan 14), Maha Shivratri (Feb 25), Holi (Mar 22), Gudi Padwa (Apr 7), Ram Navami (Apr 16), Raksha Bandhan (Aug 17), Janmashtami (Aug 25), Ganesh Chaturthi (Sep 4), Navratri (Oct 1-9), Dussehra (Oct 10), and Diwali (Nov 8).']
                ]
            ];
        }

        // Regional Monthly Calendar: /:region-calendar-2027/:month OR /regional/:region/:month
        if (preg_match('#^/([a-z]+)-calendar-(\d{4})/([a-z]+)$#i', $cleanPath, $m) || preg_match('#^/regional/([a-z]+)/([a-z]+)$#i', $cleanPath, $m2)) {
            $regKey = isset($m[1]) ? strtolower($m[1]) : strtolower($m2[1]);
            $year = isset($m[2]) ? (int)$m[2] : 2027;
            $monthSlug = isset($m[3]) ? strtolower($m[3]) : strtolower($m2[2]);

            if (isset(self::$REGIONAL_INFO[$regKey]) && isset(self::$MONTHS[$monthSlug])) {
                $info = self::$REGIONAL_INFO[$regKey];
                $monthDisplay = self::$MONTHS[$monthSlug];
                $mNum = self::$MONTH_NUMBERS[$monthSlug] ?? 1;
                $regMonthName = $info['months'][$mNum - 1] ?? $monthDisplay;
                $shortReg = ucfirst($regKey);

                return [
                    'title' => "{$shortReg} Calendar {$monthDisplay} {$year} – Tithi & Festivals",
                    'description' => "Complete {$info['name']} for {$monthDisplay} {$year} ({$regMonthName}). Daily calendar grid, Tithi, Nakshatra, Ekadashi, fasts, and regional festival dates.",
                    'h1' => "{$info['name']} – {$monthDisplay} {$year} ({$regMonthName})",
                    'canonicalUrl' => self::SITE_URL . "/{$regKey}-calendar-{$year}/{$monthSlug}",
                    'robots' => 'index, follow',
                    'breadcrumbs' => [
                        ['name' => 'Home', 'url' => '/'],
                        ['name' => $info['name'], 'url' => "/{$regKey}-calendar-{$year}"],
                        ['name' => "{$monthDisplay} {$year}", 'url' => "/{$regKey}-calendar-{$year}/{$monthSlug}"]
                    ],
                    'schemaType' => 'ItemPage',
                    'faq' => [
                        ['question' => "What is the regional month for {$monthDisplay} in {$info['name']}?", 'answer' => "In {$info['name']}, {$monthDisplay} corresponds to the lunar/solar month of {$regMonthName}."],
                        ['question' => "Which major festivals fall in {$monthDisplay} {$year}?", 'answer' => "Check the complete festivals and daily panchang table on this page for exact {$monthDisplay} {$year} dates and timings."]
                    ]
                ];
            }
        }

        // Standard Hindu Monthly Calendar: /hindu-calendar-2027/:month
        if (preg_match('#^/hindu-calendar-(\d{4})/([a-z]+)$#i', $cleanPath, $m)) {
            $year = $m[1];
            $monthSlug = strtolower($m[2]);
            if (isset(self::$MONTHS[$monthSlug])) {
                $monthDisplay = self::$MONTHS[$monthSlug];
                return [
                    'title' => "Hindu Calendar {$monthDisplay} {$year} – Tithi & Festivals",
                    'description' => "Complete Hindu Calendar for {$monthDisplay} {$year}. Daily Panchang table with Tithi, Nakshatra, Ekadashi, Purnima, Amavasya, fasts, and major festivals.",
                    'h1' => "{$monthDisplay} {$year} Hindu Calendar & Panchang",
                    'canonicalUrl' => self::SITE_URL . "/hindu-calendar-{$year}/{$monthSlug}",
                    'robots' => 'index, follow',
                    'breadcrumbs' => [
                        ['name' => 'Home', 'url' => '/'],
                        ['name' => "Hindu Calendar {$year}", 'url' => "/hindu-calendar-{$year}"],
                        ['name' => $monthDisplay, 'url' => "/hindu-calendar-{$year}/{$monthSlug}"]
                    ],
                    'schemaType' => 'ItemPage',
                    'faq' => [
                        ['question' => "What are the major fasts and festivals in {$monthDisplay} {$year}?", 'answer' => "Key observances in {$monthDisplay} {$year} are calculated based on astronomical solar-lunar positions aligned with local sunrise."]
                    ]
                ];
            }
        }

        // Regional Calendar Hub: /:region-calendar-2027 or /regional/:region
        if (preg_match('#^/(?:regional/)?([a-z]+)-calendar-(\d{4})$#i', $cleanPath, $m) || preg_match('#^/regional/([a-z]+)$#i', $cleanPath, $m)) {
            $regKey = strtolower($m[1]);
            $year = $m[2] ?? 2027;
            if (isset(self::$REGIONAL_INFO[$regKey])) {
                $info = self::$REGIONAL_INFO[$regKey];
                return [
                    'title' => "{$info['name']} – Festivals, Tithi & Panchang",
                    'description' => "Official {$info['name']} with 12-month calendar table, {$info['monthType']} reckoning, {$info['era']}, regional festivals list, and shubh muhurats.",
                    'h1' => "{$info['name']} ({$info['nameHi']})",
                    'canonicalUrl' => self::SITE_URL . "/{$regKey}-calendar-{$year}",
                    'robots' => 'index, follow',
                    'breadcrumbs' => [
                        ['name' => 'Home', 'url' => '/'],
                        ['name' => $info['name'], 'url' => "/{$regKey}-calendar-{$year}"]
                    ],
                    'schemaType' => 'CollectionPage',
                    'faq' => [
                        ['question' => "Which era and reckoning system does {$info['name']} follow?", 'answer' => "It follows {$info['era']} using the {$info['monthType']} astronomical system. Main New Year celebration is {$info['newYearFestival']}."]
                    ]
                ];
            }
        }

        // Ekadashi 2027 Hub
        if ($cleanPath === '/ekadashi' || $cleanPath === '/ekadashi/2027') {
            return [
                'title' => 'Ekadashi 2027 Dates – All 24 Vrats & Parana Timings',
                'description' => 'Complete schedule of all 24 Ekadashi fasts in 2027 with Shukla and Krishna paksha dates, fasting rules, presiding deity, and exact Parana timings.',
                'h1' => 'Ekadashi 2027 Dates & Parana Timings (एकादशी व्रत सूची २०२७)',
                'canonicalUrl' => self::SITE_URL . '/ekadashi/2027',
                'robots' => 'index, follow',
                'breadcrumbs' => [
                    ['name' => 'Home', 'url' => '/'],
                    ['name' => 'Ekadashi 2027', 'url' => '/ekadashi/2027']
                ],
                'schemaType' => 'CollectionPage',
                'faq' => [
                    ['question' => 'How many Ekadashis are there in 2027?', 'answer' => 'There are 24 standard Ekadashis occurring across 12 lunar months in 2027, two in each month (Shukla and Krishna Paksha).'],
                    ['question' => 'Why is Ekadashi Parana timing important?', 'answer' => 'Ekadashi fast must be broken after sunrise on Dwadashi tithi during the prescribed Parana muhurat to complete the observance properly.']
                ]
            ];
        }

        // Purnima 2027 Hub
        if ($cleanPath === '/purnima' || $cleanPath === '/purnima/2027') {
            return [
                'title' => 'Purnima 2027 Dates – Full Moon & Satyanarayan Puja',
                'description' => 'Complete list of all 12 Purnima dates in 2027 with Moonrise timings, Satyanarayan Puja shubh muhurats, holy river snan dates, and tithi windows.',
                'h1' => 'Purnima 2027 Dates (पूर्णिमा व्रत एवं सत्यनारायण पूजा २०२७)',
                'canonicalUrl' => self::SITE_URL . '/purnima/2027',
                'robots' => 'index, follow',
                'breadcrumbs' => [
                    ['name' => 'Home', 'url' => '/'],
                    ['name' => 'Purnima 2027', 'url' => '/purnima/2027']
                ],
                'schemaType' => 'CollectionPage',
                'faq' => [
                    ['question' => 'What are the most auspicious Purnimas in 2027?', 'answer' => 'Key Purnimas include Guru Purnima (Ashadha Purnima), Sharad Purnima (Ashwin Purnima), Kartik Purnima (Dev Diwali), and Buddha Purnima (Vaishakh Purnima).']
                ]
            ];
        }

        // Amavasya 2027 Hub
        if ($cleanPath === '/amavasya' || $cleanPath === '/amavasya/2027') {
            return [
                'title' => 'Amavasya 2027 Dates – New Moon & Pitru Tarpan',
                'description' => 'Complete table of all 12 Amavasya dates in 2027 with Kutup muhurat for Pitru Tarpan, Shradh, Somvati Amavasya dates, and Snan-Daan rituals.',
                'h1' => 'Amavasya 2027 Dates (अमावस्या एवं पितृ तर्पण २०२७)',
                'canonicalUrl' => self::SITE_URL . '/amavasya/2027',
                'robots' => 'index, follow',
                'breadcrumbs' => [
                    ['name' => 'Home', 'url' => '/'],
                    ['name' => 'Amavasya 2027', 'url' => '/amavasya/2027']
                ],
                'schemaType' => 'CollectionPage',
                'faq' => [
                    ['question' => 'Why is Amavasya dedicated to Pitru Tarpan?', 'answer' => 'Amavasya is governed by Aryama (the lord of ancestors). Performing Pitru Tarpan during Kutup Muhurat honors ancestors according to Vedic tradition.']
                ]
            ];
        }

        // Vrat Hub & Individual Vrats / Ekadashi Slugs
        if ($cleanPath === '/vrat' || preg_match('#^/vrat/([a-z0-9-]+)$#i', $cleanPath, $vm)) {
            $vSlug = isset($vm[1]) ? strtolower($vm[1]) : '';
            if ($vSlug) {
                $ek = CalendarData::getEkadashiBySlug($vSlug);
                if ($ek) {
                    return [
                        'title' => "{$ek['name']} 2027 – Date, Parana Time & Rules",
                        'description' => "{$ek['name']} 2027 falls on {$ek['date2027']} ({$ek['dayOfWeek2027']}). Check exact Parana break-fast timing ({$ek['paranaTime']}), puja vidhi, and significance.",
                        'h1' => "{$ek['name']} 2027 – Date, Parana Time & Puja Vidhi",
                        'canonicalUrl' => self::SITE_URL . "/vrat/{$vSlug}",
                        'robots' => 'index, follow',
                        'breadcrumbs' => [
                            ['name' => 'Home', 'url' => '/'],
                            ['name' => 'Vrat Calendar', 'url' => '/vrat'],
                            ['name' => $ek['name'], 'url' => "/vrat/{$vSlug}"]
                        ],
                        'schemaType' => 'Event',
                        'eventDate' => $ek['date2027'],
                        'faq' => [
                            ['question' => "When is {$ek['name']} in 2027?", 'answer' => "{$ek['name']} will be observed on {$ek['date2027']} ({$ek['dayOfWeek2027']}) during {$ek['hinduMonth']} {$ek['paksha']} Paksha."],
                            ['question' => "What is the Parana time for {$ek['name']} 2027?", 'answer' => "The recommended Parana window to break the fast is {$ek['paranaTime']}."]
                        ]
                    ];
                }
                $deitySeoMap = [
                    'pradosh-vrat' => ['title' => 'Pradosh Vrat 2027 – Trayodashi Dates & Shiva Puja', 'h1' => 'Pradosh Vrat 2027 – Monthly Dates & Evening Puja Muhurat', 'desc' => 'Complete 2027 schedule of all 24 Pradosh Vrat (Trayodashi) fasts dedicated to Lord Shiva with Som Pradosh, Bhauma Pradosh, and Shani Pradosh timings.', 'canon' => 'pradosham-dates'],
                    'pradosham-dates' => ['title' => 'Pradosh Vrat 2027 – Trayodashi Dates & Shiva Puja', 'h1' => 'Pradosh Vrat 2027 – Monthly Dates & Evening Puja Muhurat', 'desc' => 'Complete 2027 schedule of all 24 Pradosh Vrat (Trayodashi) fasts dedicated to Lord Shiva with Som Pradosh, Bhauma Pradosh, and Shani Pradosh timings.', 'canon' => 'pradosham-dates'],
                    'sankashti-chaturthi' => ['title' => 'Sankashti Chaturthi 2027 – Dates & Moonrise Time', 'h1' => 'Sankashti Chaturthi 2027 – Dates & Chandrodaya Timings', 'desc' => 'All 12 Sankashti Chaturthi dates in 2027 with Angarki Sankashti Chaturthi, Chandrodaya (Moonrise) timings, and Lord Ganesha puja vidhi.', 'canon' => 'sankashti-chaturthi'],
                    'vinayaka-chaturthi' => ['title' => 'Vinayaka Chaturthi 2027 – Monthly Ganesha Vrat', 'h1' => 'Vinayaka Chaturthi 2027 – Shukla Chaturthi Dates & Muhurat', 'desc' => 'Monthly Vinayaka Chaturthi 2027 dates occurring on Shukla Paksha Chaturthi with Madhyahna Ganesha Puja muhurat and fasting rules.', 'canon' => 'vinayaka-chaturthi'],
                    'dwadashi-mahadwadashi' => ['title' => 'Dwadashi & Mahadwadashi 2027 – Vishnu Vrat Dates', 'h1' => 'Dwadashi & Mahadwadashi 2027 – Dates & Parana Rules', 'desc' => 'Complete 2027 schedule of Dwadashi and rare Mahadwadashi observances dedicated to Lord Vishnu with Ekadashi Parana and Tulsi puja timings.', 'canon' => 'dwadashi-mahadwadashi'],
                    'masik-shivaratri' => ['title' => 'Masik Shivaratri 2027 – Monthly Shiva Vrat Dates', 'h1' => 'Masik Shivaratri 2027 – Dates & Nishita Kaal Puja Time', 'desc' => 'Complete 12-month Masik Shivaratri 2027 calendar on Krishna Paksha Chaturdashi with Nishita Kaal midnight Shiva Lingam abhishekam timings.', 'canon' => 'masik-shivaratri-sawan-somwar'],
                    'masik-shivaratri-sawan-somwar' => ['title' => 'Masik Shivaratri & Sawan Somwar 2027 – Shiva Vrat', 'h1' => 'Masik Shivaratri & Sawan Somwar 2027 – Dates & Puja Time', 'desc' => 'Complete 2027 Masik Shivaratri and Sawan Somwar Vrat calendar with Krishna Chaturdashi Nishita Kaal timings and Shiva Abhishekam vidhi.', 'canon' => 'masik-shivaratri-sawan-somwar'],
                    'satyanarayan-dvatrinshi-purnima' => ['title' => 'Satyanarayan Puja 2027 – Purnima Vrat Dates & Vidhi', 'h1' => 'Satyanarayan Puja & Purnima Vrat 2027 – Dates & Muhurat', 'desc' => 'All 12 Satyanarayan Puja and Purnima Vrat dates in 2027 with auspicious evening katha muhurat, puja samagri list, and fasting guidelines.', 'canon' => 'satyanarayan-dvatrinshi-purnima'],
                    'skanda-shashthi' => ['title' => 'Skanda Sashti 2027 – Monthly Murugan Vrat Dates', 'h1' => 'Skanda Sashti 2027 – Monthly Dates & Subramanya Puja', 'desc' => 'Complete 2027 Skanda Sashti (Kanda Sashti) fasting calendar dedicated to Lord Murugan (Kartikeya) on Shukla Paksha Shashthi.', 'canon' => 'skanda-sashti-karthigai'],
                    'skanda-sashti-karthigai' => ['title' => 'Skanda Sashti & Karthigai 2027 – Murugan Vrat', 'h1' => 'Skanda Sashti & Krittika Vrat 2027 – Dates & Murugan Puja', 'desc' => 'Complete 2027 Skanda Sashti and monthly Karthigai (Krittika Nakshatra) fasting calendar dedicated to Lord Subramanya (Murugan).', 'canon' => 'skanda-sashti-karthigai'],
                    'kalashtami' => ['title' => 'Kalashtami 2027 – Monthly Kaal Bhairav Jayanti', 'h1' => 'Kalashtami 2027 – Monthly Dates & Kaal Bhairav Puja', 'desc' => 'All 12 Masik Kalashtami dates in 2027 observed on Krishna Paksha Ashtami for Lord Kaal Bhairav worship and protection.', 'canon' => 'kalashtami-days'],
                    'kalashtami-days' => ['title' => 'Kalashtami 2027 – Monthly Kaal Bhairav Vrat Dates', 'h1' => 'Kalashtami 2027 – Monthly Dates & Kaal Bhairav Puja', 'desc' => 'All 12 Masik Kalashtami dates in 2027 observed on Krishna Paksha Ashtami for Lord Kaal Bhairav worship and protection.', 'canon' => 'kalashtami-days'],
                    'masik-durgashtami' => ['title' => 'Masik Durgashtami 2027 – Monthly Durga Ashtami', 'h1' => 'Masik Durgashtami 2027 – Shukla Ashtami Dates & Puja', 'desc' => 'Complete 2027 Masik Durgashtami schedule occurring every month on Shukla Paksha Ashtami dedicated to Goddess Durga.', 'canon' => 'durgashtami-days'],
                    'durgashtami-days' => ['title' => 'Masik Durgashtami 2027 – Monthly Durga Ashtami', 'h1' => 'Masik Durgashtami 2027 – Shukla Ashtami Dates & Puja', 'desc' => 'Complete 2027 Masik Durgashtami schedule occurring every month on Shukla Paksha Ashtami dedicated to Goddess Durga.', 'canon' => 'durgashtami-days'],
                ];
                if (isset($deitySeoMap[$vSlug])) {
                    $ds = $deitySeoMap[$vSlug];
                    return [
                        'title' => $ds['title'],
                        'description' => $ds['desc'],
                        'h1' => $ds['h1'],
                        'canonicalUrl' => self::SITE_URL . '/vrat/' . $ds['canon'],
                        'robots' => 'index, follow',
                        'breadcrumbs' => [
                            ['name' => 'Home', 'url' => '/'],
                            ['name' => 'Vrat Calendar', 'url' => '/vrat'],
                            ['name' => explode(' – ', $ds['h1'])[0], 'url' => '/vrat/' . $ds['canon']]
                        ],
                        'schemaType' => 'CollectionPage',
                        'faq' => []
                    ];
                }
            } else {
                return [
                    'title' => 'Hindu Vrat & Fasting Calendar 2027 – Ekadashi & Pradosh',
                    'description' => 'Complete Hindu Vrat and Fasting Calendar 2027 covering Ekadashi, Pradosh Vrat, Sankashti Chaturthi, Purnima, Amavasya, and weekly deity fasts.',
                    'h1' => 'Hindu Vrat & Fasting Calendar 2027 (व्रत एवं उपवास सूची)',
                    'canonicalUrl' => self::SITE_URL . '/vrat',
                    'robots' => 'index, follow',
                    'breadcrumbs' => [
                        ['name' => 'Home', 'url' => '/'],
                        ['name' => 'Vrat Calendar 2027', 'url' => '/vrat']
                    ],
                    'schemaType' => 'CollectionPage',
                    'faq' => []
                ];
            }
        }

        // Festivals Hub & Individual Festival Pages
        if ($cleanPath === '/festivals' || $cleanPath === '/festivals/2027') {
            return [
                'title' => 'Hindu Festivals 2027 – Dates & Puja Muhurat',
                'description' => 'Complete calendar of major Hindu festivals in 2027 including Diwali, Holi, Navratri, Maha Shivratri, Raksha Bandhan, and Janmashtami with puja timings.',
                'h1' => 'Hindu Festivals 2027 Calendar (त्यौहार एवं व्रत सूची २०२७)',
                'canonicalUrl' => self::SITE_URL . '/festivals/2027',
                'robots' => 'index, follow',
                'breadcrumbs' => [
                    ['name' => 'Home', 'url' => '/'],
                    ['name' => 'Hindu Festivals 2027', 'url' => '/festivals/2027']
                ],
                'schemaType' => 'CollectionPage',
                'faq' => [
                    ['question' => 'When is Diwali in 2027?', 'answer' => 'Diwali (Lakshmi Puja) in 2027 will be celebrated on Monday, November 8, 2027.'],
                    ['question' => 'When is Holi in 2027?', 'answer' => 'Holi (Dhulandi) in 2027 falls on Monday, March 22, 2027, following Holika Dahan on March 21.']
                ]
            ];
        }

        if (preg_match('#^/festivals/([a-z0-9-]+)$#i', $cleanPath, $fm)) {
            $fSlug = strtolower($fm[1]);
            $fest = CalendarData::getFestivalBySlug($fSlug);
            if ($fest) {
                $fName = $fest['name'];
                return [
                    'title' => "{$fName} 2027 – Date, Puja Muhurat & Vidhi",
                    'description' => "{$fName} 2027 falls on {$fest['date2027']} ({$fest['dayOfWeek2027']}). Check exact tithi ({$fest['tithiText']}), shubh puja muhurat, rituals, and significance.",
                    'h1' => "{$fName} 2027 – Date, Shubh Muhurat & Puja Vidhi",
                    'canonicalUrl' => self::SITE_URL . "/festivals/{$fest['slug']}",
                    'robots' => 'index, follow',
                    'breadcrumbs' => [
                        ['name' => 'Home', 'url' => '/'],
                        ['name' => 'Festivals 2027', 'url' => '/festivals/2027'],
                        ['name' => $fName, 'url' => "/festivals/{$fest['slug']}"]
                    ],
                    'schemaType' => 'Event',
                    'eventDate' => $fest['date2027'],
                    'faq' => [
                        ['question' => "When is {$fName} celebrated in 2027?", 'answer' => "{$fName} in 2027 falls on {$fest['date2027']} ({$fest['dayOfWeek2027']}) on {$fest['tithiText']}."],
                        ['question' => "What is the Shubh Puja Muhurat for {$fName} 2027?", 'answer' => "The recommended puja timing is {$fest['shubhMuhurat']}."]
                    ]
                ];
            }
        }

        // Muhurat Hub & Individual Muhurat Pages
        if ($cleanPath === '/muhurat') {
            return [
                'title' => 'Shubh Muhurat 2027 – Vivah, Griha Pravesh & Dates',
                'description' => 'Complete Shubh Muhurat 2027 calendar for Marriage (Vivah), Griha Pravesh, Namkaran, Vehicle Purchase, Property Buying, and Business Opening.',
                'h1' => 'Shubh Muhurat 2027 – Auspicious Dates & Timings',
                'canonicalUrl' => self::SITE_URL . '/muhurat',
                'robots' => 'index, follow',
                'breadcrumbs' => [
                    ['name' => 'Home', 'url' => '/'],
                    ['name' => 'Shubh Muhurat 2027', 'url' => '/muhurat']
                ],
                'schemaType' => 'CollectionPage',
                'faq' => []
            ];
        }

        if (preg_match('#^/([a-z0-9-]+-muhurat-2027)$#i', $cleanPath, $mm)) {
            $mSlug = strtolower($mm[1]);
            $muh = CalendarData::getMuhuratBySlug($mSlug);
            if ($muh) {
                return [
                    'title' => "{$muh['title']} – Auspicious Dates & Timings",
                    'description' => "Check auspicious {$muh['title']} dates with verified Nakshatra, Tithi, Lagna windows, and Shastric guidelines for 2027 on NewsDarshan.",
                    'h1' => "{$muh['title']} – Complete Auspicious Schedule",
                    'canonicalUrl' => self::SITE_URL . "/{$muh['slug']}",
                    'robots' => 'index, follow',
                    'breadcrumbs' => [
                        ['name' => 'Home', 'url' => '/'],
                        ['name' => 'Shubh Muhurat 2027', 'url' => '/muhurat'],
                        ['name' => $muh['title'], 'url' => "/{$muh['slug']}"]
                    ],
                    'schemaType' => 'ItemPage',
                    'faq' => []
                ];
            }
        }

        // Holidays, Bank Holidays, Baby Names, Cities Directory
        if ($cleanPath === '/holidays/2027' || str_starts_with($cleanPath, '/holidays/2027/')) {
            return [
                'title' => 'Indian Public Holidays 2027 – Gazette & Festival List',
                'description' => 'Complete list of Indian Public, Gazetted, and Restricted Holidays in 2027 with dates, days of the week, and festival details.',
                'h1' => 'Indian Public Holidays 2027 – Complete Holiday Calendar',
                'canonicalUrl' => self::SITE_URL . '/holidays/2027',
                'robots' => 'index, follow',
                'breadcrumbs' => [
                    ['name' => 'Home', 'url' => '/'],
                    ['name' => 'Holidays 2027', 'url' => '/holidays/2027']
                ],
                'schemaType' => 'CollectionPage',
                'faq' => [
                    ['question' => 'Which central gazetted public holidays are observed across India in 2027?', 'answer' => 'National and central gazetted public holidays in 2027 include Republic Day (Jan 26), Independence Day (Aug 15), Mahatma Gandhi Jayanti (Oct 2), Maha Shivratri, Holi, Ram Navami, Buddha Purnima, Janmashtami, Dussehra, Diwali, Guru Nanak Jayanti, and Christmas.']
                ]
            ];
        }

        if ($cleanPath === '/bank-holidays/2027' || str_starts_with($cleanPath, '/bank-holidays/2027/')) {
            return [
                'title' => 'Bank Holidays 2027 India – RBI & State-Wise Schedule',
                'description' => 'Complete RBI Bank Holidays 2027 calendar for India including national holidays, state-wise regional closures, and 2nd/4th Saturday schedules.',
                'h1' => 'Bank Holidays 2027 India – State-Wise RBI Schedule',
                'canonicalUrl' => self::SITE_URL . '/bank-holidays/2027',
                'robots' => 'index, follow',
                'breadcrumbs' => [
                    ['name' => 'Home', 'url' => '/'],
                    ['name' => 'Bank Holidays 2027', 'url' => '/bank-holidays/2027']
                ],
                'schemaType' => 'CollectionPage',
                'faq' => [
                    ['question' => 'How are Bank Holidays 2027 in India classified by the RBI?', 'answer' => 'The Reserve Bank of India (RBI) classifies bank holidays under three categories: Holidays under the Negotiable Instruments Act, Holidays under the Negotiable Instruments Act and Real-Time Gross Settlement (RTGS), and Banks Closing of Accounts (April 1, 2027).'],
                    ['question' => 'Are Indian banks closed on Saturdays in 2027?', 'answer' => 'All scheduled commercial, public, private, and cooperative banks across India remain closed on the 2nd and 4th Saturdays of every month in 2027, as well as all Sundays.']
                ]
            ];
        }

        if ($cleanPath === '/baby-names') {
            return [
                'title' => 'Hindu Baby Names by Nakshatra & Rashi – Vedic Guide',
                'description' => 'Explore authentic Sanskrit and Hindu baby names for boys and girls organized by Janma Nakshatra, Pada syllables, Rashi, and spiritual meanings.',
                'h1' => 'Hindu Baby Names by Nakshatra & Rashi (वैदिक नामकरण)',
                'canonicalUrl' => self::SITE_URL . '/baby-names',
                'robots' => 'index, follow',
                'breadcrumbs' => [
                    ['name' => 'Home', 'url' => '/'],
                    ['name' => 'Baby Names', 'url' => '/baby-names']
                ],
                'schemaType' => 'CollectionPage',
                'faq' => []
            ];
        }

        if ($cleanPath === '/cities' || $cleanPath === '/city-directory') {
            return [
                'title' => 'City Panchang Directory – 100+ India & Global Cities',
                'description' => 'Browse local sunrise, sunset, Panchang, and Choghadiya timings for 100+ cities across India, USA, UK, Canada, UAE, Australia, and Europe.',
                'h1' => 'City Panchang & Global Hindu Diaspora Directory',
                'canonicalUrl' => self::SITE_URL . '/cities',
                'robots' => 'index, follow',
                'breadcrumbs' => [
                    ['name' => 'Home', 'url' => '/'],
                    ['name' => 'Cities Directory', 'url' => '/cities']
                ],
                'schemaType' => 'CollectionPage',
                'faq' => []
            ];
        }

        // Temples Directory: /temples
        if ($cleanPath === '/temples') {
            return [
                'title' => 'Famous Hindu Temples – Darshan & Aarti Timings',
                'description' => 'Directory of 50+ famous Hindu pilgrimage temples including 12 Jyotirlingas, Shaktipeeths, Char Dham, and Tirupati with daily darshan and aarti hours.',
                'h1' => 'Famous Hindu Temples & Pilgrimages (प्रसिद्ध मंदिर एवं दर्शन समय)',
                'canonicalUrl' => self::SITE_URL . '/temples',
                'robots' => 'index, follow',
                'breadcrumbs' => [
                    ['name' => 'Home', 'url' => '/'],
                    ['name' => 'Temples', 'url' => '/temples']
                ],
                'schemaType' => 'CollectionPage',
                'faq' => [
                    ['question' => 'Which temples are covered in NewsDarshan directory?', 'answer' => 'We cover all 12 Jyotirlingas (Kashi Vishwanath, Somnath, Mahakaleshwar, Kedarnath), Char Dham, Vaishno Devi, Tirupati Balaji, Jagannath Puri, and major regional pilgrimage centers.']
                ]
            ];
        }

        // Single Temple Guide: /temples/:id
        if (preg_match('#^/temples/([a-z0-9-]+)$#i', $cleanPath, $m)) {
            $tId = strtolower($m[1]);
            $temple = CalendarData::getTempleById($tId);
            if ($temple) {
                $tName = $temple['name'];
                $city = $temple['city'] ?? 'India';
                return [
                    'title' => "{$tName} – Darshan Timings & Aarti Schedule",
                    'description' => "Complete pilgrim guide for {$tName} in {$city}. Check morning and evening darshan timings, daily aartis, dress code, prasadam, and rituals.",
                    'h1' => "{$tName} Darshan Timings & Aarti Schedule",
                    'canonicalUrl' => self::SITE_URL . '/temples/' . $tId,
                    'robots' => 'index, follow',
                    'breadcrumbs' => [
                        ['name' => 'Home', 'url' => '/'],
                        ['name' => 'Temples', 'url' => '/temples'],
                        ['name' => $tName, 'url' => '/temples/' . $tId]
                    ],
                    'schemaType' => 'Place',
                    'temple' => $temple,
                    'faq' => [
                        ['question' => "What are the daily Darshan timings for {$tName}?", 'answer' => "Morning darshan: {$temple['morningOpen']} to {$temple['morningClose']}. Evening darshan: {$temple['eveningOpen']} to {$temple['eveningClose']}."],
                        ['question' => "What is the dress code for visiting {$tName}?", 'answer' => $temple['dressCode'] ?? 'Modest traditional attire is recommended.']
                    ]
                ];
            }
        }

        // Daily Rashifal Hub & Individual Rashi: /rashifal & /rashifal/:sign
        if ($cleanPath === '/rashifal') {
            return [
                'title' => "Today's Rashifal – All 12 Signs Daily Horoscope",
                'description' => 'Read daily Vedic horoscope predictions for all 12 zodiac signs from Mesh (Aries) to Meen (Pisces) with career, love, health, and lucky colors.',
                'h1' => "Today's Rashifal – All 12 Zodiac Signs Daily Horoscope",
                'canonicalUrl' => self::SITE_URL . '/rashifal',
                'robots' => 'index, follow',
                'breadcrumbs' => [
                    ['name' => 'Home', 'url' => '/'],
                    ['name' => 'Rashifal', 'url' => '/rashifal']
                ],
                'schemaType' => 'CollectionPage',
                'faq' => []
            ];
        }

        if (preg_match('#^/rashifal/([a-z0-9-]+)$#i', $cleanPath, $m)) {
            $rId = strtolower($m[1]);
            $rashi = CalendarData::getRashiById($rId);
            if ($rashi) {
                $rName = $rashi['name'];
                $wSign = $rashi['westernSign'] ?? '';
                $canonSlug = $rashi['rashiId'] . '-rashi';
                return [
                    'title' => "{$rName} ({$wSign}) Rashifal Today – Horoscope",
                    'description' => "Daily Vedic horoscope predictions for {$rName} ({$wSign}). Check career, health, love, lucky color, lucky number, and 2027 transit guidance.",
                    'h1' => "{$rName} Rashifal Today – Daily Vedic Horoscope",
                    'canonicalUrl' => self::SITE_URL . '/rashifal/' . $canonSlug,
                    'robots' => 'index, follow',
                    'breadcrumbs' => [
                        ['name' => 'Home', 'url' => '/'],
                        ['name' => 'Rashifal', 'url' => '/rashifal'],
                        ['name' => $rName, 'url' => '/rashifal/' . $canonSlug]
                    ],
                    'schemaType' => 'WebPage',
                    'faq' => [
                        ['question' => "What is the lucky color and number for {$rName} today?", 'answer' => 'Lucky color: ' . ($rashi['dailyPrediction']['luckyColor'] ?? 'Gold') . '. Lucky number: ' . ($rashi['dailyPrediction']['luckyNumber'] ?? '9') . '.'],
                        ['question' => "What is the ruling planet for {$rName}?", 'answer' => 'The ruling celestial energy for ' . $rName . ' is ' . ($rashi['ruler'] ?? 'Surya') . '.']
                    ]
                ];
            }
        }

        // Articles Hub: /articles
        if ($cleanPath === '/articles') {
            return [
                'title' => 'Vedic Astronomy & Panchang Articles | NewsDarshan',
                'description' => 'Read research-backed editorial guides on Vedic Panchang, Surya Siddhanta, Ekadashi fasting science, regional calendars, and Hindu festival traditions.',
                'h1' => 'Vedic Astronomy, Panchang & Dharma Articles',
                'canonicalUrl' => self::SITE_URL . '/articles',
                'robots' => 'index, follow',
                'breadcrumbs' => [
                    ['name' => 'Home', 'url' => '/'],
                    ['name' => 'Articles', 'url' => '/articles']
                ],
                'schemaType' => 'CollectionPage',
                'faq' => []
            ];
        }

        // Articles Detail: /articles/:slug (ONLY genuine editorial articles get Article schema)
        if (preg_match('#^/articles/([a-z0-9-]+)$#i', $cleanPath, $m)) {
            $slug = strtolower($m[1]);
            $art = CalendarData::getArticleBySlug($slug);
            if ($art) {
                return [
                    'title' => $art['title'] . ' | NewsDarshan',
                    'description' => $art['excerpt'] ?? ($art['content'][0] ?? 'Vedic astronomy and Hindu calendar editorial guide on NewsDarshan.'),
                    'h1' => $art['title'],
                    'canonicalUrl' => self::SITE_URL . '/articles/' . $slug,
                    'ogType' => 'article',
                    'robots' => 'index, follow',
                    'breadcrumbs' => [
                        ['name' => 'Home', 'url' => '/'],
                        ['name' => 'Articles', 'url' => '/articles'],
                        ['name' => $art['title'], 'url' => '/articles/' . $slug]
                    ],
                    'schemaType' => 'Article',
                    'article' => $art,
                    'faq' => $art['faq'] ?? []
                ];
            }
        }

        // EEAT & Legal Pages
        $eeatPages = [
            '/about' => ['About NewsDarshan – Vedic Panchang & Calendar', 'Learn about NewsDarshan, our astronomical Drigganita Panchang computation standards, editorial team, and mission to preserve Hindu calendar accuracy.', 'About NewsDarshan', 'AboutPage'],
            '/editorial-policy' => ['Editorial Policy & Verification | NewsDarshan', 'Read NewsDarshan editorial standards, Shastric verification workflow, and astronomical accuracy commitments for Hindu calendars and festival guides.', 'Editorial Policy & Verification Standards', 'WebPage'],
            '/panchang-methodology' => ['Panchang Calculation Methodology | NewsDarshan', 'Technical explanation of Surya Siddhanta and Drigganita astronomical formulas used by NewsDarshan to compute Tithi, Nakshatra, sunrise, and muhurats.', 'Vedic Panchang Calculation Methodology', 'WebPage'],
            '/contact' => ['Contact NewsDarshan – Editorial & Support Desk', 'Contact the NewsDarshan editorial desk for Panchang corrections, regional calendar feedback, temple timing updates, and technical support.', 'Contact NewsDarshan', 'ContactPage'],
            '/privacy-policy' => ['Privacy Policy | NewsDarshan', 'Read the NewsDarshan privacy policy explaining how we handle browser preferences, city selections, analytics, and user privacy.', 'Privacy Policy', 'WebPage'],
            '/terms' => ['Terms of Use | NewsDarshan', 'Review the terms of use governing access to NewsDarshan Hindu Calendar 2027, Panchang calculations, and astrology tools.', 'Terms of Use', 'WebPage'],
            '/disclaimer' => ['Astrological & Panchang Disclaimer | NewsDarshan', 'Important disclaimer regarding Vedic astrology calculators, daily Rashifal, and regional Panchang calculation variations on NewsDarshan.', 'Disclaimer', 'WebPage'],
        ];
        if (isset($eeatPages[$cleanPath])) {
            [$t, $d, $h1, $sType] = $eeatPages[$cleanPath];
            return [
                'title' => $t,
                'description' => $d,
                'h1' => $h1,
                'canonicalUrl' => self::SITE_URL . $cleanPath,
                'robots' => 'index, follow',
                'breadcrumbs' => [
                    ['name' => 'Home', 'url' => '/'],
                    ['name' => $h1, 'url' => $cleanPath]
                ],
                'schemaType' => $sType,
                'faq' => []
            ];
        }

        // HTML Sitemap: /sitemap
        if ($cleanPath === '/sitemap') {
            return [
                'title' => 'HTML Sitemap & Complete Page Index | NewsDarshan',
                'description' => 'Browse the complete NewsDarshan HTML sitemap covering all 12 monthly calendars, 11 regional traditions, 100+ cities, festivals, temples, and tools.',
                'h1' => 'NewsDarshan Complete HTML Sitemap',
                'canonicalUrl' => self::SITE_URL . '/sitemap',
                'robots' => 'index, follow',
                'breadcrumbs' => [
                    ['name' => 'Home', 'url' => '/'],
                    ['name' => 'Sitemap', 'url' => '/sitemap']
                ],
                'schemaType' => 'CollectionPage',
                'faq' => []
            ];
        }

        // Astrological Tools
        if (in_array($cleanPath, ['/kundli-milan', '/sade-sati', '/manglik-dosha', '/date-converter', '/vedic-age-calculator', '/sun-visualization', '/moon-phase', '/tools'])) {
            $toolTitles = [
                '/kundli-milan' => 'Kundli Milan – 36 Gunas Compatibility Calculator',
                '/sade-sati' => 'Shani Sade Sati & Dhaiya Calculator 2027',
                '/manglik-dosha' => 'Manglik Dosha Checker – Kuja Dosha Calculator',
                '/date-converter' => 'Hindu Date & Tithi Converter – Vedic Calendar',
                '/vedic-age-calculator' => 'Vedic Age Calculator – Solar & Lunar Years',
                '/sun-visualization' => 'Sun Solar Arc & Altitude Tracker (सूर्य चाप)',
                '/moon-phase' => 'Moon Phase & Chandra Tithi Today (चन्द्र दर्शन)',
                '/tools' => 'Vedic Astrology Calculators & Tools Directory'
            ];
            $toolDescs = [
                '/kundli-milan' => 'Calculate Ashtakoota 36 Gunas compatibility score for marriage between bride and groom based on Vedic Moon signs and Janma Nakshatras.',
                '/sade-sati' => 'Check Shani Sade Sati and Dhaiya phases for your Moon sign with Saturn transit dates, peak periods, and traditional Vedic remedies.',
                '/manglik-dosha' => 'Detect Kuja (Manglik) Dosha from Lagna, Moon, and Venus charts with classical cancellation exceptions and astrological guidelines.',
                '/date-converter' => 'Convert Gregorian dates to Hindu Panchang Tithi, Paksha, Vikram Samvat, Shaka Samvat, and regional lunar months instantly.',
                '/vedic-age-calculator' => 'Calculate your exact age according to Hindu solar Samvatsaras and lunar Tithis with Janma Nakshatra and Vedic birth details.',
                '/sun-visualization' => 'Real-time topocentric solar elevation, azimuth, solar noon, and golden hour astronomical visualizer for 100+ cities worldwide.',
                '/moon-phase' => 'Track current lunar illumination percentage, Chandra Tithi, Moonrise, Moonset, and upcoming Purnima and Amavasya dates.',
                '/tools' => 'Free Vedic astrology calculators: Kundli Milan, Shani Sade Sati, Manglik Dosha, Hindu Date Converter, and celestial trackers.'
            ];
            $tName = $toolTitles[$cleanPath] ?? 'Vedic Astrology Tool';
            $tDesc = $toolDescs[$cleanPath] ?? 'Explore Vedic astrology tools on NewsDarshan.';
            $crumbs = [['name' => 'Home', 'url' => '/'], ['name' => 'Tools', 'url' => '/tools']];
            if ($cleanPath !== '/tools') {
                $crumbs[] = ['name' => $tName, 'url' => $cleanPath];
            }
            return [
                'title' => $tName,
                'description' => $tDesc,
                'h1' => $tName,
                'canonicalUrl' => self::SITE_URL . $cleanPath,
                'robots' => 'index, follow',
                'breadcrumbs' => $crumbs,
                'schemaType' => $cleanPath === '/tools' ? 'CollectionPage' : 'WebApplication',
                'faq' => []
            ];
        }

        // Fallback default for unknown / unmatched routes -> HTTP 404 + noindex, nofollow
        $prettyName = ucwords(str_replace(['-', '/'], ' ', trim($cleanPath, '/')));
        return [
            'title' => 'Page Not Found – Hindu Calendar 2027 | NewsDarshan',
            'description' => 'The requested page could not be found. Explore Hindu Calendar 2027, daily Vedic Panchang, Tithi, and Shubh Muhurat on NewsDarshan.',
            'h1' => $prettyName ?: 'Page Not Found',
            'canonicalUrl' => self::SITE_URL . '/',
            'robots' => 'noindex, nofollow',
            'isNotFound' => true,
            'breadcrumbs' => [
                ['name' => 'Home', 'url' => '/']
            ],
            'schemaType' => 'WebPage',
            'faq' => []
        ];
    }

    /**
     * Generate Valid Schema.org JSON-LD Structured Data (100% parity with seoEngine.ts)
     */
    public static function generateSchemaLD(array $meta): string {
        $schemas = [];
        $orgId = self::SITE_URL . '/#organization';
        $websiteId = self::SITE_URL . '/#website';
        $ogImg = $meta['ogImage'] ?? (self::SITE_URL . '/og-image.jpg');

        // 1. Organization Schema
        $schemas[] = [
            '@context' => 'https://schema.org',
            '@type' => 'Organization',
            '@id' => $orgId,
            'name' => self::SITE_NAME,
            'url' => self::SITE_URL . '/',
            'logo' => [
                '@type' => 'ImageObject',
                'url' => self::SITE_URL . '/og-image.jpg',
                'width' => 1200,
                'height' => 630
            ]
        ];

        // 2. WebSite Schema on Homepage
        $schemaType = $meta['schemaType'] ?? 'WebPage';
        if ($schemaType === 'WebSite' || ($meta['canonicalUrl'] ?? '') === (self::SITE_URL . '/')) {
            $schemas[] = [
                '@context' => 'https://schema.org',
                '@type' => 'WebSite',
                '@id' => $websiteId,
                'name' => self::SITE_NAME,
                'url' => self::SITE_URL . '/',
                'description' => $meta['description'],
                'inLanguage' => 'en-IN',
                'publisher' => ['@id' => $orgId]
            ];
        }

        // 3. BreadcrumbList Schema (only when >1 level)
        if (!empty($meta['breadcrumbs']) && count($meta['breadcrumbs']) > 1) {
            $itemList = [];
            foreach ($meta['breadcrumbs'] as $index => $b) {
                $bUrl = $b['url'];
                if (!str_starts_with($bUrl, 'http')) {
                    $bUrl = self::SITE_URL . ($bUrl === '/' ? '/' : rtrim($bUrl, '/'));
                }
                $itemList[] = [
                    '@type' => 'ListItem',
                    'position' => $index + 1,
                    'name' => $b['name'],
                    'item' => $bUrl
                ];
            }
            $schemas[] = [
                '@context' => 'https://schema.org',
                '@type' => 'BreadcrumbList',
                'itemListElement' => $itemList
            ];
        }

        // 4. Primary Page / Entity Schema
        if ($schemaType === 'Article') {
            $artObj = $meta['article'] ?? [];
            $pubDate = $artObj['publishedDate'] ?? '2026-10-15';
            $modDate = $artObj['modifiedDate'] ?? $pubDate;
            $schemas[] = [
                '@context' => 'https://schema.org',
                '@type' => 'WebPage',
                '@id' => $meta['canonicalUrl'],
                'name' => $meta['h1'] ?? $meta['title'],
                'description' => $meta['description'],
                'url' => $meta['canonicalUrl'],
                'inLanguage' => 'en-IN',
                'isPartOf' => ['@id' => $websiteId],
                'datePublished' => $pubDate,
                'dateModified' => $modDate
            ];
            $schemas[] = [
                '@context' => 'https://schema.org',
                '@type' => 'Article',
                'headline' => $meta['h1'] ?? $meta['title'],
                'description' => $meta['description'],
                'mainEntityOfPage' => [
                    '@type' => 'WebPage',
                    '@id' => $meta['canonicalUrl']
                ],
                'image' => [
                    '@type' => 'ImageObject',
                    'url' => $ogImg,
                    'width' => 1200,
                    'height' => 630
                ],
                'inLanguage' => 'en-IN',
                'author' => [
                    '@type' => 'Organization',
                    'name' => 'NewsDarshan Astronomical & Editorial Desk',
                    'url' => self::SITE_URL . '/editorial-policy'
                ],
                'publisher' => ['@id' => $orgId],
                'datePublished' => $pubDate,
                'dateModified' => $modDate
            ];
        } elseif ($schemaType === 'Event' && !empty($meta['eventDate'])) {
            $schemas[] = [
                '@context' => 'https://schema.org',
                '@type' => 'Event',
                'name' => $meta['h1'] ?? $meta['title'],
                'description' => $meta['description'],
                'startDate' => $meta['eventDate'],
                'endDate' => $meta['eventDate'],
                'eventAttendanceMode' => 'https://schema.org/OfflineEventAttendanceMode',
                'eventStatus' => 'https://schema.org/EventScheduled',
                'location' => ['@type' => 'Place', 'name' => 'India & Worldwide'],
                'organizer' => ['@id' => $orgId],
                'image' => $ogImg,
                'url' => $meta['canonicalUrl']
            ];
        } elseif ($schemaType === 'WebApplication') {
            $schemas[] = [
                '@context' => 'https://schema.org',
                '@type' => 'WebApplication',
                'name' => $meta['h1'] ?? $meta['title'],
                'description' => $meta['description'],
                'url' => $meta['canonicalUrl'],
                'applicationCategory' => 'UtilitiesApplication',
                'operatingSystem' => 'All',
                'isAccessibleForFree' => true,
                'inLanguage' => 'en-IN',
                'publisher' => ['@id' => $orgId]
            ];
        } elseif ($schemaType === 'Place') {
            if (!empty($meta['temple'])) {
                $t = $meta['temple'];
                $schemas[] = [
                    '@context' => 'https://schema.org',
                    '@type' => 'HinduTemple',
                    'name' => $t['name'],
                    'description' => $meta['description'],
                    'url' => $meta['canonicalUrl'],
                    'address' => [
                        '@type' => 'PostalAddress',
                        'addressLocality' => $t['city'] ?? '',
                        'addressRegion' => $t['state'] ?? '',
                        'addressCountry' => 'IN'
                    ]
                ];
            } else {
                $schemas[] = [
                    '@context' => 'https://schema.org',
                    '@type' => 'WebPage',
                    'name' => $meta['h1'] ?? $meta['title'],
                    'description' => $meta['description'],
                    'url' => $meta['canonicalUrl'],
                    'inLanguage' => 'en-IN',
                    'isPartOf' => ['@id' => $websiteId]
                ];
            }
        } else {
            $webPageType = in_array($schemaType, ['CollectionPage', 'ItemPage', 'AboutPage', 'ContactPage']) ? $schemaType : 'WebPage';
            $schemas[] = [
                '@context' => 'https://schema.org',
                '@type' => $webPageType,
                'name' => $meta['h1'] ?? $meta['title'],
                'description' => $meta['description'],
                'url' => $meta['canonicalUrl'],
                'inLanguage' => 'en-IN',
                'isPartOf' => ['@id' => $websiteId],
                'publisher' => ['@id' => $orgId]
            ];
        }

        // 5. FAQPage Schema (only when genuine FAQs exist)
        if (!empty($meta['faq']) && count($meta['faq']) > 0) {
            $mainEntities = [];
            foreach ($meta['faq'] as $f) {
                $mainEntities[] = [
                    '@type' => 'Question',
                    'name' => $f['question'],
                    'acceptedAnswer' => [
                        '@type' => 'Answer',
                        'text' => $f['answer']
                    ]
                ];
            }
            $schemas[] = [
                '@context' => 'https://schema.org',
                '@type' => 'FAQPage',
                'mainEntity' => $mainEntities
            ];
        }

        return json_encode($schemas, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
    }

    /**
     * Render Breadcrumbs Component
     */
    public static function renderBreadcrumbs(array $breadcrumbs): string {
        if (empty($breadcrumbs)) return '';
        $items = [];
        foreach ($breadcrumbs as $b) {
            $bUrl = ($b['url'] === '/' || str_starts_with($b['url'], 'http')) ? $b['url'] : rtrim($b['url'], '/');
            $items[] = '<a href="' . htmlspecialchars($bUrl) . '" class="text-[#9A3412] hover:underline no-underline font-semibold">' . htmlspecialchars($b['name']) . '</a>';
        }
        return '<nav aria-label="Breadcrumb" class="flex flex-wrap items-center gap-2 text-xs text-stone-500 mb-6 font-medium">' . implode(' <span class="text-stone-400">/</span> ', $items) . '</nav>';
    }

    /**
     * Reusable Monthly Calendar SSR Renderer
     */
    public static function renderCalendarMonth(int $year, int $monthNum, string $monthSlug, string $lang = 'en', string $regionKey = ''): string {
        $normRegion = !empty($regionKey) ? self::normalizeRegionKey($regionKey) : '';
        $monthDisplay = self::$MONTHS[$monthSlug] ?? ucfirst($monthSlug);
        $daysInMonth = (int)(new DateTime("{$year}-{$monthNum}-01"))->format('t');
        $firstDayOfWeek = (int)(new DateTime("{$year}-{$monthNum}-01"))->format('w'); // 0 (Sun) to 6 (Sat)

        $info = !empty($normRegion) ? (self::$REGIONAL_INFO[$normRegion] ?? null) : null;
        $regionName = $info['name'] ?? '';
        $regionNameHi = $info['nameHi'] ?? '';
        $eraName = $info['era'] ?? 'Vikram Samvat 2083-2084';
        $regionalMonthPair = !empty($normRegion)
            ? (self::$REGIONAL_MONTH_NATIVE[$normRegion][$monthNum - 1] ?? ($info['months'][$monthNum - 1] ?? $monthDisplay))
            : '';

        $h1Title = !empty($regionName)
            ? "{$regionName} – {$monthDisplay} {$year} ({$regionalMonthPair})"
            : "{$monthDisplay} {$year} Hindu Calendar & Panchang";

        $prevMonthNum = $monthNum === 1 ? 12 : $monthNum - 1;
        $nextMonthNum = $monthNum === 12 ? 1 : $monthNum + 1;
        $prevMonthSlug = self::$MONTH_LIST[$prevMonthNum - 1];
        $nextMonthSlug = self::$MONTH_LIST[$nextMonthNum - 1];

        $baseUrl = !empty($normRegion) ? "/{$normRegion}-calendar-{$year}" : "/hindu-calendar-{$year}";
        $prevUrl = "{$baseUrl}/{$prevMonthSlug}";
        $nextUrl = "{$baseUrl}/{$nextMonthSlug}";

        $breadcrumbs = [
            ['name' => 'Home', 'url' => '/'],
            ['name' => !empty($regionName) ? $regionName : "Hindu Calendar {$year}", 'url' => $baseUrl],
            ['name' => "{$monthDisplay} {$year}", 'url' => "{$baseUrl}/{$monthSlug}"]
        ];

        $purnimaDate = '';
        $amavasyaDate = '';
        $monthFestivals = CalendarData::getFestivalsForMonth($year, $monthNum);

        $weekdays = self::$REGIONAL_WEEKDAYS[$normRegion] ?? self::$REGIONAL_WEEKDAYS['hindi'];
        $th = self::getRegionalTableHeaders($normRegion);

        // Visual 7-Column Grid
        $gridCellsHtml = '';
        for ($i = 0; $i < $firstDayOfWeek; $i++) {
            $gridCellsHtml .= '<div class="min-h-[85px] sm:min-h-[110px] p-2 bg-stone-50/50 border border-stone-100 rounded-xl opacity-40"></div>';
        }

        for ($d = 1; $d <= $daysInMonth; $d++) {
            $dateStr = sprintf('%04d-%02d-%02d', $year, $monthNum, $d);
            $dateObj = new DateTime($dateStr);
            $dayOfWeekNum = (int)$dateObj->format('w');
            $isSunday = $dayOfWeekNum === 0;

            $panchang = PanchangCalculator::calculate($dateObj, 'delhi');

            $fest = CalendarData::getFestivalForDate($dateStr);
            $ek = CalendarData::getEkadashiForDate($dateStr);
            $pur = CalendarData::getPurnimaForDate($dateStr);
            $ama = CalendarData::getAmavasyaForDate($dateStr);

            if ($pur) $purnimaDate = "{$monthDisplay} {$d}";
            if ($ama) $amavasyaDate = "{$monthDisplay} {$d}";

            $tithiName = $panchang['tithi']['name'] ?? 'Pratipada';
            $paksha = $panchang['tithi']['paksha'] ?? 'Shukla';
            $tNum = $panchang['tithi']['number'] ?? 1;

            $regTithi = self::getRegionalTithiDisplay($tithiName, $paksha, $normRegion ?: 'hindi');
            $localizedNakshatra = self::getLocalizedNakshatraName($panchang['nakshatra'] ?? '', $normRegion ?: 'hindi');
            $regDigit = !empty($normRegion) ? self::getRegionalDigits($d, $normRegion) : (string)$d;

            $cellTag = '';
            if ($fest) {
                $festName = self::getLocalizedFestivalName($fest, $normRegion);
                $cellTag = '<div class="mt-1 text-[10px] sm:text-[11px] font-bold text-white bg-rose-700 px-1.5 py-0.5 rounded-sm truncate">★ ' . htmlspecialchars($festName) . '</div>';
            } elseif ($ek) {
                $ekName = self::getLocalizedFestivalName($ek, $normRegion);
                $cellTag = '<div class="mt-1 text-[10px] sm:text-[11px] font-bold text-white bg-emerald-700 px-1.5 py-0.5 rounded-sm truncate">★ ' . htmlspecialchars($ekName) . '</div>';
            } elseif ($pur) {
                $purName = self::getLocalizedFestivalName($pur, $normRegion);
                $cellTag = '<div class="mt-1 text-[10px] sm:text-[11px] font-bold text-white bg-amber-600 px-1.5 py-0.5 rounded-sm truncate">★ ' . htmlspecialchars($purName) . '</div>';
            } elseif ($ama) {
                $amaName = self::getLocalizedFestivalName($ama, $normRegion);
                $cellTag = '<div class="mt-1 text-[10px] sm:text-[11px] font-bold text-white bg-stone-800 px-1.5 py-0.5 rounded-sm truncate">★ ' . htmlspecialchars($amaName) . '</div>';
            } elseif (!empty($regTithi['badge'])) {
                $badgeBg = (strpos($regTithi['badge'], 'અગિયારસ') !== false || strpos($regTithi['badge'], 'एकादशी') !== false || strpos($regTithi['badge'], 'ಏಕಾದಶಿ') !== false || strpos($regTithi['badge'], 'ఏకాదశి') !== false || strpos($regTithi['badge'], 'একাদশী') !== false)
                    ? 'bg-emerald-700 text-white'
                    : 'bg-amber-600 text-white';
                $cellTag = '<div class="mt-1 text-[10px] sm:text-[11px] font-bold px-1.5 py-0.5 rounded-sm truncate ' . $badgeBg . '">★ ' . htmlspecialchars($regTithi['badge']) . '</div>';
            }

            $numDisplay = !empty($normRegion) && $regDigit !== (string)$d
                ? "<div class=\"text-stone-900 font-bold text-sm sm:text-base leading-none\">{$d}</div><div class=\"text-[11px] font-semibold text-stone-500 leading-none mt-0.5\">({$regDigit})</div>"
                : "<div class=\"text-stone-900 font-bold text-sm sm:text-base\">{$d}</div>";

            $gridCellsHtml .= '
            <div class="min-h-[85px] sm:min-h-[110px] p-2 bg-white border border-stone-200 rounded-xl shadow-2xs hover:border-amber-400 transition-all flex flex-col justify-between ' . ($isSunday ? 'bg-red-50/20' : '') . '">
              <div>
                <div class="flex items-start justify-between">
                  <div>' . $numDisplay . '</div>
                  <span class="text-[10px] sm:text-[11px] font-bold ' . ($paksha === 'Shukla' ? 'text-amber-800' : 'text-stone-700') . '">' . htmlspecialchars($regTithi['short']) . '</span>
                </div>
                <div class="text-[10px] sm:text-[11px] text-stone-600 font-medium truncate mt-1">' . htmlspecialchars($regTithi['full']) . '</div>
                <div class="text-[9px] sm:text-[10px] text-stone-500 truncate">' . htmlspecialchars($localizedNakshatra) . '</div>
              </div>
              ' . $cellTag . '
            </div>';
        }

        // Daily Almanac Table
        $tableRowsHtml = '';
        for ($d = 1; $d <= $daysInMonth; $d++) {
            $dateStr = sprintf('%04d-%02d-%02d', $year, $monthNum, $d);
            $dateObj = new DateTime($dateStr);
            $dayOfWeek = $dateObj->format('l');
            $dayOfWeekNum = (int)$dateObj->format('w');
            $isSunday = $dayOfWeekNum === 0;

            $panchang = PanchangCalculator::calculate($dateObj, 'delhi');

            $fest = CalendarData::getFestivalForDate($dateStr);
            $ek = CalendarData::getEkadashiForDate($dateStr);
            $pur = CalendarData::getPurnimaForDate($dateStr);
            $ama = CalendarData::getAmavasyaForDate($dateStr);

            $tithiName = $panchang['tithi']['name'] ?? 'Pratipada';
            $paksha = $panchang['tithi']['paksha'] ?? 'Shukla';
            $tNum = $panchang['tithi']['number'] ?? 1;

            $regTithi = self::getRegionalTithiDisplay($tithiName, $paksha, $normRegion ?: 'hindi');
            $localizedNakshatra = self::getLocalizedNakshatraName($panchang['nakshatra'] ?? '', $normRegion ?: 'hindi');
            $regWeekday = $weekdays[$dayOfWeekNum] ?? ['en' => $dayOfWeek, 'native' => $dayOfWeek, 'short' => substr($dayOfWeek, 0, 3)];
            $regWeekdayLabel = $regWeekday['native'] ?? ($regWeekday['en'] ?? $dayOfWeek);
            $regDigit = !empty($normRegion) ? self::getRegionalDigits($d, $normRegion) : (string)$d;

            $observanceBadge = '<span class="text-stone-400 text-xs">—</span>';
            if ($fest) {
                $festName = self::getLocalizedFestivalName($fest, $normRegion ?: 'hindi');
                $festSlug = !empty($fest['slug']) ? '/festivals/' . htmlspecialchars($fest['slug']) : '/festivals/2027';
                $observanceBadge = '<a href="' . $festSlug . '" class="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-bold bg-rose-700 text-white no-underline hover:underline">★ ' . htmlspecialchars($festName) . '</a>';
            } elseif ($ek) {
                $ekName = self::getLocalizedFestivalName($ek, $normRegion ?: 'hindi');
                $ekSlug = !empty($ek['slug']) ? '/vrat/' . htmlspecialchars($ek['slug']) : '/ekadashi/2027';
                $observanceBadge = '<a href="' . $ekSlug . '" class="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-bold bg-emerald-700 text-white no-underline hover:underline">★ ' . htmlspecialchars($ekName) . '</a>';
            } elseif ($pur) {
                $purName = self::getLocalizedFestivalName($pur, $normRegion ?: 'hindi');
                $observanceBadge = '<a href="/purnima/2027" class="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-bold bg-amber-600 text-white no-underline">★ ' . htmlspecialchars($purName) . '</a>';
            } elseif ($ama) {
                $amaName = self::getLocalizedFestivalName($ama, $normRegion ?: 'hindi');
                $observanceBadge = '<a href="/amavasya/2027" class="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-bold bg-stone-800 text-white no-underline">★ ' . htmlspecialchars($amaName) . '</a>';
            } elseif (!empty($regTithi['badge'])) {
                $badgeClass = (strpos($regTithi['badge'], 'અગિયારસ') !== false || strpos($regTithi['badge'], 'एकादशी') !== false || strpos($regTithi['badge'], 'ಏಕಾದಶಿ') !== false || strpos($regTithi['badge'], 'ఏకాదశి') !== false || strpos($regTithi['badge'], 'একাদশী') !== false)
                    ? 'bg-emerald-700 text-white'
                    : 'bg-amber-600 text-white';
                $observanceBadge = '<span class="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-bold ' . $badgeClass . '">★ ' . htmlspecialchars($regTithi['badge']) . '</span>';
            }

            $dateColumnDisplay = !empty($normRegion) && $regDigit !== (string)$d
                ? '<div class="font-bold text-stone-900 leading-tight">' . htmlspecialchars($monthDisplay) . ' ' . $d . ' (' . htmlspecialchars($regDigit) . '), ' . $year . '</div>'
                  . '<div class="text-[11px] font-semibold ' . ($isSunday ? 'text-red-700' : 'text-stone-500') . '">' . htmlspecialchars($regWeekdayLabel) . ' (' . htmlspecialchars($dayOfWeek) . ')</div>'
                : '<div class="font-bold text-stone-900 leading-tight">' . htmlspecialchars($monthDisplay) . ' ' . $d . ', ' . $year . '</div>'
                  . '<div class="text-[11px] font-semibold ' . ($isSunday ? 'text-red-700' : 'text-stone-500') . '">' . htmlspecialchars($dayOfWeek) . '</div>';

            $tableRowsHtml .= '
            <tr class="border-b border-stone-200 hover:bg-amber-50/40 transition-colors">
              <td class="py-3 px-3 sm:px-4">
                ' . $dateColumnDisplay . '
              </td>
              <td class="py-3 px-3 sm:px-4">
                <div class="font-bold text-stone-900 text-xs sm:text-sm">' . htmlspecialchars($regTithi['full']) . '</div>
                <div class="text-[10px] text-stone-500 mt-0.5"><span class="bg-amber-100 text-amber-900 px-1.5 py-0.5 rounded-xs font-bold">' . htmlspecialchars($regTithi['short']) . '</span></div>
              </td>
              <td class="py-3 px-3 sm:px-4 hidden sm:table-cell text-xs text-stone-800">
                <div class="font-semibold">' . htmlspecialchars($localizedNakshatra) . ' (' . htmlspecialchars($panchang['nakshatra'] ?? '') . ')</div>
                <div class="text-[11px] text-stone-500">Yoga: ' . htmlspecialchars($panchang['yoga'] ?? '') . '</div>
              </td>
              <td class="py-3 px-3 sm:px-4">
                ' . $observanceBadge . '
              </td>
              <td class="py-3 px-3 sm:px-4 hidden md:table-cell text-xs font-mono text-stone-700">
                ↑ ' . htmlspecialchars($panchang['sunrise'] ?? '06:00 AM') . ' · ↓ ' . htmlspecialchars($panchang['sunset'] ?? '06:30 PM') . '
              </td>
            </tr>';
        }

        // Festivals list
        $festCardsHtml = '';
        if (!empty($monthFestivals)) {
            foreach ($monthFestivals as $f) {
                $localizedFestName = self::getLocalizedFestivalName($f, $normRegion ?: 'hindi');
                $fLink = !empty($f['slug']) ? '/festivals/' . htmlspecialchars($f['slug']) : '/festivals/2027';
                $festCardsHtml .= '
                <div class="p-5 bg-white rounded-2xl border border-stone-200 shadow-xs hover:border-amber-300 transition-all flex flex-col justify-between">
                  <div>
                    <div class="flex items-center justify-between gap-2 mb-2">
                      <h3 class="text-base font-bold text-stone-900 font-serif"><a href="' . $fLink . '" class="text-stone-900 hover:text-[#9A3412] no-underline">' . htmlspecialchars($localizedFestName) . '</a></h3>
                      <span class="px-2 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-[#9A3412]">' . htmlspecialchars($f['category'] ?? 'Major') . '</span>
                    </div>
                    <div class="text-xs text-stone-500 mb-2">
                      Date: <strong class="text-stone-800">' . htmlspecialchars($f['date2027']) . ' (' . htmlspecialchars($f['dayOfWeek2027']) . ')</strong> · ' . htmlspecialchars($f['tithiText'] ?? '') . '
                    </div>
                    <p class="text-xs text-stone-600 leading-relaxed mb-3">
                      ' . htmlspecialchars($f['summary'] ?? '') . '
                    </p>
                  </div>
                  <div class="text-xs font-bold text-[#9A3412] border-t border-stone-100 pt-3">
                    Shubh Muhurat: ' . htmlspecialchars($f['shubhMuhurat'] ?? 'Auspicious throughout day') . '
                  </div>
                </div>';
            }
        }

        // Month Selection Tabs
        $monthTabsHtml = '';
        for ($m = 1; $m <= 12; $m++) {
            $mSlug = self::$MONTH_LIST[$m - 1];
            $mName = self::$MONTHS[$mSlug];
            $rPair = !empty($normRegion) ? (self::$REGIONAL_MONTH_NATIVE[$normRegion][$m - 1] ?? '') : '';
            $isActive = $m === $monthNum;
            $monthUrl = !empty($normRegion) ? "/{$normRegion}-calendar-{$year}/{$mSlug}" : "/hindu-calendar-{$year}/{$mSlug}";
            $monthTabsHtml .= '
            <a href="' . htmlspecialchars($monthUrl) . '" class="px-3 py-1.5 rounded-xl text-xs font-bold transition-all text-center no-underline ' . ($isActive ? 'bg-[#9A3412] text-white shadow-xs' : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-50 hover:border-amber-300') . '">
              <div>' . htmlspecialchars($mName) . '</div>
              ' . (!empty($rPair) ? '<div class="text-[10px] font-normal ' . ($isActive ? 'text-amber-100' : 'text-stone-500') . '">' . htmlspecialchars($rPair) . '</div>' : '') . '
            </a>';
        }

        $wdLabel = function($idx) use ($weekdays): string {
            $w = $weekdays[$idx] ?? ['en' => 'Day', 'native' => 'Day', 'short' => 'D'];
            $n = $w['native'] ?? ($w['en'] ?? '');
            return htmlspecialchars($n) . ' (' . htmlspecialchars($w['short'] ?? '') . ')';
        };

        return '
        <div class="space-y-8">
          ' . self::renderBreadcrumbs($breadcrumbs) . '

          <div class="p-6 sm:p-8 bg-gradient-to-r from-[#FAF1EC] via-[#F5ECE5] to-[#FAF1EC] rounded-3xl border border-[#E8DCD4]">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div class="flex flex-wrap items-center gap-2 mb-2">
                  <span class="text-xs font-bold uppercase tracking-wider text-[#9A3412]">' . htmlspecialchars($eraName) . '</span>
                  ' . (!empty($regionalMonthPair) ? '<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-200 text-amber-900 font-serif">' . htmlspecialchars($regionalMonthPair) . '</span>' : '') . '
                  <span class="text-xs text-stone-500 font-semibold">Indian Standard Time</span>
                </div>
                <h1 class="text-2xl sm:text-4xl font-bold text-stone-900 font-serif">
                  ' . htmlspecialchars($h1Title) . '
                </h1>
                <p class="text-xs sm:text-sm text-stone-600 mt-2 max-w-2xl leading-relaxed">
                  ' . htmlspecialchars($th['hint']) . '
                </p>
              </div>

              <div class="flex items-center gap-2 shrink-0">
                <a href="' . htmlspecialchars($prevUrl) . '" class="px-3 py-2 rounded-xl bg-white border border-stone-300 text-stone-800 text-xs font-bold hover:bg-stone-50 transition-all no-underline shadow-2xs">
                  ← Prev Month
                </a>
                <a href="' . htmlspecialchars($baseUrl) . '" class="px-3 py-2 rounded-xl bg-amber-100 border border-amber-300 text-[#9A3412] text-xs font-bold hover:bg-amber-200 transition-all no-underline shadow-2xs">
                  ' . $year . ' Overview
                </a>
                <a href="' . htmlspecialchars($nextUrl) . '" class="px-3 py-2 rounded-xl bg-white border border-stone-300 text-stone-800 text-xs font-bold hover:bg-stone-50 transition-all no-underline shadow-2xs">
                  Next Month →
                </a>
              </div>
            </div>

            <!-- Month Quick Switcher -->
            <div class="mt-6 pt-6 border-t border-stone-200/80">
              <div class="text-xs font-bold text-stone-700 mb-2">' . htmlspecialchars($th['monthSelect']) . '</div>
              <div class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2">
                ' . $monthTabsHtml . '
              </div>
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-6 border-t border-stone-200">
              <div class="p-3 bg-white/80 rounded-2xl border border-stone-200/80">
                <div class="text-[11px] text-stone-500 uppercase font-bold tracking-wider">Total Days</div>
                <div class="text-base font-bold text-stone-900 mt-0.5">' . $daysInMonth . ' Days</div>
              </div>
              <div class="p-3 bg-white/80 rounded-2xl border border-stone-200/80">
                <div class="text-[11px] text-stone-500 uppercase font-bold tracking-wider">Purnima (Full Moon)</div>
                <div class="text-base font-bold text-amber-700 mt-0.5">' . (!empty($purnimaDate) ? htmlspecialchars($purnimaDate) : 'N/A') . '</div>
              </div>
              <div class="p-3 bg-white/80 rounded-2xl border border-stone-200/80">
                <div class="text-[11px] text-stone-500 uppercase font-bold tracking-wider">Amavasya (New Moon)</div>
                <div class="text-base font-bold text-stone-800 mt-0.5">' . (!empty($amavasyaDate) ? htmlspecialchars($amavasyaDate) : 'N/A') . '</div>
              </div>
              <div class="p-3 bg-white/80 rounded-2xl border border-stone-200/80">
                <div class="text-[11px] text-stone-500 uppercase font-bold tracking-wider">Festivals &amp; Vrats</div>
                <div class="text-base font-bold text-[#9A3412] mt-0.5">' . count($monthFestivals) . ' Observances</div>
              </div>
            </div>
          </div>

          <div class="bg-white rounded-3xl border border-stone-200 p-4 sm:p-6 shadow-xs">
            <div class="flex items-center justify-between mb-4">
              <h2 class="text-base sm:text-lg font-bold font-serif text-stone-900">
                ' . htmlspecialchars($th['gridTitle']) . ' (' . htmlspecialchars($monthDisplay) . ' ' . $year . ')
              </h2>
              <span class="text-xs text-stone-500 font-mono">Sun to Sat</span>
            </div>

            <div class="grid grid-cols-7 gap-1.5 sm:gap-2 text-center text-xs font-bold mb-2">
              <div class="py-1.5 text-red-600 bg-red-50 rounded-lg">' . $wdLabel(0) . '</div>
              <div class="py-1.5 text-stone-700 bg-stone-100 rounded-lg">' . $wdLabel(1) . '</div>
              <div class="py-1.5 text-stone-700 bg-stone-100 rounded-lg">' . $wdLabel(2) . '</div>
              <div class="py-1.5 text-stone-700 bg-stone-100 rounded-lg">' . $wdLabel(3) . '</div>
              <div class="py-1.5 text-stone-700 bg-stone-100 rounded-lg">' . $wdLabel(4) . '</div>
              <div class="py-1.5 text-stone-700 bg-stone-100 rounded-lg">' . $wdLabel(5) . '</div>
              <div class="py-1.5 text-stone-700 bg-stone-100 rounded-lg">' . $wdLabel(6) . '</div>
            </div>

            <div class="grid grid-cols-7 gap-1.5 sm:gap-2 text-left">
              ' . $gridCellsHtml . '
            </div>
          </div>

          <div class="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-xs">
            <div class="px-6 py-4 bg-gradient-to-r from-stone-900 to-stone-850 border-b border-stone-800 text-white flex items-center justify-between">
              <h2 class="text-base sm:text-lg font-bold font-serif text-amber-300">
                ' . htmlspecialchars($th['tableTitle']) . ' (' . htmlspecialchars($monthDisplay) . ' ' . $year . ')
              </h2>
              <span class="text-xs text-stone-400 font-mono">Days 1 to ' . $daysInMonth . '</span>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="bg-stone-100 text-xs font-bold text-stone-700 border-b border-stone-200">
                    <th class="py-3 px-4">' . htmlspecialchars($th['date']) . '</th>
                    <th class="py-3 px-4">' . htmlspecialchars($th['tithi']) . '</th>
                    <th class="py-3 px-4 hidden sm:table-cell">' . htmlspecialchars($th['nakshatra']) . '</th>
                    <th class="py-3 px-4">' . htmlspecialchars($th['fest']) . '</th>
                    <th class="py-3 px-4 hidden md:table-cell">' . htmlspecialchars($th['sun']) . '</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-stone-200">
                  ' . $tableRowsHtml . '
                </tbody>
              </table>
            </div>
          </div>

          ' . (!empty($festCardsHtml) ? '
          <section>
            <div class="mb-4">
              <h2 class="text-xl font-bold text-stone-900 font-serif">
                Major Festivals in ' . htmlspecialchars($monthDisplay) . ' ' . $year . '
              </h2>
              <p class="text-xs text-stone-500 mt-0.5">Auspicious celebrations, rituals, and puja timings</p>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              ' . $festCardsHtml . '
            </div>
          </section>' : '') . '
        </div>';
    }

    /**
     * Render Regional Calendar Hub
     */
    public static function renderRegionalCalendarHub(string $regKey, int $year): string {
        $info = self::$REGIONAL_INFO[$regKey] ?? [
            'name' => ucfirst($regKey) . ' Calendar 2027',
            'nameHi' => '',
            'era' => 'Vikram Samvat 2083-2084',
            'monthType' => 'Amavasyant',
            'months' => ['Month 1', 'Month 2'],
            'newYearFestival' => 'New Year',
            'summary' => ''
        ];

        $breadcrumbs = [
            ['name' => 'Home', 'url' => '/'],
            ['name' => $info['name'], 'url' => "/{$regKey}-calendar-{$year}"]
        ];

        $monthRowsHtml = '';
        $gregorianMonths = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
        $regionalMonths = $info['months'] ?? $gregorianMonths;

        for ($i = 0; $i < 12; $i++) {
            $mNum = $i + 1;
            $gName = $gregorianMonths[$i];
            $rName = $regionalMonths[$i] ?? $gName;
            $slug = strtolower($gName);
            $monthFests = CalendarData::getFestivalsForMonth($year, $mNum);
            $festNames = [];
            foreach ($monthFests as $f) {
                $festNames[] = $f['name'];
            }
            $festSummary = !empty($festNames) ? implode(', ', array_slice($festNames, 0, 3)) : 'Ekadashi, Pradosh, Purnima, Amavasya';

            $monthRowsHtml .= '
            <tr class="border-b border-stone-200 hover:bg-amber-50/50 transition-colors">
              <td class="py-3.5 px-4 font-bold text-stone-900 font-serif">
                ' . htmlspecialchars($rName) . '
                <span class="block text-[11px] text-stone-500 font-sans font-normal">Month ' . $mNum . '</span>
              </td>
              <td class="py-3.5 px-4 font-medium text-stone-800">
                <a href="/' . $regKey . '-calendar-' . $year . '/' . $slug . '" class="text-[#9A3412] font-bold hover:underline no-underline">
                  ' . htmlspecialchars($gName) . ' ' . $year . '
                </a>
              </td>
              <td class="py-3.5 px-4 text-xs text-stone-700 hidden sm:table-cell">
                Shukla Paksha &amp; Krishna Paksha
              </td>
              <td class="py-3.5 px-4 text-xs font-semibold text-stone-800">
                ' . htmlspecialchars($festSummary) . '
              </td>
            </tr>';
        }

        return '
        <div class="space-y-8">
          ' . self::renderBreadcrumbs($breadcrumbs) . '

          <div class="p-6 sm:p-8 bg-gradient-to-r from-[#FAF1EC] via-[#F5ECE5] to-[#FAF1EC] rounded-3xl border border-[#E8DCD4]">
            <div class="flex flex-wrap items-center gap-2 mb-2">
              <span class="text-xs font-bold uppercase tracking-wider text-[#9A3412]">' . htmlspecialchars($info['era']) . '</span>
              <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-900 border border-amber-300">
                ' . htmlspecialchars($info['monthType']) . '
              </span>
            </div>
            <h1 class="text-2xl sm:text-4xl font-bold text-stone-900 font-serif">
              ' . htmlspecialchars($info['name']) . ' (' . htmlspecialchars($info['nameHi']) . ')
            </h1>
            <p class="text-xs sm:text-sm text-stone-600 mt-2 max-w-3xl leading-relaxed">
              ' . htmlspecialchars($info['summary']) . ' Complete 12-month calendar schedule, festival dates, and auspicious fasting times for ' . $year . '.
            </p>
          </div>

          <div class="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-xs">
            <div class="px-6 py-4 bg-gradient-to-r from-stone-900 to-stone-850 border-b border-stone-800 text-white flex items-center justify-between">
              <h2 class="text-base sm:text-lg font-bold font-serif text-amber-300">
                ' . htmlspecialchars($info['name']) . ' – 12 Months Almanac
              </h2>
              <span class="text-xs text-stone-400 font-mono">Click Any Month for Daily Grid</span>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="bg-stone-100 text-xs font-bold text-stone-700 border-b border-stone-200">
                    <th class="py-3 px-4">Regional Month</th>
                    <th class="py-3 px-4">Gregorian Month ' . $year . '</th>
                    <th class="py-3 px-4 hidden sm:table-cell">Paksha Division</th>
                    <th class="py-3 px-4">Major Observances</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-stone-200">
                  ' . $monthRowsHtml . '
                </tbody>
              </table>
            </div>
          </div>
        </div>';
    }

    /**
     * Render Ekadashi 2027 Full HTML Table
     */
    public static function renderEkadashiList(int $year): string {
        $breadcrumbs = [
            ['name' => 'Home', 'url' => '/'],
            ['name' => "Ekadashi {$year}", 'url' => "/ekadashi/{$year}"]
        ];

        $tableRowsHtml = '';
        foreach (CalendarData::$EKADASHI_2027 as $e) {
            $tableRowsHtml .= '
            <tr class="border-b border-stone-200 hover:bg-emerald-50/40 transition-colors">
              <td class="py-3.5 px-4 font-mono font-bold text-stone-900 text-xs sm:text-sm">' . htmlspecialchars($e['date2027']) . '</td>
              <td class="py-3.5 px-4 text-xs text-stone-600 hidden sm:table-cell">' . htmlspecialchars($e['dayOfWeek2027']) . '</td>
              <td class="py-3.5 px-4">
                <div class="font-bold text-stone-900 font-serif text-sm">' . htmlspecialchars($e['name']) . '</div>
                <div class="text-[11px] text-stone-500 font-hindi">' . htmlspecialchars($e['nameHi'] ?? '') . '</div>
              </td>
              <td class="py-3.5 px-4 text-xs font-semibold text-stone-800">
                <span class="inline-flex items-center px-2 py-0.5 rounded-sm ' . ($e['paksha'] === 'Shukla' ? 'bg-amber-100 text-amber-900' : 'bg-stone-200 text-stone-800') . ' font-bold text-[11px]">
                  ' . htmlspecialchars($e['paksha']) . '
                </span>
                <span class="block text-[11px] text-stone-500 mt-0.5">' . htmlspecialchars($e['hinduMonth']) . '</span>
              </td>
              <td class="py-3.5 px-4 text-xs font-bold text-emerald-800 bg-emerald-50/50">
                ' . htmlspecialchars($e['paranaTime']) . '
              </td>
              <td class="py-3.5 px-4 text-xs text-stone-600 hidden lg:table-cell max-w-xs leading-relaxed">
                ' . htmlspecialchars($e['significance'] ?? '') . '
              </td>
            </tr>';
        }

        return '
        <div class="space-y-8">
          ' . self::renderBreadcrumbs($breadcrumbs) . '
          <div class="p-6 sm:p-8 bg-gradient-to-r from-[#FAF1EC] via-[#F5ECE5] to-[#FAF1EC] rounded-3xl border border-[#E8DCD4]">
            <span class="text-xs font-bold uppercase tracking-wider text-[#9A3412]">Lord Vishnu Vrat Calendar</span>
            <h1 class="text-2xl sm:text-4xl font-bold text-stone-900 font-serif mt-1">
              Ekadashi ' . $year . ' Dates (एकादशी व्रत एवं पारणा समय सूची २०२७)
            </h1>
            <p class="text-xs sm:text-sm text-stone-600 mt-2 max-w-3xl leading-relaxed">
              Complete calendar table of all 24 Ekadashi fasts in ' . $year . '. Includes exact fasting dates, Hindu months, Paksha, presiding deity, fasting rules, and auspicious Parana break timings.
            </p>
          </div>

          <div class="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-xs">
            <div class="px-6 py-4 bg-gradient-to-r from-stone-900 to-stone-850 border-b border-stone-800 text-white flex items-center justify-between">
              <h2 class="text-base sm:text-lg font-bold font-serif text-emerald-300">
                All 24 Ekadashis of ' . $year . '
              </h2>
              <span class="text-xs text-stone-400 font-mono">Parana Timings Included</span>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="bg-stone-100 text-xs font-bold text-stone-700 border-b border-stone-200">
                    <th class="py-3 px-4">Date</th>
                    <th class="py-3 px-4 hidden sm:table-cell">Day</th>
                    <th class="py-3 px-4">Ekadashi Name</th>
                    <th class="py-3 px-4">Paksha &amp; Month</th>
                    <th class="py-3 px-4">Parana Time (Break Fast)</th>
                    <th class="py-3 px-4 hidden lg:table-cell">Significance</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-stone-200">
                  ' . $tableRowsHtml . '
                </tbody>
              </table>
            </div>
          </div>
        </div>';
    }

    /**
     * Render Purnima 2027 Full HTML Table
     */
    public static function renderPurnimaList(int $year): string {
        $breadcrumbs = [
            ['name' => 'Home', 'url' => '/'],
            ['name' => "Purnima {$year}", 'url' => "/purnima/{$year}"]
        ];

        $tableRowsHtml = '';
        foreach (CalendarData::$PURNIMA_2027 as $p) {
            $tableRowsHtml .= '
            <tr class="border-b border-stone-200 hover:bg-amber-50/40 transition-colors">
              <td class="py-3.5 px-4 font-mono font-bold text-stone-900 text-xs sm:text-sm">' . htmlspecialchars($p['date2027']) . '</td>
              <td class="py-3.5 px-4 text-xs text-stone-600 hidden sm:table-cell">' . htmlspecialchars($p['dayOfWeek2027']) . '</td>
              <td class="py-3.5 px-4">
                <div class="font-bold text-stone-900 font-serif text-sm">' . htmlspecialchars($p['name']) . '</div>
                <div class="text-[11px] text-stone-500">' . htmlspecialchars($p['hinduMonth']) . ' Purnima</div>
              </td>
              <td class="py-3.5 px-4 text-xs font-bold text-[#9A3412]">
                ' . htmlspecialchars($p['moonriseTime'] ?? 'Evening') . '
              </td>
              <td class="py-3.5 px-4 text-xs text-stone-700">
                ' . htmlspecialchars($p['tithiStart'] ?? '') . ' to ' . htmlspecialchars($p['tithiEnd'] ?? '') . '
              </td>
              <td class="py-3.5 px-4 text-xs text-stone-600 hidden md:table-cell leading-relaxed">
                ' . htmlspecialchars($p['significance'] ?? '') . '
              </td>
            </tr>';
        }

        return '
        <div class="space-y-8">
          ' . self::renderBreadcrumbs($breadcrumbs) . '
          <div class="p-6 sm:p-8 bg-gradient-to-r from-[#FAF1EC] via-[#F5ECE5] to-[#FAF1EC] rounded-3xl border border-[#E8DCD4]">
            <span class="text-xs font-bold uppercase tracking-wider text-[#9A3412]">Full Moon Almanac</span>
            <h1 class="text-2xl sm:text-4xl font-bold text-stone-900 font-serif mt-1">
              Purnima ' . $year . ' Dates (पूर्णिमा व्रत एवं सत्यनारायण पूजा २०२७)
            </h1>
            <p class="text-xs sm:text-sm text-stone-600 mt-2 max-w-3xl leading-relaxed">
              Complete list of all 12 Purnimas (Full Moon days) in ' . $year . '. Includes exact Moonrise timings, Satyanarayan Puja dates, and holy river snan auspicious muhurats.
            </p>
          </div>

          <div class="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-xs">
            <div class="px-6 py-4 bg-gradient-to-r from-stone-900 to-stone-850 border-b border-stone-800 text-white flex items-center justify-between">
              <h2 class="text-base sm:text-lg font-bold font-serif text-amber-300">
                All 12 Purnima Dates of ' . $year . '
              </h2>
              <span class="text-xs text-stone-400 font-mono">Moonrise Timings</span>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="bg-stone-100 text-xs font-bold text-stone-700 border-b border-stone-200">
                    <th class="py-3 px-4">Date</th>
                    <th class="py-3 px-4 hidden sm:table-cell">Day</th>
                    <th class="py-3 px-4">Purnima Name</th>
                    <th class="py-3 px-4">Moonrise Timing</th>
                    <th class="py-3 px-4">Tithi Window</th>
                    <th class="py-3 px-4 hidden md:table-cell">Rituals &amp; Significance</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-stone-200">
                  ' . $tableRowsHtml . '
                </tbody>
              </table>
            </div>
          </div>
        </div>';
    }

    /**
     * Render Amavasya 2027 Full HTML Table
     */
    public static function renderAmavasyaList(int $year): string {
        $breadcrumbs = [
            ['name' => 'Home', 'url' => '/'],
            ['name' => "Amavasya {$year}", 'url' => "/amavasya/{$year}"]
        ];

        $tableRowsHtml = '';
        foreach (CalendarData::$AMAVASYA_2027 as $a) {
            $tableRowsHtml .= '
            <tr class="border-b border-stone-200 hover:bg-stone-50 transition-colors">
              <td class="py-3.5 px-4 font-mono font-bold text-stone-900 text-xs sm:text-sm">' . htmlspecialchars($a['date2027']) . '</td>
              <td class="py-3.5 px-4 text-xs text-stone-600 hidden sm:table-cell">' . htmlspecialchars($a['dayOfWeek2027']) . '</td>
              <td class="py-3.5 px-4">
                <div class="font-bold text-stone-900 font-serif text-sm">' . htmlspecialchars($a['name']) . '</div>
                <div class="text-[11px] text-stone-500">' . htmlspecialchars($a['hinduMonth']) . ' Amavasya</div>
              </td>
              <td class="py-3.5 px-4 text-xs font-semibold text-stone-800">
                ' . htmlspecialchars($a['tarpanRules'] ?? 'Perform Pitru tarpan during Kutup Muhurat (11:45 AM - 12:35 PM)') . '
              </td>
              <td class="py-3.5 px-4 text-xs text-stone-600 hidden md:table-cell leading-relaxed">
                ' . htmlspecialchars($a['significance'] ?? '') . '
              </td>
            </tr>';
        }

        return '
        <div class="space-y-8">
          ' . self::renderBreadcrumbs($breadcrumbs) . '
          <div class="p-6 sm:p-8 bg-gradient-to-r from-[#FAF1EC] via-[#F5ECE5] to-[#FAF1EC] rounded-3xl border border-[#E8DCD4]">
            <span class="text-xs font-bold uppercase tracking-wider text-[#9A3412]">New Moon &amp; Ancestral Rites</span>
            <h1 class="text-2xl sm:text-4xl font-bold text-stone-900 font-serif mt-1">
              Amavasya ' . $year . ' Dates (अमावस्या एवं पितृ तर्पण २०२७)
            </h1>
            <p class="text-xs sm:text-sm text-stone-600 mt-2 max-w-3xl leading-relaxed">
              Complete list of all 12 Amavasya (New Moon) dates in ' . $year . '. Exact timings for Pitru Tarpan, Shradh rituals, Snan-Daan, and spiritual remedies.
            </p>
          </div>

          <div class="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-xs">
            <div class="px-6 py-4 bg-gradient-to-r from-stone-900 to-stone-850 border-b border-stone-800 text-white flex items-center justify-between">
              <h2 class="text-base sm:text-lg font-bold font-serif text-amber-300">
                All 12 Amavasya Dates of ' . $year . '
              </h2>
              <span class="text-xs text-stone-400 font-mono">Pitru Tarpan Timings</span>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="bg-stone-100 text-xs font-bold text-stone-700 border-b border-stone-200">
                    <th class="py-3 px-4">Date</th>
                    <th class="py-3 px-4 hidden sm:table-cell">Day</th>
                    <th class="py-3 px-4">Amavasya Name</th>
                    <th class="py-3 px-4">Tarpan &amp; Snan Rules</th>
                    <th class="py-3 px-4 hidden md:table-cell">Significance</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-stone-200">
                  ' . $tableRowsHtml . '
                </tbody>
              </table>
            </div>
          </div>
        </div>';
    }

    /**
     * Render Hindu Festivals 2027 Full HTML Table
     */
    public static function renderFestivalsHub(int $year): string {
        $breadcrumbs = [
            ['name' => 'Home', 'url' => '/'],
            ['name' => "Hindu Festivals {$year}", 'url' => "/festivals/{$year}"]
        ];

        $tableRowsHtml = '';
        foreach (CalendarData::$FESTIVALS_2027 as $f) {
            $fHref = !empty($f['slug']) ? '/festivals/' . htmlspecialchars($f['slug']) : '/festivals/2027';
            $tableRowsHtml .= '
            <tr class="border-b border-stone-200 hover:bg-amber-50/40 transition-colors">
              <td class="py-3.5 px-4 font-mono font-bold text-stone-900 text-xs sm:text-sm">' . htmlspecialchars($f['date2027']) . '</td>
              <td class="py-3.5 px-4 text-xs text-stone-600 hidden sm:table-cell">' . htmlspecialchars($f['dayOfWeek2027']) . '</td>
              <td class="py-3.5 px-4">
                <a href="' . $fHref . '" class="font-bold text-stone-900 hover:text-[#9A3412] font-serif text-sm no-underline">' . htmlspecialchars($f['name']) . '</a>
                <div class="text-[11px] text-[#9A3412] font-semibold">' . htmlspecialchars($f['deity'] ?? 'Vedic Deity') . '</div>
              </td>
              <td class="py-3.5 px-4 text-xs text-stone-700 hidden md:table-cell">' . htmlspecialchars($f['tithiText'] ?? '') . '</td>
              <td class="py-3.5 px-4 text-xs font-bold text-[#9A3412] bg-amber-50/30">
                ' . htmlspecialchars($f['shubhMuhurat'] ?? 'Auspicious throughout day') . '
              </td>
              <td class="py-3.5 px-4 text-xs text-stone-600 hidden lg:table-cell max-w-sm leading-relaxed">
                ' . htmlspecialchars($f['summary'] ?? '') . '
              </td>
            </tr>';
        }

        return '
        <div class="space-y-8">
          ' . self::renderBreadcrumbs($breadcrumbs) . '
          <div class="p-6 sm:p-8 bg-gradient-to-r from-[#FAF1EC] via-[#F5ECE5] to-[#FAF1EC] rounded-3xl border border-[#E8DCD4]">
            <span class="text-xs font-bold uppercase tracking-wider text-[#9A3412]">Sacred Celebrations</span>
            <h1 class="text-2xl sm:text-4xl font-bold text-stone-900 font-serif mt-1">
              Hindu Festivals ' . $year . ' Calendar (त्यौहार एवं व्रत सूची २०२७)
            </h1>
            <p class="text-xs sm:text-sm text-stone-600 mt-2 max-w-3xl leading-relaxed">
              Complete schedule and table of all major Hindu festivals and sacred holidays in ' . $year . ' including Diwali, Holi, Navratri, Maha Shivratri, Raksha Bandhan, and Janmashtami.
            </p>
          </div>

          <div class="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-xs">
            <div class="px-6 py-4 bg-gradient-to-r from-stone-900 to-stone-850 border-b border-stone-800 text-white flex items-center justify-between">
              <h2 class="text-base sm:text-lg font-bold font-serif text-amber-300">
                All Major Hindu Festivals of ' . $year . '
              </h2>
              <span class="text-xs text-stone-400 font-mono">Accurate Shubh Muhurats</span>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="bg-stone-100 text-xs font-bold text-stone-700 border-b border-stone-200">
                    <th class="py-3 px-4">Date</th>
                    <th class="py-3 px-4 hidden sm:table-cell">Day</th>
                    <th class="py-3 px-4">Festival &amp; Deity</th>
                    <th class="py-3 px-4 hidden md:table-cell">Hindu Tithi</th>
                    <th class="py-3 px-4">Shubh Puja Muhurat</th>
                    <th class="py-3 px-4 hidden lg:table-cell">Significance</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-stone-200">
                  ' . $tableRowsHtml . '
                </tbody>
              </table>
            </div>
          </div>
        </div>';
    }

    /**
     * Render Famous Temples Full HTML Table
     */
    public static function renderTemplesDirectory(): string {
        $breadcrumbs = [
            ['name' => 'Home', 'url' => '/'],
            ['name' => 'Famous Temples', 'url' => '/temples']
        ];

        $tableRowsHtml = '';
        foreach (CalendarData::$TEMPLES as $t) {
            $tableRowsHtml .= '
            <tr class="border-b border-stone-200 hover:bg-amber-50/40 transition-colors">
              <td class="py-3.5 px-4">
                <a href="/temples/' . htmlspecialchars($t['id']) . '" class="text-stone-900 font-serif font-bold text-sm hover:text-[#9A3412] no-underline">
                  ' . htmlspecialchars($t['name']) . '
                </a>
                <div class="text-[11px] text-stone-500 font-hindi">' . htmlspecialchars($t['nameHi'] ?? '') . '</div>
              </td>
              <td class="py-3.5 px-4 text-xs font-semibold text-stone-800">
                ' . htmlspecialchars($t['deity']) . '
              </td>
              <td class="py-3.5 px-4 text-xs text-stone-600">
                ' . htmlspecialchars($t['city']) . ', ' . htmlspecialchars($t['state']) . '
              </td>
              <td class="py-3.5 px-4 text-xs font-mono text-stone-800">
                <div>' . htmlspecialchars($t['morningOpen']) . ' - ' . htmlspecialchars($t['morningClose']) . '</div>
                <div class="text-[11px] text-stone-500">' . htmlspecialchars($t['eveningOpen']) . ' - ' . htmlspecialchars($t['eveningClose']) . '</div>
              </td>
              <td class="py-3.5 px-4 text-xs text-stone-700 hidden md:table-cell">
                ' . htmlspecialchars($t['dressCode']) . '
              </td>
            </tr>';
        }

        return '
        <div class="space-y-8">
          ' . self::renderBreadcrumbs($breadcrumbs) . '
          <div class="p-6 sm:p-8 bg-gradient-to-r from-[#FAF1EC] via-[#F5ECE5] to-[#FAF1EC] rounded-3xl border border-[#E8DCD4]">
            <span class="text-xs font-bold uppercase tracking-wider text-[#9A3412]">Sacred Pilgrimage Directory</span>
            <h1 class="text-2xl sm:text-4xl font-bold text-stone-900 font-serif mt-1">
              Famous Hindu Temples &amp; Darshan Timings (प्रसिद्ध मंदिर एवं दर्शन समय)
            </h1>
            <p class="text-xs sm:text-sm text-stone-600 mt-2 max-w-3xl leading-relaxed">
              Comprehensive directory of 50+ famous Hindu pilgrimage temples: 12 Jyotirlingas, 51 Shaktipeeths, Char Dham, and Tirupati Balaji with complete morning/evening darshan hours, aarti timings, dress code, and prasadam.
            </p>
          </div>

          <div class="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-xs">
            <div class="px-6 py-4 bg-gradient-to-r from-stone-900 to-stone-850 border-b border-stone-800 text-white flex items-center justify-between">
              <h2 class="text-base sm:text-lg font-bold font-serif text-amber-300">
                50+ Famous Hindu Pilgrimage Temples
              </h2>
              <span class="text-xs text-stone-400 font-mono">Darshan &amp; Aarti Schedules</span>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="bg-stone-100 text-xs font-bold text-stone-700 border-b border-stone-200">
                    <th class="py-3 px-4">Temple Name</th>
                    <th class="py-3 px-4">Presiding Deity</th>
                    <th class="py-3 px-4">Location</th>
                    <th class="py-3 px-4">Darshan Timings</th>
                    <th class="py-3 px-4 hidden md:table-cell">Dress Code</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-stone-200">
                  ' . $tableRowsHtml . '
                </tbody>
              </table>
            </div>
          </div>
        </div>';
    }

    /**
     * Render Single Temple HTML Details Page
     */
    public static function renderSingleTemple(string $templeId): string {
        $t = CalendarData::getTempleById($templeId);
        if (!$t) {
            return self::renderTemplesDirectory();
        }

        $breadcrumbs = [
            ['name' => 'Home', 'url' => '/'],
            ['name' => 'Temples', 'url' => '/temples'],
            ['name' => $t['name'], 'url' => "/temples/{$templeId}"]
        ];

        // Aarti Rows
        $aartiRowsHtml = '';
        if (!empty($t['aartis'])) {
            foreach ($t['aartis'] as $a) {
                $aartiRowsHtml .= '
                <tr class="border-b border-stone-200">
                  <td class="py-3 px-4 font-bold text-stone-900">' . htmlspecialchars($a['name']) . '</td>
                  <td class="py-3 px-4 text-xs font-hindi text-stone-600">' . htmlspecialchars($a['nameHi'] ?? '') . '</td>
                  <td class="py-3 px-4 font-mono font-bold text-[#9A3412]">' . htmlspecialchars($a['time']) . '</td>
                  <td class="py-3 px-4 text-xs text-stone-600">' . htmlspecialchars($a['description'] ?? '') . '</td>
                </tr>';
            }
        }

        return '
        <div class="space-y-8">
          ' . self::renderBreadcrumbs($breadcrumbs) . '

          <div class="p-6 sm:p-8 bg-gradient-to-r from-[#FAF1EC] via-[#F5ECE5] to-[#FAF1EC] rounded-3xl border border-[#E8DCD4]">
            <span class="text-xs font-bold uppercase tracking-wider text-[#9A3412]">' . htmlspecialchars($t['category'] ?? 'Sacred Shrine') . ' · ' . htmlspecialchars($t['city']) . ', ' . htmlspecialchars($t['state']) . '</span>
            <h1 class="text-2xl sm:text-4xl font-bold text-stone-900 font-serif mt-1">
              ' . htmlspecialchars($t['name']) . ' (' . htmlspecialchars($t['nameHi'] ?? '') . ')
            </h1>
            <p class="text-xs sm:text-sm text-stone-600 mt-2 max-w-3xl leading-relaxed">
              ' . htmlspecialchars($t['significance'] ?? '') . '
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="p-6 bg-white rounded-3xl border border-stone-200 shadow-xs">
              <h2 class="text-base font-bold font-serif text-stone-900 mb-3">Darshan Timings</h2>
              <div class="space-y-2 text-xs">
                <div class="flex justify-between border-b border-stone-100 py-1.5"><span class="text-stone-500">Morning Session:</span><span class="font-bold font-mono text-stone-900">' . htmlspecialchars($t['morningOpen']) . ' to ' . htmlspecialchars($t['morningClose']) . '</span></div>
                <div class="flex justify-between border-b border-stone-100 py-1.5"><span class="text-stone-500">Evening Session:</span><span class="font-bold font-mono text-stone-900">' . htmlspecialchars($t['eveningOpen']) . ' to ' . htmlspecialchars($t['eveningClose']) . '</span></div>
                <div class="flex justify-between border-b border-stone-100 py-1.5"><span class="text-stone-500">Best Time to Visit:</span><span class="font-bold text-stone-900">' . htmlspecialchars($t['bestTimeToVisit']) . '</span></div>
                <div class="flex justify-between py-1.5"><span class="text-stone-500">Prasadam:</span><span class="font-bold text-stone-900">' . htmlspecialchars($t['prasadam']) . '</span></div>
              </div>
            </div>

            <div class="p-6 bg-white rounded-3xl border border-stone-200 shadow-xs">
              <h2 class="text-base font-bold font-serif text-stone-900 mb-3">Dress Code &amp; Guidelines</h2>
              <p class="text-xs text-stone-700 leading-relaxed">' . htmlspecialchars($t['dressCode']) . '</p>
              ' . (!empty($t['dressCodeHi']) ? '<p class="text-xs text-stone-500 font-hindi mt-2">' . htmlspecialchars($t['dressCodeHi']) . '</p>' : '') . '
            </div>
          </div>

          ' . (!empty($aartiRowsHtml) ? '
          <div class="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-xs">
            <div class="px-6 py-4 bg-gradient-to-r from-stone-900 to-stone-850 border-b border-stone-800 text-white">
              <h2 class="text-base font-bold font-serif text-amber-300">Daily Aarti &amp; Puja Schedule</h2>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full text-left border-collapse">
                <thead>
                  <tr class="bg-stone-100 text-xs font-bold text-stone-700 border-b border-stone-200">
                    <th class="py-3 px-4">Aarti Name</th>
                    <th class="py-3 px-4">Hindi Name</th>
                    <th class="py-3 px-4">Timing</th>
                    <th class="py-3 px-4">Description</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-stone-200 text-xs">
                  ' . $aartiRowsHtml . '
                </tbody>
              </table>
            </div>
          </div>' : '') . '
        </div>';
    }

    /**
     * Master Pre-rendered Crawlable Semantic HTML generator (Ordered 1 to 14)
     */
    public static function generatePreRenderedContent(array $meta, string $path = ''): string {
        $rawPath = !empty($path) ? $path : ($meta['path'] ?? ($meta['canonicalUrl'] ?? '/'));
        $cleanPath = '/' . trim(parse_url($rawPath, PHP_URL_PATH) ?? '/', '/');
        if ($cleanPath !== '/') {
            $cleanPath = rtrim($cleanPath, '/');
        }

        $bodyHtml = '';

        // 1. Regional Monthly Calendar: /:region-calendar-2027/:month OR /regional/:region/:month
        if (preg_match('#^/([a-z]+)-calendar-(\d{4})/([a-z]+)$#i', $cleanPath, $m) || preg_match('#^/regional/([a-z]+)/([a-z]+)$#i', $cleanPath, $m2)) {
            $regKey = isset($m[1]) ? strtolower($m[1]) : strtolower($m2[1]);
            $year = isset($m[2]) ? (int)$m[2] : 2027;
            $monthSlug = isset($m[3]) ? strtolower($m[3]) : strtolower($m2[2]);
            $monthNum = self::$MONTH_NUMBERS[$monthSlug] ?? 1;
            $bodyHtml = self::renderCalendarMonth($year, $monthNum, $monthSlug, 'en', $regKey);
        }
        // 2. Standard Hindu Monthly Calendar: /hindu-calendar-2027/:month
        elseif (preg_match('#^/hindu-calendar-(\d{4})/([a-z]+)$#i', $cleanPath, $m)) {
            $year = (int)$m[1];
            $monthSlug = strtolower($m[2]);
            $monthNum = self::$MONTH_NUMBERS[$monthSlug] ?? 1;
            $bodyHtml = self::renderCalendarMonth($year, $monthNum, $monthSlug, 'en', '');
        }
        // 3. Regional Full Year: /:region-calendar-2027 OR /regional/:region
        elseif (preg_match('#^/(?:regional/)?([a-z]+)-calendar-(\d{4})$#i', $cleanPath, $m) || preg_match('#^/regional/([a-z]+)$#i', $cleanPath, $m)) {
            $regKey = strtolower($m[1]);
            $year = (int)($m[2] ?? 2027);
            $bodyHtml = self::renderRegionalCalendarHub($regKey, $year);
        }
        // 4. Homepage (Structured in exact 1-14 optimized order)
        elseif ($cleanPath === '/' || $cleanPath === '') {
            $monthsGrid = '';
            $monthMetadata = [
                ['slug' => 'january', 'num' => '01', 'name' => 'January', 'masa' => 'Pausha – Magha', 'fest' => 'Makar Sankranti'],
                ['slug' => 'february', 'num' => '02', 'name' => 'February', 'masa' => 'Magha – Phalguna', 'fest' => 'Vasant Panchami, Maha Shivratri'],
                ['slug' => 'march', 'num' => '03', 'name' => 'March', 'masa' => 'Phalguna – Chaitra', 'fest' => 'Holika Dahan, Holi'],
                ['slug' => 'april', 'num' => '04', 'name' => 'April', 'masa' => 'Chaitra – Vaishakha', 'fest' => 'Gudi Padwa, Ram Navami'],
                ['slug' => 'may', 'num' => '05', 'name' => 'May', 'masa' => 'Vaishakha – Jyeshtha', 'fest' => 'Akshaya Tritiya, Buddha Purnima'],
                ['slug' => 'june', 'num' => '06', 'name' => 'June', 'masa' => 'Jyeshtha – Ashadha', 'fest' => 'Nirjala Ekadashi, Ratha Yatra'],
                ['slug' => 'july', 'num' => '07', 'name' => 'July', 'masa' => 'Ashadha – Shravana', 'fest' => 'Guru Purnima, Ashadhi Ekadashi'],
                ['slug' => 'august', 'num' => '08', 'name' => 'August', 'masa' => 'Shravana – Bhadrapada', 'fest' => 'Raksha Bandhan, Janmashtami'],
                ['slug' => 'september', 'num' => '09', 'name' => 'September', 'masa' => 'Bhadrapada – Ashwin', 'fest' => 'Ganesh Chaturthi, Anant Chaturdashi'],
                ['slug' => 'october', 'num' => '10', 'name' => 'October', 'masa' => 'Ashwin – Kartika', 'fest' => 'Navratri, Dussehra, Karwa Chauth'],
                ['slug' => 'november', 'num' => '11', 'name' => 'November', 'masa' => 'Kartika – Margashirsha', 'fest' => 'Diwali, Chhath Puja, Dev Diwali'],
                ['slug' => 'december', 'num' => '12', 'name' => 'December', 'masa' => 'Margashirsha – Pausha', 'fest' => 'Gita Jayanti, Mokshada Ekadashi']
            ];

            foreach ($monthMetadata as $m) {
                $monthsGrid .= '
                <a href="/hindu-calendar-2027/' . $m['slug'] . '" class="p-5 bg-white rounded-2xl border border-amber-200/90 shadow-2xs hover:border-[#9A3412] hover:shadow-md transition-all text-left block no-underline group">
                  <div class="flex items-center justify-between mb-1.5">
                    <span class="text-xs font-mono font-bold text-[#9A3412] bg-amber-100 px-2 py-0.5 rounded-full">' . $m['num'] . ' / 2027</span>
                    <span class="text-[11px] text-stone-500 font-semibold">' . $m['masa'] . '</span>
                  </div>
                  <div class="text-lg font-bold text-stone-900 group-hover:text-[#9A3412] font-serif transition-colors">' . htmlspecialchars($m['name']) . ' 2027</div>
                  <p class="text-xs text-stone-600 mt-1">' . $m['fest'] . '</p>
                  <span class="text-xs font-bold text-[#9A3412] mt-3 inline-flex items-center gap-1">View Month Table →</span>
                </a>';
            }

            $regionalGrid = '';
            foreach (self::$REGIONAL_INFO as $regKey => $r) {
                $regionalGrid .= '
                <a href="/' . $regKey . '-calendar-2027" class="p-4 bg-white rounded-2xl border border-stone-200 hover:border-[#9A3412] text-left block no-underline group shadow-2xs">
                  <div class="text-base font-bold text-stone-900 group-hover:text-[#9A3412] font-serif">' . htmlspecialchars($r['name']) . '</div>
                  <div class="text-xs text-stone-600 mt-0.5">' . htmlspecialchars($r['nameHi']) . '</div>
                  <div class="text-xs text-[#9A3412] mt-1 font-semibold">' . htmlspecialchars($r['era']) . '</div>
                </a>';
            }

            $bodyHtml = '
            <div class="space-y-10">
              <!-- 1. H1 & Hero + Today\'s Panchang -->
              <div class="p-6 sm:p-10 bg-gradient-to-r from-[#FAF1EC] via-[#F5ECE5] to-[#FAF1EC] rounded-3xl border-2 border-[#E6C88A] text-center sm:text-left">
                <span class="text-xs font-bold uppercase tracking-wider text-[#9A3412]">Drigganita Surya Siddhanta Certified</span>
                <h1 class="text-3xl sm:text-5xl font-bold text-stone-900 font-serif mt-2 tracking-tight">
                  Hindu Calendar 2027 &amp; Daily Panchang
                </h1>
                <p class="text-sm sm:text-base text-stone-600 mt-3 max-w-3xl leading-relaxed">
                  Explore the complete 12-month Hindu Calendar 2027 featuring accurate daily Panchang, Tithi, Nakshatra, Shubh Muhurat, Choghadiya, and regional traditions across India.
                </p>
                <!-- 3. Quick Links -->
                <div class="flex flex-wrap items-center gap-2.5 mt-6">
                  <a href="/today" class="px-4 py-2.5 bg-[#9A3412] text-white text-xs sm:text-sm font-bold rounded-xl no-underline">Today\'s Panchang</a>
                  <a href="/hindu-calendar-2027" class="px-4 py-2.5 bg-white text-stone-900 border border-stone-300 text-xs sm:text-sm font-bold rounded-xl no-underline">Calendar 2027</a>
                  <a href="/choghadiya" class="px-4 py-2.5 bg-white text-stone-900 border border-stone-300 text-xs sm:text-sm font-bold rounded-xl no-underline">Choghadiya</a>
                  <a href="/festivals/2027" class="px-4 py-2.5 bg-amber-100 text-[#9A3412] border border-amber-300 text-xs sm:text-sm font-bold rounded-xl no-underline">Festivals 2027</a>
                  <a href="/ekadashi/2027" class="px-4 py-2.5 bg-emerald-100 text-emerald-900 border border-emerald-300 text-xs sm:text-sm font-bold rounded-xl no-underline">Ekadashi 2027</a>
                  <a href="/purnima/2027" class="px-4 py-2.5 bg-amber-50 text-amber-900 border border-amber-200 text-xs sm:text-sm font-bold rounded-xl no-underline">Purnima 2027</a>
                  <a href="/temples" class="px-4 py-2.5 bg-white text-[#9A3412] border-2 border-amber-400 text-xs sm:text-sm font-bold rounded-xl no-underline">Famous Temples</a>
                  <a href="/tools" class="px-4 py-2.5 bg-white text-stone-900 border border-stone-300 text-xs sm:text-sm font-bold rounded-xl no-underline">Kundli Tools</a>
                </div>
              </div>

              <!-- 5. 12 Monthly Links (More Beautiful) -->
              <section class="bg-stone-50 p-6 sm:p-8 rounded-3xl border border-stone-200">
                <div class="flex items-center justify-between mb-4">
                  <h2 class="text-xl sm:text-2xl font-bold text-stone-900 font-serif">12 Months Hindu Calendar 2027</h2>
                  <a href="/hindu-calendar-2027" class="text-xs font-bold text-[#9A3412] hover:underline no-underline">Full Year View →</a>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  ' . $monthsGrid . '
                </div>
              </section>

              <!-- 6. Real-Time Sun & Moon Celestial Horizon -->
              <section class="bg-[#0B1224] text-white p-6 sm:p-8 rounded-3xl border border-amber-500/30">
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div>
                    <span class="text-xs font-bold text-amber-300 uppercase tracking-wider">● Real-Time Astronomical Ephemeris</span>
                    <h2 class="text-xl sm:text-2xl font-bold font-serif text-white mt-1">Live Sun &amp; Moon Celestial Horizon</h2>
                  </div>
                  <a href="/today" class="text-xs font-bold text-amber-300 hover:underline no-underline">Open Full Observatory →</a>
                </div>
                <p class="text-xs sm:text-sm text-stone-300 max-w-3xl leading-relaxed">
                  Real-time topocentric tracking of solar elevation, sunrise/sunset, lunar elevation, and Vedic Tithi illumination computed for Indian coordinates.
                </p>
              </section>

              <!-- 7. Cultural & Regional Heritage (11 Traditions) [Before Global Diaspora] -->
              <section class="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200">
                <div class="flex items-center justify-between mb-4">
                  <div>
                    <span class="text-xs font-bold text-[#9A3412] uppercase tracking-wider">Cultural &amp; Regional Heritage</span>
                    <h2 class="text-xl sm:text-2xl font-bold text-stone-900 font-serif">Regional Calendars &amp; Panjika 2027 (11 Traditions)</h2>
                  </div>
                  <span class="text-xs font-bold text-stone-500">11 Regional Systems</span>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
                  ' . $regionalGrid . '
                </div>
              </section>

              <!-- 8. Global Hindu Diaspora & NRI City Panchang -->
              <section class="bg-stone-50 p-6 sm:p-8 rounded-3xl border border-stone-200">
                <div class="flex items-center justify-between mb-3">
                  <h2 class="text-xl sm:text-2xl font-bold text-stone-900 font-serif">Global Hindu Diaspora &amp; City Panchang</h2>
                  <a href="/cities" class="text-xs font-bold text-[#9A3412] hover:underline no-underline">View All 100+ Cities →</a>
                </div>
                <p class="text-xs sm:text-sm text-stone-600 mb-4">
                  Accurate Vedic calculations with local horizon corrections for USA, Canada, UK, Europe, Middle East, and Australia.
                </p>
              </section>
            </div>';
        }
        // 5. Full Year Calendar: /hindu-calendar-2027
        elseif ($cleanPath === '/hindu-calendar-2027' || $cleanPath === '/hindu-calendar') {
            $mCards = '';
            foreach (self::$MONTH_LIST as $idx => $mSlug) {
                $mDisp = self::$MONTHS[$mSlug];
                $mFests = CalendarData::getFestivalsForMonth(2027, $idx + 1);
                $fPreview = !empty($mFests) ? implode(', ', array_slice(array_map(fn($f) => $f['name'], $mFests), 0, 3)) : 'Ekadashi, Purnima, Amavasya';
                $mCards .= '<a href="/hindu-calendar-2027/' . $mSlug . '" class="p-4 bg-white rounded-2xl border border-stone-200 hover:border-[#9A3412] block no-underline"><div class="font-bold text-stone-900 font-serif">' . htmlspecialchars($mDisp) . ' 2027</div><div class="text-xs text-stone-600 mt-1">' . htmlspecialchars($fPreview) . '</div></a>';
            }
            $bodyHtml = '<div class="space-y-8">' . self::renderBreadcrumbs($meta['breadcrumbs'] ?? [])
                . '<div class="p-6 sm:p-8 bg-gradient-to-r from-[#FAF1EC] via-[#F5ECE5] to-[#FAF1EC] rounded-3xl border border-[#E8DCD4]"><h1 class="text-2xl sm:text-4xl font-bold text-stone-900 font-serif">' . htmlspecialchars($meta['h1']) . '</h1><p class="text-xs sm:text-sm text-stone-600 mt-2">' . htmlspecialchars($meta['description']) . '</p></div>'
                . '<section><h2 class="text-xl font-bold font-serif text-stone-900 mb-4">All 12 Months of Hindu Calendar 2027</h2><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">' . $mCards . '</div></section></div>';
        }
        // 6. Ekadashi 2027
        elseif ($cleanPath === '/ekadashi' || $cleanPath === '/ekadashi/2027') {
            $bodyHtml = self::renderEkadashiList(2027);
        }
        // 7. Purnima 2027
        elseif ($cleanPath === '/purnima' || $cleanPath === '/purnima/2027') {
            $bodyHtml = self::renderPurnimaList(2027);
        }
        // 8. Amavasya 2027
        elseif ($cleanPath === '/amavasya' || $cleanPath === '/amavasya/2027') {
            $bodyHtml = self::renderAmavasyaList(2027);
        }
        // 9. Festivals Hub
        elseif ($cleanPath === '/festivals' || $cleanPath === '/festivals/2027') {
            $bodyHtml = self::renderFestivalsHub(2027);
        }
        // 10. Individual Festival Page: /festivals/:slug
        elseif (preg_match('#^/festivals/([a-z0-9-]+)$#i', $cleanPath, $fm)) {
            $fest = CalendarData::getFestivalBySlug(strtolower($fm[1]));
            if ($fest) {
                $relatedLinks = '';
                foreach (array_slice(CalendarData::$FESTIVALS_2027, 0, 8) as $rf) {
                    if ($rf['slug'] !== $fest['slug']) {
                        $relatedLinks .= '<a href="/festivals/' . htmlspecialchars($rf['slug']) . '" class="px-3 py-1.5 rounded-xl bg-white border border-stone-200 text-xs font-semibold text-stone-800 hover:text-[#9A3412] no-underline">' . htmlspecialchars($rf['name']) . ' (' . htmlspecialchars($rf['date2027']) . ')</a>';
                    }
                }
                $bodyHtml = '<div class="space-y-6">' . self::renderBreadcrumbs($meta['breadcrumbs'] ?? [])
                    . '<div class="p-6 sm:p-8 bg-gradient-to-r from-[#FAF1EC] via-[#F5ECE5] to-[#FAF1EC] rounded-3xl border border-[#E8DCD4]"><span class="text-xs font-bold uppercase tracking-wider text-[#9A3412]">' . htmlspecialchars($fest['category'] ?? 'Major Festival') . ' · ' . htmlspecialchars($fest['deity'] ?? 'Vedic Tradition') . '</span><h1 class="text-2xl sm:text-4xl font-bold text-stone-900 font-serif mt-1">' . htmlspecialchars($meta['h1']) . '</h1><p class="text-xs sm:text-sm text-stone-600 mt-2 leading-relaxed">' . htmlspecialchars($fest['summary'] ?? '') . '</p></div>'
                    . '<div class="grid grid-cols-1 md:grid-cols-3 gap-4"><div class="p-5 bg-white rounded-2xl border border-stone-200"><div class="text-xs text-stone-500 font-bold uppercase">2027 Date</div><div class="text-lg font-bold text-stone-900 mt-1">' . htmlspecialchars($fest['date2027']) . ' (' . htmlspecialchars($fest['dayOfWeek2027']) . ')</div></div><div class="p-5 bg-white rounded-2xl border border-stone-200"><div class="text-xs text-stone-500 font-bold uppercase">Hindu Tithi</div><div class="text-lg font-bold text-stone-900 mt-1">' . htmlspecialchars($fest['tithiText'] ?? '') . '</div></div><div class="p-5 bg-white rounded-2xl border border-stone-200"><div class="text-xs text-stone-500 font-bold uppercase">Shubh Puja Muhurat</div><div class="text-base font-bold text-[#9A3412] mt-1">' . htmlspecialchars($fest['shubhMuhurat'] ?? 'Auspicious throughout the day') . '</div></div></div>'
                    . '<div class="p-6 bg-white rounded-3xl border border-stone-200"><h2 class="text-lg font-bold font-serif text-stone-900 mb-3">Related Hindu Festivals 2027</h2><div class="flex flex-wrap gap-2">' . $relatedLinks . '</div></div></div>';
            }
        }
        // 11. Muhurat Hub & Single Muhurat
        elseif ($cleanPath === '/muhurat' || preg_match('#^/([a-z0-9-]+-muhurat-2027)$#i', $cleanPath, $mm)) {
            $mSlug = isset($mm[1]) ? strtolower($mm[1]) : '';
            $muh = $mSlug ? CalendarData::getMuhuratBySlug($mSlug) : null;
            if ($muh) {
                $rows = '';
                foreach ($muh['dates2027'] ?? [] as $dRow) {
                    $rows .= '<tr class="border-b border-stone-200"><td class="py-3 px-4 font-bold text-stone-900">' . htmlspecialchars($dRow['date'] ?? '') . '</td><td class="py-3 px-4 text-xs text-stone-700">' . htmlspecialchars($dRow['day'] ?? '') . '</td><td class="py-3 px-4 text-xs font-semibold text-[#9A3412]">' . htmlspecialchars($dRow['timeWindow'] ?? ($dRow['timing'] ?? '')) . '</td><td class="py-3 px-4 text-xs text-stone-600">' . htmlspecialchars($dRow['nakshatra'] ?? '') . '</td></tr>';
                }
                $bodyHtml = '<div class="space-y-6">' . self::renderBreadcrumbs($meta['breadcrumbs'] ?? [])
                    . '<div class="p-6 sm:p-8 bg-gradient-to-r from-[#FAF1EC] via-[#F5ECE5] to-[#FAF1EC] rounded-3xl border border-[#E8DCD4]"><h1 class="text-2xl sm:text-4xl font-bold text-stone-900 font-serif">' . htmlspecialchars($meta['h1']) . '</h1><p class="text-xs sm:text-sm text-stone-600 mt-2">' . htmlspecialchars($muh['description'] ?? $meta['description']) . '</p></div>'
                    . '<div class="bg-white rounded-3xl border border-stone-200 overflow-hidden"><table class="w-full text-left border-collapse"><thead><tr class="bg-stone-100 text-xs font-bold text-stone-700"><th class="py-3 px-4">Date</th><th class="py-3 px-4">Day</th><th class="py-3 px-4">Muhurat Window</th><th class="py-3 px-4">Nakshatra</th></tr></thead><tbody>' . $rows . '</tbody></table></div></div>';
            } else {
                $cards = '';
                foreach (CalendarData::$MUHURATS_2027 as $mItem) {
                    $cards .= '<a href="/' . htmlspecialchars($mItem['slug']) . '" class="p-5 bg-white rounded-2xl border border-stone-200 hover:border-[#9A3412] block no-underline"><h2 class="text-base font-bold font-serif text-stone-900">' . htmlspecialchars($mItem['title']) . '</h2><p class="text-xs text-stone-600 mt-1">' . htmlspecialchars($mItem['description'] ?? '') . '</p></a>';
                }
                $bodyHtml = '<div class="space-y-6">' . self::renderBreadcrumbs($meta['breadcrumbs'] ?? [])
                    . '<div class="p-6 sm:p-8 bg-gradient-to-r from-[#FAF1EC] via-[#F5ECE5] to-[#FAF1EC] rounded-3xl border border-[#E8DCD4]"><h1 class="text-2xl sm:text-4xl font-bold text-stone-900 font-serif">' . htmlspecialchars($meta['h1']) . '</h1><p class="text-xs sm:text-sm text-stone-600 mt-2">' . htmlspecialchars($meta['description']) . '</p></div>'
                    . '<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">' . $cards . '</div></div>';
            }
        }
        // 12. Vrat Hub & Individual Vrats
        elseif ($cleanPath === '/vrat' || preg_match('#^/vrat/([a-z0-9-]+)$#i', $cleanPath, $vm)) {
            $vSlug = isset($vm[1]) ? strtolower($vm[1]) : '';
            $ek = $vSlug ? CalendarData::getEkadashiBySlug($vSlug) : null;
            $deityVrats = [
                'sankashti-chaturthi' => 'Sankashti Chaturthi 2027',
                'vinayaka-chaturthi' => 'Vinayaka Chaturthi 2027',
                'pradosham-dates' => 'Pradosh Vrat 2027',
                'dwadashi-mahadwadashi' => 'Dwadashi & Mahadwadashi 2027',
                'masik-shivaratri-sawan-somwar' => 'Masik Shivaratri & Sawan Somwar 2027',
                'satyanarayan-dvatrinshi-purnima' => 'Satyanarayan Puja & Purnima Vrat 2027',
                'skanda-sashti-karthigai' => 'Skanda Sashti & Karthigai 2027',
                'kalashtami-days' => 'Kalashtami 2027',
                'durgashtami-days' => 'Masik Durgashtami 2027'
            ];
            if ($ek) {
                $otherEkLinks = '';
                foreach (CalendarData::$EKADASHI_2027 as $eItem) {
                    $otherEkLinks .= '<a href="/vrat/' . htmlspecialchars($eItem['slug']) . '" class="px-3 py-1.5 bg-white rounded-xl border border-stone-200 hover:border-[#9A3412] text-xs font-semibold text-stone-800 no-underline">' . htmlspecialchars($eItem['name']) . ' (' . htmlspecialchars($eItem['date2027']) . ')</a>';
                }
                $bodyHtml = '<div class="space-y-6">' . self::renderBreadcrumbs($meta['breadcrumbs'] ?? [])
                    . '<div class="p-6 sm:p-8 bg-gradient-to-r from-[#FAF1EC] via-[#F5ECE5] to-[#FAF1EC] rounded-3xl border border-[#E8DCD4]"><h1 class="text-2xl sm:text-4xl font-bold text-stone-900 font-serif">' . htmlspecialchars($meta['h1']) . '</h1><p class="text-xs sm:text-sm text-stone-600 mt-2 leading-relaxed">' . htmlspecialchars($ek['significance'] ?? $meta['description']) . '</p></div>'
                    . '<div class="grid grid-cols-1 md:grid-cols-3 gap-4"><div class="p-5 bg-white rounded-2xl border border-stone-200"><div class="text-xs text-stone-500 font-bold uppercase">2027 Fasting Date</div><div class="text-lg font-bold text-stone-900 mt-1">' . htmlspecialchars($ek['date2027']) . ' (' . htmlspecialchars($ek['dayOfWeek2027']) . ')</div></div><div class="p-5 bg-white rounded-2xl border border-stone-200"><div class="text-xs text-stone-500 font-bold uppercase">Paksha &amp; Hindu Month</div><div class="text-lg font-bold text-stone-900 mt-1">' . htmlspecialchars($ek['hinduMonth'] . ' ' . $ek['paksha']) . ' Paksha</div></div><div class="p-5 bg-white rounded-2xl border border-stone-200"><div class="text-xs text-stone-500 font-bold uppercase">Dwadashi Parana Window</div><div class="text-base font-bold text-emerald-800 mt-1">' . htmlspecialchars($ek['paranaTime']) . '</div></div></div>'
                    . '<div class="p-6 bg-white rounded-3xl border border-stone-200 space-y-3"><h2 class="text-lg font-bold font-serif text-stone-900">Vedic Ekadashi Fasting Rules &amp; Parana Vidhi</h2><p class="text-xs sm:text-sm text-stone-700 leading-relaxed">According to classical Dharma Shastras and Narada Purana, Ekadashi Vrat begins from Dashami sunset when the devotee consumes a single sattvic meal and abstains from grains, beans, and pulses on Ekadashi Tithi. The fast must be broken (Parana) on Dwadashi morning after sunrise within the auspicious Parana window (' . htmlspecialchars($ek['paranaTime']) . ') while avoiding Hari Vasara (the first quarter of Dwadashi).</p></div>'
                    . '<div class="p-6 bg-white rounded-3xl border border-stone-200"><h2 class="text-lg font-bold font-serif text-stone-900 mb-3">All 24 Ekadashi Vrats in 2027</h2><div class="flex flex-wrap gap-2">' . $otherEkLinks . '</div></div></div>';
            } else {
                $ekLinks = '';
                foreach (CalendarData::$EKADASHI_2027 as $eItem) {
                    $ekLinks .= '<a href="/vrat/' . htmlspecialchars($eItem['slug']) . '" class="p-3 bg-white rounded-xl border border-stone-200 hover:border-[#9A3412] text-xs font-semibold text-stone-800 no-underline block">' . htmlspecialchars($eItem['name']) . ' · ' . htmlspecialchars($eItem['date2027']) . ' (Parana: ' . htmlspecialchars($eItem['paranaTime']) . ')</a>';
                }
                $dLinks = '';
                foreach ($deityVrats as $ds => $dn) {
                    $dLinks .= '<a href="/vrat/' . $ds . '" class="px-3 py-2 bg-amber-50 border border-amber-200 rounded-xl text-xs font-bold text-[#9A3412] no-underline">' . htmlspecialchars($dn) . '</a>';
                }
                $bodyHtml = '<div class="space-y-6">' . self::renderBreadcrumbs($meta['breadcrumbs'] ?? [])
                    . '<div class="p-6 sm:p-8 bg-gradient-to-r from-[#FAF1EC] via-[#F5ECE5] to-[#FAF1EC] rounded-3xl border border-[#E8DCD4]"><h1 class="text-2xl sm:text-4xl font-bold text-stone-900 font-serif">' . htmlspecialchars($meta['h1']) . '</h1><p class="text-xs sm:text-sm text-stone-600 mt-2 leading-relaxed">' . htmlspecialchars($meta['description']) . ' Explore monthly Vedic observance dates, Tithi transition timings, puja vidhi, and Parana rules verified by Surya Siddhanta calculations.</p></div>'
                    . '<section class="p-6 bg-white rounded-3xl border border-stone-200"><h2 class="text-lg font-bold font-serif text-stone-900 mb-3">Monthly Sacred Deity Vrats 2027</h2><div class="flex flex-wrap gap-2">' . $dLinks . '</div></section>'
                    . '<section class="p-6 bg-white rounded-3xl border border-stone-200"><h2 class="text-lg font-bold font-serif text-stone-900 mb-3">All 24 Ekadashi Vrats &amp; Parana Schedule 2027</h2><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">' . $ekLinks . '</div></section></div>';
            }
        }
        // 13. Today / Panchang / City Panchang / Choghadiya
        elseif ($cleanPath === '/today' || $cleanPath === '/panchang' || $cleanPath === '/choghadiya' || preg_match('#^/(panchang|choghadiya)/([a-z0-9-]+)$#i', $cleanPath, $pm)) {
            $isChoghadiyaRoute = ($cleanPath === '/choghadiya' || (isset($pm[1]) && strtolower($pm[1]) === 'choghadiya'));
            $cityId = isset($pm[2]) ? strtolower($pm[2]) : 'delhi';
            $cityObj = CalendarData::getCityById($cityId) ?? (self::$CITIES[$cityId] ?? CalendarData::getCityById('delhi'));
            $resolvedId = $cityObj['id'] ?? $cityId;
            $pData = PanchangCalculator::calculate(new DateTime('now', new DateTimeZone('Asia/Kolkata')), $resolvedId);
            $cityName = $cityObj['name'] ?? 'New Delhi';
            $cityState = $cityObj['state'] ?? 'Delhi';
            $cityCountry = $cityObj['country'] ?? 'India';
            $cityLat = $cityObj['lat'] ?? '28.6139';
            $cityLng = $cityObj['lng'] ?? '77.2090';
            $cityTz = $cityObj['timezone'] ?? 'Asia/Kolkata';

            $cityLinks = '';
            foreach (array_slice(CalendarData::$CITIES, 0, 32) as $cItem) {
                $cid = $cItem['id'] ?? '';
                $linkPrefix = $isChoghadiyaRoute ? '/choghadiya/' : '/panchang/';
                $linkSuffix = $isChoghadiyaRoute ? ' Choghadiya' : ' Panchang';
                $cityLinks .= '<a href="' . $linkPrefix . htmlspecialchars($cid) . '" class="px-3 py-1.5 rounded-xl bg-white border border-stone-200 text-xs font-semibold text-stone-800 no-underline hover:text-[#9A3412]">' . htmlspecialchars($cItem['name']) . $linkSuffix . '</a>';
            }

            $crossLinkHref = $isChoghadiyaRoute ? "/panchang/{$resolvedId}" : "/choghadiya/{$resolvedId}";
            $crossLinkText = $isChoghadiyaRoute ? "View Today's Panchang in {$cityName} →" : "View Day & Night Choghadiya in {$cityName} →";

            $bodyHtml = '<div class="space-y-6">' . self::renderBreadcrumbs($meta['breadcrumbs'] ?? [])
                . '<div class="p-6 sm:p-8 bg-gradient-to-r from-[#FAF1EC] via-[#F5ECE5] to-[#FAF1EC] rounded-3xl border border-[#E8DCD4]">'
                . '<span class="text-xs font-bold uppercase tracking-wider text-[#9A3412]">Topocentric Coordinates: ' . htmlspecialchars((string)$cityLat) . '° N, ' . htmlspecialchars((string)$cityLng) . '° E · Timezone: ' . htmlspecialchars($cityTz) . '</span>'
                . '<h1 class="text-2xl sm:text-4xl font-bold text-stone-900 font-serif mt-1">' . htmlspecialchars($meta['h1']) . '</h1>'
                . '<p class="text-xs sm:text-sm text-stone-600 mt-2 leading-relaxed">' . htmlspecialchars($meta['description']) . ' Computed for ' . htmlspecialchars("{$cityName}, {$cityState}, {$cityCountry}") . ' using Drik Ganita and Surya Siddhanta solar-lunar algorithms.</p>'
                . '<div class="mt-4"><a href="' . htmlspecialchars($crossLinkHref) . '" class="inline-flex items-center px-4 py-2 rounded-xl bg-[#9A3412] text-white text-xs font-bold no-underline">' . htmlspecialchars($crossLinkText) . '</a></div>'
                . '</div>'
                . '<div class="grid grid-cols-2 sm:grid-cols-4 gap-4">'
                . '<div class="p-4 bg-white rounded-2xl border border-stone-200"><div class="text-xs text-stone-500 font-bold uppercase">Lunar Tithi &amp; Paksha</div><div class="text-base font-bold text-stone-900 mt-1">' . htmlspecialchars($pData['tithi']['paksha'] . ' Paksha ' . $pData['tithi']['name']) . '</div></div>'
                . '<div class="p-4 bg-white rounded-2xl border border-stone-200"><div class="text-xs text-stone-500 font-bold uppercase">Nakshatra &amp; Yoga</div><div class="text-base font-bold text-stone-900 mt-1">' . htmlspecialchars($pData['nakshatra'] . ' · ' . $pData['yoga']) . '</div></div>'
                . '<div class="p-4 bg-white rounded-2xl border border-stone-200"><div class="text-xs text-stone-500 font-bold uppercase">Local Sunrise / Sunset</div><div class="text-base font-bold text-stone-900 mt-1">' . htmlspecialchars($pData['sunrise'] . ' / ' . $pData['sunset']) . '</div></div>'
                . '<div class="p-4 bg-white rounded-2xl border border-stone-200"><div class="text-xs text-stone-500 font-bold uppercase">Rahu Kaal &amp; Abhijit</div><div class="text-sm font-bold text-[#9A3412] mt-1">Rahu: ' . htmlspecialchars($pData['rahuKaal']) . '<br><span class="text-emerald-800">Abhijit: ' . htmlspecialchars($pData['abhijitMuhurat']) . '</span></div></div>'
                . '</div>'
                . '<div class="p-6 bg-white rounded-3xl border border-stone-200 space-y-3"><h2 class="text-lg font-bold font-serif text-stone-900">Panchang &amp; Choghadiya Astronomical Summary for ' . htmlspecialchars($cityName) . '</h2><p class="text-xs sm:text-sm text-stone-700 leading-relaxed">In ' . htmlspecialchars($cityName) . ' (' . htmlspecialchars($cityState . ', ' . $cityCountry) . '), today\'s Vedic Panchang marks ' . htmlspecialchars($pData['tithi']['paksha'] . ' Paksha ' . $pData['tithi']['name']) . ' Tithi under ' . htmlspecialchars($pData['nakshatra']) . ' Nakshatra, ' . htmlspecialchars($pData['yoga']) . ' Yoga, and ' . htmlspecialchars($pData['karana']) . ' Karana in Vikram Samvat ' . htmlspecialchars((string)$pData['samvat']['vikram']) . ' (Shaka Samvat ' . htmlspecialchars((string)$pData['samvat']['shaka']) . '). Local sunrise occurs at ' . htmlspecialchars($pData['sunrise']) . ' and sunset at ' . htmlspecialchars($pData['sunset']) . '. Devotees and families in ' . htmlspecialchars($cityName) . ' should avoid initiating new auspicious ventures during Rahu Kaal (' . htmlspecialchars($pData['rahuKaal']) . ') and prefer Abhijit Muhurat (' . htmlspecialchars($pData['abhijitMuhurat']) . ') or Amrit, Shubh, and Labh Choghadiya divisions.</p></div>'
                . '<div class="p-6 bg-white rounded-3xl border border-stone-200"><h2 class="text-lg font-bold font-serif text-stone-900 mb-3">Explore City Panchang &amp; Choghadiya Directory</h2><div class="flex flex-wrap gap-2">' . $cityLinks . '<a href="/cities" class="px-3 py-1.5 rounded-xl bg-amber-100 text-[#9A3412] text-xs font-bold no-underline">Browse All 239 Cities →</a></div></div></div>';
        }
        // 14. Cities Directory (All 239 Cities)
        elseif ($cleanPath === '/cities' || $cleanPath === '/city-directory') {
            $cityCards = '';
            foreach (CalendarData::$CITIES as $cObj) {
                $cid = $cObj['id'] ?? '';
                if (!$cid) continue;
                $cityCards .= '<div class="p-4 bg-white rounded-2xl border border-stone-200"><div class="font-bold text-stone-900 font-serif">' . htmlspecialchars($cObj['name']) . '</div><div class="text-xs text-stone-500 mb-2">' . htmlspecialchars(($cObj['state'] ?? '') . ', ' . ($cObj['country'] ?? '')) . '</div><div class="flex gap-2 text-xs"><a href="/panchang/' . htmlspecialchars($cid) . '" class="text-[#9A3412] font-bold no-underline hover:underline">' . htmlspecialchars($cObj['name']) . ' Panchang</a><span>·</span><a href="/choghadiya/' . htmlspecialchars($cid) . '" class="text-stone-700 font-semibold no-underline hover:underline">Choghadiya</a></div></div>';
            }
            $bodyHtml = '<div class="space-y-6">' . self::renderBreadcrumbs($meta['breadcrumbs'] ?? [])
                . '<div class="p-6 sm:p-8 bg-gradient-to-r from-[#FAF1EC] via-[#F5ECE5] to-[#FAF1EC] rounded-3xl border border-[#E8DCD4]"><h1 class="text-2xl sm:text-4xl font-bold text-stone-900 font-serif">' . htmlspecialchars($meta['h1']) . '</h1><p class="text-xs sm:text-sm text-stone-600 mt-2">' . htmlspecialchars($meta['description']) . '</p></div>'
                . '<div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">' . $cityCards . '</div></div>';
        }
        // 15. Temples Directory
        elseif ($cleanPath === '/temples') {
            $bodyHtml = self::renderTemplesDirectory();
        }
        // 16. Single Temple Details Page
        elseif (preg_match('#^/temples/([a-z0-9-]+)$#i', $cleanPath, $m)) {
            $bodyHtml = self::renderSingleTemple(strtolower($m[1]));
        }
        // 17. Articles Hub: /articles
        elseif ($cleanPath === '/articles') {
            $artCards = '';
            foreach (CalendarData::$ARTICLES_DATA ?? [] as $a) {
                $pubDate = $a['publishedDate'] ?? '2026-10-15';
                $artCards .= '<article class="p-6 bg-white rounded-2xl border border-stone-200"><div class="text-xs font-bold text-[#9A3412] uppercase">' . htmlspecialchars($a['category'] ?? 'Vedic Guide') . ' · <time datetime="' . htmlspecialchars($pubDate) . '">' . htmlspecialchars($pubDate) . '</time></div><h2 class="text-lg font-bold font-serif text-stone-900 mt-1"><a href="/articles/' . htmlspecialchars($a['slug']) . '" class="text-stone-900 hover:text-[#9A3412] no-underline">' . htmlspecialchars($a['title']) . '</a></h2><p class="text-xs text-stone-600 mt-2 leading-relaxed">' . htmlspecialchars($a['excerpt'] ?? '') . '</p></article>';
            }
            $bodyHtml = '<div class="space-y-6">' . self::renderBreadcrumbs($meta['breadcrumbs'] ?? [])
                . '<div class="p-6 sm:p-8 bg-gradient-to-r from-[#FAF1EC] via-[#F5ECE5] to-[#FAF1EC] rounded-3xl border border-[#E8DCD4]"><h1 class="text-2xl sm:text-4xl font-bold text-stone-900 font-serif">' . htmlspecialchars($meta['h1']) . '</h1><p class="text-xs sm:text-sm text-stone-600 mt-2">' . htmlspecialchars($meta['description']) . '</p></div>'
                . '<div class="grid grid-cols-1 md:grid-cols-2 gap-4">' . $artCards . '</div></div>';
        }
        // 18. Articles Details Page: /articles/:slug
        elseif (preg_match('#^/articles/([a-z0-9-]+)$#i', $cleanPath, $m)) {
            $art = CalendarData::getArticleBySlug(strtolower($m[1]));
            if ($art) {
                $breadcrumbsHtml = self::renderBreadcrumbs([
                    ['name' => 'Home', 'url' => '/'],
                    ['name' => 'Articles', 'url' => '/articles'],
                    ['name' => $art['title'], 'url' => '/articles/' . $art['slug']]
                ]);
                $paragraphs = '';
                if (!empty($art['content'])) {
                    foreach ($art['content'] as $p) {
                        $paragraphs .= '<p class="text-stone-700 leading-relaxed text-sm sm:text-base mb-4">' . htmlspecialchars($p) . '</p>';
                    }
                }
                $pubDate = $art['publishedDate'] ?? '2026-10-15';
                $otherArtLinks = '';
                foreach (CalendarData::$ARTICLES_DATA ?? [] as $oa) {
                    if ($oa['slug'] !== $art['slug']) {
                        $otherArtLinks .= '<a href="/articles/' . htmlspecialchars($oa['slug']) . '" class="px-3 py-1.5 rounded-xl bg-stone-50 border border-stone-200 text-xs font-semibold text-stone-800 hover:text-[#9A3412] no-underline">' . htmlspecialchars($oa['title']) . '</a>';
                    }
                }
                $bodyHtml = '
                <div class="space-y-6">
                  ' . $breadcrumbsHtml . '
                  <div class="p-6 sm:p-10 bg-gradient-to-r from-[#FAF1EC] via-[#F5ECE5] to-[#FAF1EC] rounded-3xl border border-[#E8DCD4]">
                    <div class="text-xs font-mono font-bold text-[#9A3412] uppercase tracking-wider mb-2">' . htmlspecialchars($art['category'] ?? 'Vedic Astronomy') . ' · ' . htmlspecialchars($art['readTime'] ?? '5 min read') . ' · Published <time datetime="' . htmlspecialchars($pubDate) . '">' . htmlspecialchars($pubDate) . '</time> · By NewsDarshan Astronomical &amp; Editorial Desk</div>
                    <h1 class="text-2xl sm:text-4xl font-extrabold text-stone-900 font-serif leading-tight">' . htmlspecialchars($art['title']) . '</h1>
                    <p class="text-xs sm:text-sm text-stone-600 mt-3 leading-relaxed">' . htmlspecialchars($art['excerpt'] ?? '') . '</p>
                  </div>
                  <div class="bg-white p-6 sm:p-10 rounded-3xl border border-stone-200/90 shadow-xs space-y-4">
                    ' . $paragraphs . '
                  </div>
                  <div class="p-6 bg-white rounded-3xl border border-stone-200"><h2 class="text-lg font-bold font-serif text-stone-900 mb-3">More Vedic Astronomy &amp; Panchang Research Articles</h2><div class="flex flex-wrap gap-2">' . $otherArtLinks . '</div></div>
                </div>';
            }
        }
        // 19. Rashifal Hub & Details Page
        elseif ($cleanPath === '/rashifal') {
            $rCards = '';
            foreach (CalendarData::$RASHIFAL_DATA ?? [] as $r) {
                $rCards .= '<a href="/rashifal/' . htmlspecialchars($r['rashiId']) . '-rashi" class="p-4 bg-white rounded-2xl border border-stone-200 hover:border-[#9A3412] block no-underline"><div class="font-bold text-stone-900 font-serif">' . htmlspecialchars($r['name']) . ' (' . htmlspecialchars($r['westernSign'] ?? '') . ')</div><p class="text-xs text-stone-600 mt-1">' . htmlspecialchars($r['dailyPrediction']['general'] ?? '') . '</p></a>';
            }
            $bodyHtml = '<div class="space-y-6">' . self::renderBreadcrumbs($meta['breadcrumbs'] ?? [])
                . '<div class="p-6 sm:p-8 bg-gradient-to-r from-[#FAF1EC] via-[#F5ECE5] to-[#FAF1EC] rounded-3xl border border-[#E8DCD4]"><h1 class="text-2xl sm:text-4xl font-bold text-stone-900 font-serif">' . htmlspecialchars($meta['h1']) . '</h1><p class="text-xs sm:text-sm text-stone-600 mt-2">' . htmlspecialchars($meta['description']) . '</p></div>'
                . '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">' . $rCards . '</div></div>';
        }
        elseif (preg_match('#^/rashifal/([a-z0-9-]+)$#i', $cleanPath, $m)) {
            $rashi = CalendarData::getRashiById(strtolower($m[1]));
            if ($rashi) {
                $breadcrumbsHtml = self::renderBreadcrumbs([
                    ['name' => 'Home', 'url' => '/'],
                    ['name' => 'Daily Rashifal', 'url' => '/rashifal'],
                    ['name' => $rashi['name'], 'url' => '/rashifal/' . $rashi['rashiId'] . '-rashi']
                ]);
                $bodyHtml = '
                <div class="space-y-6">
                  ' . $breadcrumbsHtml . '
                  <div class="p-6 sm:p-10 bg-gradient-to-r from-[#FAF1EC] via-[#F5ECE5] to-[#FAF1EC] rounded-3xl border border-[#E8DCD4]">
                    <span class="text-xs font-bold uppercase tracking-wider text-[#9A3412]">' . htmlspecialchars($rashi['element'] ?? 'Vedic Element') . ' · Ruling Planet: ' . htmlspecialchars($rashi['ruler'] ?? 'Surya') . '</span>
                    <h1 class="text-2xl sm:text-4xl font-extrabold text-stone-900 font-serif mt-1">' . htmlspecialchars($rashi['name']) . ' (' . htmlspecialchars($rashi['nameHi'] ?? '') . ') – Daily Rashifal</h1>
                    <p class="text-xs sm:text-sm text-stone-600 mt-3 leading-relaxed">' . htmlspecialchars($rashi['dailyPrediction']['general'] ?? '') . '</p>
                  </div>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div class="p-6 bg-white rounded-3xl border border-stone-200 shadow-xs">
                      <h2 class="text-base font-bold font-serif text-stone-900 mb-2">Career &amp; Business Outlook</h2>
                      <p class="text-xs sm:text-sm text-stone-700 leading-relaxed">' . htmlspecialchars($rashi['dailyPrediction']['career'] ?? '') . '</p>
                    </div>
                    <div class="p-6 bg-white rounded-3xl border border-stone-200 shadow-xs">
                      <h2 class="text-base font-bold font-serif text-stone-900 mb-2">Love &amp; Family Harmony</h2>
                      <p class="text-xs sm:text-sm text-stone-700 leading-relaxed">' . htmlspecialchars($rashi['dailyPrediction']['love'] ?? '') . '</p>
                    </div>
                    <div class="p-6 bg-white rounded-3xl border border-stone-200 shadow-xs">
                      <h2 class="text-base font-bold font-serif text-stone-900 mb-2">Health &amp; Energy Wellness</h2>
                      <p class="text-xs sm:text-sm text-stone-700 leading-relaxed">' . htmlspecialchars($rashi['dailyPrediction']['health'] ?? '') . '</p>
                    </div>
                    <div class="p-6 bg-white rounded-3xl border border-stone-200 shadow-xs">
                      <h2 class="text-base font-bold font-serif text-stone-900 mb-2">Lucky Colors &amp; Auspicious Numbers</h2>
                      <div class="text-xs text-stone-700 space-y-1.5">
                        <div><strong>Lucky Color:</strong> ' . htmlspecialchars($rashi['dailyPrediction']['luckyColor'] ?? '') . '</div>
                        <div><strong>Lucky Number:</strong> ' . htmlspecialchars($rashi['dailyPrediction']['luckyNumber'] ?? '') . '</div>
                        <div><strong>Auspicious Time Window:</strong> ' . htmlspecialchars($rashi['dailyPrediction']['luckyTime'] ?? '') . '</div>
                      </div>
                    </div>
                  </div>
                  <div class="p-6 bg-white rounded-3xl border border-stone-200 shadow-xs space-y-3">
                    <h2 class="text-lg font-bold font-serif text-stone-900">2027 Annual Vedic Astrological Guidance</h2>
                    <p class="text-xs sm:text-sm text-stone-700 leading-relaxed">' . htmlspecialchars($rashi['yearly2027Prediction'] ?? '') . '</p>
                  </div>
                </div>';
            }
        }
        // 20. Holidays 2027 & Bank Holidays 2027 (Distinct SSR Tables with Type-Safe Array/String Handling)
        elseif ($cleanPath === '/holidays/2027' || $cleanPath === '/bank-holidays/2027' || preg_match('#^/(bank-)?holidays/2027/([a-z-]+)$#i', $cleanPath)) {
            $isBank = (strpos($cleanPath, '/bank-holidays/2027') === 0);
            $dataset = $isBank ? (CalendarData::$BANK_HOLIDAYS_2027 ?? []) : (CalendarData::$HOLIDAYS_2027 ?? []);
            if (!is_array($dataset)) {
                $dataset = [];
            }
            $rows = '';
            foreach ($dataset as $hItem) {
                if (!is_array($hItem)) {
                    continue;
                }
                $rawDate = $hItem['date'] ?? ($hItem['date2027'] ?? '');
                $rawDay = $hItem['dayOfWeek'] ?? ($hItem['dayOfWeek2027'] ?? '');
                $rawName = $hItem['name'] ?? '';
                $rawType = $isBank
                    ? ($hItem['category'] ?? ($hItem['type'] ?? 'Negotiable Instruments Act'))
                    : ($hItem['type'] ?? ($hItem['category'] ?? 'Public Holiday'));

                if ($isBank) {
                    $rawStates = $hItem['states'] ?? 'All Indian Banks (RBI NI Act)';
                    if (is_array($rawStates)) {
                        $statesStr = in_array('ALL', $rawStates, true)
                            ? 'All Indian Banks (Pan-India)'
                            : implode(', ', array_map('strval', $rawStates));
                    } else {
                        $statesStr = (string)$rawStates;
                    }
                    $statesCol = '<td class="py-3 px-4 text-xs text-stone-600">' . htmlspecialchars($statesStr, ENT_QUOTES, 'UTF-8') . '</td>';
                } else {
                    $rawDesc = $hItem['description'] ?? '';
                    $descStr = is_array($rawDesc) ? implode(', ', array_map('strval', $rawDesc)) : (string)$rawDesc;
                    $statesCol = '<td class="py-3 px-4 text-xs text-stone-600">' . htmlspecialchars($descStr, ENT_QUOTES, 'UTF-8') . '</td>';
                }

                $rows .= '<tr class="border-b border-stone-200">'
                    . '<td class="py-3 px-4 font-mono font-bold text-stone-900 text-xs">' . htmlspecialchars((string)$rawDate, ENT_QUOTES, 'UTF-8') . '</td>'
                    . '<td class="py-3 px-4 text-xs text-stone-600">' . htmlspecialchars((string)$rawDay, ENT_QUOTES, 'UTF-8') . '</td>'
                    . '<td class="py-3 px-4 font-bold text-stone-900 text-xs sm:text-sm">' . htmlspecialchars((string)$rawName, ENT_QUOTES, 'UTF-8') . '</td>'
                    . '<td class="py-3 px-4 text-xs font-semibold text-[#9A3412]">' . htmlspecialchars((string)$rawType, ENT_QUOTES, 'UTF-8') . '</td>'
                    . $statesCol
                    . '</tr>';
            }
            $crossUrl = $isBank ? '/holidays/2027' : '/bank-holidays/2027';
            $crossLabel = $isBank ? 'View Indian Public & Gazetted Holidays 2027 →' : 'View RBI State-Wise Bank Holidays 2027 →';
            $bodyHtml = '<div class="space-y-6">' . self::renderBreadcrumbs($meta['breadcrumbs'] ?? [])
                . '<div class="p-6 sm:p-8 bg-gradient-to-r from-[#FAF1EC] via-[#F5ECE5] to-[#FAF1EC] rounded-3xl border border-[#E8DCD4]"><h1 class="text-2xl sm:text-4xl font-bold text-stone-900 font-serif">' . htmlspecialchars((string)($meta['h1'] ?? 'Bank Holidays 2027'), ENT_QUOTES, 'UTF-8') . '</h1><p class="text-xs sm:text-sm text-stone-600 mt-2 leading-relaxed">' . htmlspecialchars((string)($meta['description'] ?? ''), ENT_QUOTES, 'UTF-8') . '</p><div class="mt-3"><a href="' . $crossUrl . '" class="text-xs font-bold text-[#9A3412] hover:underline no-underline">' . htmlspecialchars($crossLabel, ENT_QUOTES, 'UTF-8') . '</a></div></div>'
                . '<div class="bg-white rounded-3xl border border-stone-200 overflow-hidden"><table class="w-full text-left border-collapse"><thead><tr class="bg-stone-100 text-xs font-bold text-stone-700"><th class="py-3 px-4">2027 Date</th><th class="py-3 px-4">Day</th><th class="py-3 px-4">Holiday Name</th><th class="py-3 px-4">Category</th><th class="py-3 px-4">' . ($isBank ? 'Applicable States / RBI Circular' : 'Observance Details') . '</th></tr></thead><tbody>' . $rows . '</tbody></table></div></div>';
        }
        // 21. Master HTML Sitemap (Eliminates all orphan pages for crawlers)
        elseif ($cleanPath === '/sitemap') {
            $mLinks = implode('', array_map(fn($m) => '<a href="/hindu-calendar-2027/' . $m . '" class="text-xs text-[#9A3412] hover:underline no-underline">' . self::$MONTHS[$m] . ' 2027</a>', self::$MONTH_LIST));
            $regLinks = '';
            foreach (self::$REGIONAL_INFO as $rk => $ri) {
                $regLinks .= '<div class="mb-2"><a href="/' . $rk . '-calendar-2027" class="text-xs text-[#9A3412] font-bold hover:underline no-underline block">' . htmlspecialchars($ri['name']) . '</a><div class="flex flex-wrap gap-1.5 mt-1">';
                foreach (self::$MONTH_LIST as $rm) {
                    $regLinks .= '<a href="/' . $rk . '-calendar-2027/' . $rm . '" class="text-[11px] text-stone-600 hover:text-[#9A3412] no-underline">' . ucfirst($rm) . '</a>';
                }
                $regLinks .= '</div></div>';
            }
            $festLinks = implode('', array_map(fn($f) => '<a href="/festivals/' . htmlspecialchars($f['slug']) . '" class="text-xs text-stone-700 hover:text-[#9A3412] no-underline">' . htmlspecialchars($f['name']) . '</a>', CalendarData::$FESTIVALS_2027));
            $ekLinks = implode('', array_map(fn($e) => '<a href="/vrat/' . htmlspecialchars($e['slug']) . '" class="text-xs text-stone-700 hover:text-[#9A3412] no-underline">' . htmlspecialchars($e['name']) . '</a>', CalendarData::$EKADASHI_2027));
            $deityVratSlugs = ['sankashti-chaturthi' => 'Sankashti Chaturthi', 'vinayaka-chaturthi' => 'Vinayaka Chaturthi', 'pradosham-dates' => 'Pradosh Vrat', 'dwadashi-mahadwadashi' => 'Dwadashi & Mahadwadashi', 'masik-shivaratri-sawan-somwar' => 'Masik Shivaratri', 'satyanarayan-dvatrinshi-purnima' => 'Satyanarayan Puja', 'skanda-sashti-karthigai' => 'Skanda Sashti', 'kalashtami-days' => 'Kalashtami', 'durgashtami-days' => 'Masik Durgashtami'];
            $dvLinks = '';
            foreach ($deityVratSlugs as $dvs => $dvn) {
                $dvLinks .= '<a href="/vrat/' . $dvs . '" class="text-xs text-stone-700 hover:text-[#9A3412] no-underline">' . htmlspecialchars($dvn) . '</a>';
            }
            $muhLinks = implode('', array_map(fn($m) => '<a href="/' . htmlspecialchars($m['slug']) . '" class="text-xs text-stone-700 hover:text-[#9A3412] no-underline">' . htmlspecialchars($m['title']) . '</a>', CalendarData::$MUHURATS_2027));
            $tempLinks = implode('', array_map(fn($t) => '<a href="/temples/' . htmlspecialchars($t['id']) . '" class="text-xs text-stone-700 hover:text-[#9A3412] no-underline">' . htmlspecialchars($t['name']) . '</a>', CalendarData::$TEMPLES));
            $artLinks = implode('', array_map(fn($a) => '<a href="/articles/' . htmlspecialchars($a['slug']) . '" class="text-xs text-stone-700 hover:text-[#9A3412] no-underline">' . htmlspecialchars($a['title']) . '</a>', CalendarData::$ARTICLES_DATA));
            $rashiLinks = implode('', array_map(fn($r) => '<a href="/rashifal/' . htmlspecialchars($r['rashiId']) . '-rashi" class="text-xs text-stone-700 hover:text-[#9A3412] no-underline">' . htmlspecialchars($r['name']) . '</a>', CalendarData::$RASHIFAL_DATA));
            $citySitemapLinks = '';
            foreach (CalendarData::$CITIES as $cObj) {
                $cid = $cObj['id'] ?? '';
                if (!$cid) continue;
                $citySitemapLinks .= '<a href="/panchang/' . htmlspecialchars($cid) . '" class="text-[11px] text-stone-700 hover:text-[#9A3412] no-underline">' . htmlspecialchars($cObj['name']) . ' Panchang</a><a href="/choghadiya/' . htmlspecialchars($cid) . '" class="text-[11px] text-stone-500 hover:text-[#9A3412] no-underline">' . htmlspecialchars($cObj['name']) . ' Choghadiya</a>';
            }
            $bodyHtml = '<div class="space-y-6">' . self::renderBreadcrumbs($meta['breadcrumbs'] ?? [])
                . '<div class="p-6 sm:p-8 bg-gradient-to-r from-[#FAF1EC] via-[#F5ECE5] to-[#FAF1EC] rounded-3xl border border-[#E8DCD4]"><h1 class="text-2xl sm:text-4xl font-bold text-stone-900 font-serif">' . htmlspecialchars($meta['h1']) . '</h1><p class="text-xs sm:text-sm text-stone-600 mt-2">' . htmlspecialchars($meta['description']) . '</p></div>'
                . '<div class="grid grid-cols-1 md:grid-cols-2 gap-6">'
                . '<section class="p-5 bg-white rounded-2xl border border-stone-200"><h2 class="text-base font-bold font-serif mb-3">12 Months Hindu Calendar 2027</h2><div class="grid grid-cols-2 gap-2">' . $mLinks . '</div></section>'
                . '<section class="p-5 bg-white rounded-2xl border border-stone-200"><h2 class="text-base font-bold font-serif mb-3">11 Regional Calendars &amp; 132 Monthly Pages</h2><div class="space-y-2">' . $regLinks . '</div></section>'
                . '<section class="p-5 bg-white rounded-2xl border border-stone-200"><h2 class="text-base font-bold font-serif mb-3">Festivals 2027</h2><div class="grid grid-cols-2 gap-2">' . $festLinks . '</div></section>'
                . '<section class="p-5 bg-white rounded-2xl border border-stone-200"><h2 class="text-base font-bold font-serif mb-3">Ekadashi &amp; Monthly Deity Vrats 2027</h2><div class="grid grid-cols-2 gap-2">' . $ekLinks . $dvLinks . '</div></section>'
                . '<section class="p-5 bg-white rounded-2xl border border-stone-200"><h2 class="text-base font-bold font-serif mb-3">Muhurat &amp; Rashifal</h2><div class="grid grid-cols-2 gap-2">' . $muhLinks . $rashiLinks . '</div></section>'
                . '<section class="p-5 bg-white rounded-2xl border border-stone-200"><h2 class="text-base font-bold font-serif mb-3">Famous Hindu Temples</h2><div class="grid grid-cols-2 gap-2">' . $tempLinks . '</div></section>'
                . '<section class="p-5 bg-white rounded-2xl border border-stone-200 md:col-span-2"><h2 class="text-base font-bold font-serif mb-3">Vedic Articles, Calculators &amp; Directories</h2><div class="grid grid-cols-2 sm:grid-cols-4 gap-2">' . $artLinks . '<a href="/panchang" class="text-xs text-[#9A3412]">Daily Panchang</a><a href="/today" class="text-xs text-[#9A3412]">Today Panchang</a><a href="/choghadiya" class="text-xs text-[#9A3412]">Choghadiya</a><a href="/vrat" class="text-xs text-[#9A3412]">Vrat Calendar</a><a href="/ekadashi/2027" class="text-xs text-[#9A3412]">Ekadashi 2027</a><a href="/purnima/2027" class="text-xs text-[#9A3412]">Purnima 2027</a><a href="/amavasya/2027" class="text-xs text-[#9A3412]">Amavasya 2027</a><a href="/holidays/2027" class="text-xs text-[#9A3412]">Public Holidays 2027</a><a href="/bank-holidays/2027" class="text-xs text-[#9A3412]">Bank Holidays 2027</a><a href="/baby-names" class="text-xs text-[#9A3412]">Hindu Baby Names</a><a href="/cities" class="text-xs text-[#9A3412]">Cities Directory</a><a href="/tools" class="text-xs text-[#9A3412]">Astrology Tools Hub</a><a href="/kundli-milan" class="text-xs text-[#9A3412]">Kundli Milan</a><a href="/sade-sati" class="text-xs text-[#9A3412]">Shani Sade Sati</a><a href="/manglik-dosha" class="text-xs text-[#9A3412]">Manglik Dosha</a><a href="/date-converter" class="text-xs text-[#9A3412]">Hindu Date Converter</a><a href="/vedic-age-calculator" class="text-xs text-[#9A3412]">Vedic Age Calculator</a><a href="/moon-phase" class="text-xs text-[#9A3412]">Moon Phase Tracker</a><a href="/sun-visualization" class="text-xs text-[#9A3412]">Sun Solar Arc Tracker</a></div></section>'
                . '<section class="p-5 bg-white rounded-2xl border border-stone-200 md:col-span-2"><h2 class="text-base font-bold font-serif mb-3">All 239 City Panchang &amp; Choghadiya Pages</h2><div class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-1.5">' . $citySitemapLinks . '</div></section>'
                . '</div></div>';
        }
        // 22. Fallback for Tools, Baby Names, and EEAT Pages
        else {
            $breadcrumbsHtml = self::renderBreadcrumbs($meta['breadcrumbs'] ?? []);
            $h1Text = !empty($meta['h1']) ? $meta['h1'] : ($meta['title'] ?? 'NewsDarshan Vedic Calendar & Astronomy');
            $descText = !empty($meta['description']) ? $meta['description'] : 'Comprehensive Vedic Panchang and astrological insights.';
            $dateBadge = in_array($cleanPath, ['/editorial-policy', '/panchang-methodology', '/about'])
                ? ' · Last Verified <time datetime="2026-11-20">November 20, 2026</time>'
                : '';
            $bodyHtml = '
            <div class="space-y-8">
              ' . $breadcrumbsHtml . '
              <div class="p-6 sm:p-10 bg-gradient-to-r from-[#FAF1EC] via-[#F5ECE5] to-[#FAF1EC] rounded-3xl border border-[#E8DCD4]">
                <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/95 border border-amber-300 text-xs font-bold text-[#9A3412] mb-3 shadow-2xs">
                  <span>Surya Siddhanta Astronomical Precision' . $dateBadge . '</span>
                </div>
                <h1 class="text-2xl sm:text-4xl font-extrabold text-stone-900 font-serif leading-tight">' . htmlspecialchars($h1Text) . '</h1>
                <p class="text-xs sm:text-sm text-stone-600 mt-3 max-w-3xl leading-relaxed">' . htmlspecialchars($descText) . '</p>
              </div>
              <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div class="lg:col-span-2 p-6 sm:p-8 bg-white rounded-3xl border border-stone-200 shadow-xs space-y-4">
                  <h2 class="text-xl font-bold font-serif text-stone-900">Methodology &amp; Astronomical Overview</h2>
                  <p class="text-xs sm:text-sm text-stone-700 leading-relaxed">
                    NewsDarshan computes daily Tithi, Nakshatra, Yoga, Karana, sunrise, sunset, and auspicious Muhurat timings using classical Surya Siddhanta and Drigganita topocentric calculations adapted for local geographic coordinates across 239 Indian and global cities.
                  </p>
                  <p class="text-xs sm:text-sm text-stone-700 leading-relaxed">
                    Every calculation applies Lahiri Chitrapaksha Ayanamsa for sidereal solar and lunar longitudes (Nirayana positions), ensuring that Udaya Tithi (the lunar day prevailing at local sunrise), Pradosh Kaal, Nishita Kaal, Abhijit Muhurat, and Ekadashi Parana windows align with traditional Dharma Shastra standards including Nirnaya Sindhu and Dharma Sindhu.
                  </p>
                  <p class="text-xs sm:text-sm text-stone-700 leading-relaxed">
                    Explore our 12-month Hindu Calendar 2027, 11 regional calendars (Hindi, Marathi, Gujarati, Telugu, Tamil, Bengali, Kannada, Malayalam, Odia, Punjabi, and Assamese), 24 Ekadashi Parana schedules, Shubh Muhurat dates, 50+ famous temple darshan guides, and Vedic astrology calculators.
                  </p>
                </div>
                <div class="p-6 bg-white rounded-3xl border border-stone-200 shadow-xs space-y-3">
                  <h3 class="text-base font-bold font-serif text-[#9A3412]">Quick Navigation &amp; Calculators</h3>
                  <ul class="space-y-2 text-xs">
                    <li><a href="/today" class="text-stone-700 hover:text-[#9A3412] hover:underline block font-medium">Today Panchang &amp; Live Tithi</a></li>
                    <li><a href="/panchang" class="text-stone-700 hover:text-[#9A3412] hover:underline block font-medium">Daily Vedic Panchang Almanac</a></li>
                    <li><a href="/choghadiya" class="text-stone-700 hover:text-[#9A3412] hover:underline block font-medium">Day &amp; Night Choghadiya</a></li>
                    <li><a href="/hindu-calendar-2027" class="text-stone-700 hover:text-[#9A3412] hover:underline block font-medium">Hindu Calendar 2027</a></li>
                    <li><a href="/tools" class="text-stone-700 hover:text-[#9A3412] hover:underline block font-bold">Vedic Astrology Tools Hub</a></li>
                    <li><a href="/kundli-milan" class="text-stone-700 hover:text-[#9A3412] hover:underline block font-medium">Kundli Milan (36 Gunas)</a></li>
                    <li><a href="/sade-sati" class="text-stone-700 hover:text-[#9A3412] hover:underline block font-medium">Shani Sade Sati Calculator</a></li>
                    <li><a href="/manglik-dosha" class="text-stone-700 hover:text-[#9A3412] hover:underline block font-medium">Manglik Dosha Checker</a></li>
                    <li><a href="/date-converter" class="text-stone-700 hover:text-[#9A3412] hover:underline block font-medium">Hindu Date &amp; Tithi Converter</a></li>
                    <li><a href="/vedic-age-calculator" class="text-stone-700 hover:text-[#9A3412] hover:underline block font-medium">Vedic Age Calculator</a></li>
                    <li><a href="/festivals/2027" class="text-stone-700 hover:text-[#9A3412] hover:underline block font-medium">Festivals 2027</a></li>
                    <li><a href="/muhurat" class="text-stone-700 hover:text-[#9A3412] hover:underline block font-medium">Shubh Muhurat 2027</a></li>
                    <li><a href="/temples" class="text-stone-700 hover:text-[#9A3412] hover:underline block font-medium">Famous Hindu Temples</a></li>
                    <li><a href="/articles" class="text-stone-700 hover:text-[#9A3412] hover:underline block font-medium">Vedic Articles</a></li>
                    <li><a href="/sitemap" class="text-stone-700 hover:text-[#9A3412] hover:underline block font-bold">Complete HTML Sitemap</a></li>
                  </ul>
                </div>
              </div>
            </div>';
        }

        // FAQ Section
        $faqHtml = '';
        if (!empty($meta['faq']) && count($meta['faq']) > 0) {
            $faqCards = '';
            foreach ($meta['faq'] as $f) {
                $faqCards .= '
                <div class="p-4 bg-white rounded-xl border border-stone-200 mb-3 last:mb-0">
                  <h3 class="text-sm font-bold text-stone-900 mb-1.5">' . htmlspecialchars($f['question']) . '</h3>
                  <p class="text-xs text-stone-600 leading-relaxed">' . htmlspecialchars($f['answer']) . '</p>
                </div>';
            }

            $faqHtml = '
            <section class="mt-10 p-6 bg-stone-100/60 border border-stone-200 rounded-3xl">
              <h2 class="text-lg font-bold text-stone-900 font-serif mb-4">Frequently Asked Questions</h2>
              ' . $faqCards . '
            </section>';
        }

        // Semantic SSR Header & Footer Navigation (replaced seamlessly on React mount; ensures 100% crawler reachability)
        $ssrHeader = '<header class="bg-white border-b border-stone-200"><div class="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3"><a href="/" class="font-serif font-bold text-lg text-[#9A3412] no-underline">NewsDarshan</a><nav aria-label="Main Navigation" class="flex flex-wrap gap-3 text-xs font-semibold text-stone-700"><a href="/hindu-calendar-2027" class="hover:text-[#9A3412] no-underline">Calendar 2027</a><a href="/today" class="hover:text-[#9A3412] no-underline">Panchang</a><a href="/choghadiya" class="hover:text-[#9A3412] no-underline">Choghadiya</a><a href="/festivals/2027" class="hover:text-[#9A3412] no-underline">Festivals</a><a href="/ekadashi/2027" class="hover:text-[#9A3412] no-underline">Ekadashi</a><a href="/muhurat" class="hover:text-[#9A3412] no-underline">Muhurat</a><a href="/rashifal" class="hover:text-[#9A3412] no-underline">Rashifal</a><a href="/temples" class="hover:text-[#9A3412] no-underline">Temples</a><a href="/tools" class="hover:text-[#9A3412] no-underline">Tools</a><a href="/articles" class="hover:text-[#9A3412] no-underline">Articles</a></nav></div></header>';
        $ssrFooter = '<footer class="bg-stone-900 text-stone-300 mt-12 py-8"><div class="max-w-7xl mx-auto px-4 flex flex-wrap justify-between gap-4 text-xs"><div>© 2027 NewsDarshan · Hindu Calendar &amp; Vedic Panchang</div><nav aria-label="Footer Navigation" class="flex flex-wrap gap-3"><a href="/vrat" class="text-stone-300 hover:text-white no-underline">Vrat</a><a href="/purnima/2027" class="text-stone-300 hover:text-white no-underline">Purnima</a><a href="/amavasya/2027" class="text-stone-300 hover:text-white no-underline">Amavasya</a><a href="/holidays/2027" class="text-stone-300 hover:text-white no-underline">Holidays</a><a href="/bank-holidays/2027" class="text-stone-300 hover:text-white no-underline">Bank Holidays</a><a href="/kundli-milan" class="text-stone-300 hover:text-white no-underline">Kundli Milan</a><a href="/sade-sati" class="text-stone-300 hover:text-white no-underline">Sade Sati</a><a href="/manglik-dosha" class="text-stone-300 hover:text-white no-underline">Manglik Dosha</a><a href="/date-converter" class="text-stone-300 hover:text-white no-underline">Date Converter</a><a href="/vedic-age-calculator" class="text-stone-300 hover:text-white no-underline">Vedic Age</a><a href="/baby-names" class="text-stone-300 hover:text-white no-underline">Baby Names</a><a href="/cities" class="text-stone-300 hover:text-white no-underline">Cities</a><a href="/about" class="text-stone-300 hover:text-white no-underline">About</a><a href="/editorial-policy" class="text-stone-300 hover:text-white no-underline">Editorial Policy</a><a href="/panchang-methodology" class="text-stone-300 hover:text-white no-underline">Methodology</a><a href="/contact" class="text-stone-300 hover:text-white no-underline">Contact</a><a href="/privacy-policy" class="text-stone-300 hover:text-white no-underline">Privacy</a><a href="/terms" class="text-stone-300 hover:text-white no-underline">Terms</a><a href="/disclaimer" class="text-stone-300 hover:text-white no-underline">Disclaimer</a><a href="/sitemap" class="text-amber-300 hover:text-white no-underline">HTML Sitemap</a></nav></div></footer>';

        return $ssrHeader . '<main class="flex-1 w-full mx-auto py-6 sm:py-8 max-w-7xl px-4 sm:px-6 lg:px-8">' . $bodyHtml . $faqHtml . '</main>' . $ssrFooter;
    }
}
