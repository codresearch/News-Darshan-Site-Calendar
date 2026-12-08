// src/data/panchangEngine.ts
var CITIES = [
	{
		id: "delhi",
		name: "New Delhi",
		nameHi: "नई दिल्ली",
		state: "Delhi",
		country: "India",
		latitude: 28.6139,
		longitude: 77.209,
		timezone: "Asia/Kolkata",
		category: "metro"
	},
	{
		id: "mumbai",
		name: "Mumbai",
		nameHi: "मुम्बई",
		state: "Maharashtra",
		country: "India",
		latitude: 19.076,
		longitude: 72.8777,
		timezone: "Asia/Kolkata",
		category: "metro"
	},
	{
		id: "bengaluru",
		name: "Bengaluru",
		nameHi: "बेंगलुरु",
		state: "Karnataka",
		country: "India",
		latitude: 12.9716,
		longitude: 77.5946,
		timezone: "Asia/Kolkata",
		category: "metro"
	},
	{
		id: "kolkata",
		name: "Kolkata",
		nameHi: "कोलकाता",
		state: "West Bengal",
		country: "India",
		latitude: 22.5726,
		longitude: 88.3639,
		timezone: "Asia/Kolkata",
		category: "metro"
	},
	{
		id: "chennai",
		name: "Chennai",
		nameHi: "चेन्नई",
		state: "Tamil Nadu",
		country: "India",
		latitude: 13.0827,
		longitude: 80.2707,
		timezone: "Asia/Kolkata",
		category: "metro"
	},
	{
		id: "hyderabad",
		name: "Hyderabad",
		nameHi: "हैदराबाद",
		state: "Telangana",
		country: "India",
		latitude: 17.385,
		longitude: 78.4867,
		timezone: "Asia/Kolkata",
		category: "metro"
	},
	{
		id: "ahmedabad",
		name: "Ahmedabad",
		nameHi: "अहमदाबाद",
		state: "Gujarat",
		country: "India",
		latitude: 23.0225,
		longitude: 72.5714,
		timezone: "Asia/Kolkata",
		category: "metro"
	},
	{
		id: "pune",
		name: "Pune",
		nameHi: "पुणे",
		state: "Maharashtra",
		country: "India",
		latitude: 18.5204,
		longitude: 73.8567,
		timezone: "Asia/Kolkata",
		category: "metro"
	},
	{
		id: "varanasi",
		name: "Varanasi (Kashi)",
		nameHi: "वाराणसी (काशी)",
		state: "Uttar Pradesh",
		country: "India",
		latitude: 25.3176,
		longitude: 82.9739,
		timezone: "Asia/Kolkata",
		category: "pilgrimage"
	},
	{
		id: "ayodhya",
		name: "Ayodhya",
		nameHi: "अयोध्या धाम",
		state: "Uttar Pradesh",
		country: "India",
		latitude: 26.7922,
		longitude: 82.1998,
		timezone: "Asia/Kolkata",
		category: "pilgrimage"
	},
	{
		id: "ujjain",
		name: "Ujjain (Mahakal)",
		nameHi: "उज्जैन (महाकाल)",
		state: "Madhya Pradesh",
		country: "India",
		latitude: 23.1765,
		longitude: 75.7885,
		timezone: "Asia/Kolkata",
		category: "pilgrimage"
	},
	{
		id: "haridwar",
		name: "Haridwar",
		nameHi: "हरिद्वार",
		state: "Uttarakhand",
		country: "India",
		latitude: 29.9457,
		longitude: 78.1642,
		timezone: "Asia/Kolkata",
		category: "pilgrimage"
	},
	{
		id: "rishikesh",
		name: "Rishikesh",
		nameHi: "ऋषिकेश",
		state: "Uttarakhand",
		country: "India",
		latitude: 30.0869,
		longitude: 78.2676,
		timezone: "Asia/Kolkata",
		category: "pilgrimage"
	},
	{
		id: "mathura",
		name: "Mathura",
		nameHi: "मथुरा",
		state: "Uttar Pradesh",
		country: "India",
		latitude: 27.4924,
		longitude: 77.6737,
		timezone: "Asia/Kolkata",
		category: "pilgrimage"
	},
	{
		id: "vrindavan",
		name: "Vrindavan",
		nameHi: "वृन्दावन धाम",
		state: "Uttar Pradesh",
		country: "India",
		latitude: 27.582,
		longitude: 77.7006,
		timezone: "Asia/Kolkata",
		category: "pilgrimage"
	},
	{
		id: "prayagraj",
		name: "Prayagraj (Triveni)",
		nameHi: "प्रयागराज (संगम)",
		state: "Uttar Pradesh",
		country: "India",
		latitude: 25.4358,
		longitude: 81.8463,
		timezone: "Asia/Kolkata",
		category: "pilgrimage"
	},
	{
		id: "tirupati",
		name: "Tirupati (Balaji)",
		nameHi: "तिरुपति (बालाजी)",
		state: "Andhra Pradesh",
		country: "India",
		latitude: 13.6288,
		longitude: 79.4192,
		timezone: "Asia/Kolkata",
		category: "pilgrimage"
	},
	{
		id: "puri",
		name: "Puri (Jagannath)",
		nameHi: "पुरी (जगन्नाथ धाम)",
		state: "Odisha",
		country: "India",
		latitude: 19.8135,
		longitude: 85.8312,
		timezone: "Asia/Kolkata",
		category: "pilgrimage"
	},
	{
		id: "madurai",
		name: "Madurai (Meenakshi)",
		nameHi: "मदुरै (मीनाक्षी)",
		state: "Tamil Nadu",
		country: "India",
		latitude: 9.9252,
		longitude: 78.1198,
		timezone: "Asia/Kolkata",
		category: "pilgrimage"
	},
	{
		id: "rameswaram",
		name: "Rameswaram",
		nameHi: "रामेश्वरम",
		state: "Tamil Nadu",
		country: "India",
		latitude: 9.2876,
		longitude: 79.3129,
		timezone: "Asia/Kolkata",
		category: "pilgrimage"
	},
	{
		id: "dwarka",
		name: "Dwarka",
		nameHi: "द्वारकाधीश धाम",
		state: "Gujarat",
		country: "India",
		latitude: 22.2442,
		longitude: 68.9685,
		timezone: "Asia/Kolkata",
		category: "pilgrimage"
	},
	{
		id: "somnath",
		name: "Somnath",
		nameHi: "सोमनाथ ज्योतिर्लिंग",
		state: "Gujarat",
		country: "India",
		latitude: 20.888,
		longitude: 70.4013,
		timezone: "Asia/Kolkata",
		category: "pilgrimage"
	},
	{
		id: "shirdi",
		name: "Shirdi",
		nameHi: "शिर्डी",
		state: "Maharashtra",
		country: "India",
		latitude: 19.7645,
		longitude: 74.4762,
		timezone: "Asia/Kolkata",
		category: "pilgrimage"
	},
	{
		id: "badrinath",
		name: "Badrinath",
		nameHi: "बद्रीनाथ धाम",
		state: "Uttarakhand",
		country: "India",
		latitude: 30.7433,
		longitude: 79.4938,
		timezone: "Asia/Kolkata",
		category: "pilgrimage"
	},
	{
		id: "kedarnath",
		name: "Kedarnath",
		nameHi: "केदारनाथ ज्योतिर्लिंग",
		state: "Uttarakhand",
		country: "India",
		latitude: 30.7346,
		longitude: 79.0669,
		timezone: "Asia/Kolkata",
		category: "pilgrimage"
	},
	{
		id: "gaya",
		name: "Gaya (Vishnupad)",
		nameHi: "गया (विष्णुपद)",
		state: "Bihar",
		country: "India",
		latitude: 24.7914,
		longitude: 85.0002,
		timezone: "Asia/Kolkata",
		category: "pilgrimage"
	},
	{
		id: "pushkar",
		name: "Pushkar (Brahma)",
		nameHi: "पुष्कर (ब्रह्मा मंदिर)",
		state: "Rajasthan",
		country: "India",
		latitude: 26.4897,
		longitude: 74.5511,
		timezone: "Asia/Kolkata",
		category: "pilgrimage"
	},
	{
		id: "kurukshetra",
		name: "Kurukshetra",
		nameHi: "कुरुक्षेत्र (गीता भूमि)",
		state: "Haryana",
		country: "India",
		latitude: 29.9695,
		longitude: 76.8783,
		timezone: "Asia/Kolkata",
		category: "pilgrimage"
	},
	{
		id: "katra",
		name: "Katra (Vaishno Devi)",
		nameHi: "कटरा (वैष्णो देवी)",
		state: "Jammu & Kashmir",
		country: "India",
		latitude: 32.993,
		longitude: 74.9322,
		timezone: "Asia/Kolkata",
		category: "pilgrimage"
	},
	{
		id: "deoghar",
		name: "Deoghar (Baidyanath)",
		nameHi: "देवघर (बैद्यनाथ धाम)",
		state: "Jharkhand",
		country: "India",
		latitude: 24.4826,
		longitude: 86.7001,
		timezone: "Asia/Kolkata",
		category: "pilgrimage"
	},
	{
		id: "guruvayur",
		name: "Guruvayur",
		nameHi: "गुरुवायूर",
		state: "Kerala",
		country: "India",
		latitude: 10.5946,
		longitude: 76.0416,
		timezone: "Asia/Kolkata",
		category: "pilgrimage"
	},
	{
		id: "sabarimala",
		name: "Sabarimala (Ayyappa)",
		nameHi: "सबरीमाला",
		state: "Kerala",
		country: "India",
		latitude: 9.4347,
		longitude: 77.0818,
		timezone: "Asia/Kolkata",
		category: "pilgrimage"
	},
	{
		id: "sringeri",
		name: "Sringeri (Sharada Peeth)",
		nameHi: "शृंगेरी",
		state: "Karnataka",
		country: "India",
		latitude: 13.4172,
		longitude: 75.2559,
		timezone: "Asia/Kolkata",
		category: "pilgrimage"
	},
	{
		id: "gokarna",
		name: "Gokarna (Mahabaleshwar)",
		nameHi: "गोकर्ण",
		state: "Karnataka",
		country: "India",
		latitude: 14.5479,
		longitude: 74.3188,
		timezone: "Asia/Kolkata",
		category: "pilgrimage"
	},
	{
		id: "tiruvannamalai",
		name: "Tiruvannamalai (Arunachala)",
		nameHi: "तिरुवन्नामलाई (अरुणाचल)",
		state: "Tamil Nadu",
		country: "India",
		latitude: 12.2253,
		longitude: 79.0747,
		timezone: "Asia/Kolkata",
		category: "pilgrimage"
	},
	{
		id: "kanchipuram",
		name: "Kanchipuram (Varadaraja)",
		nameHi: "कांचीपुरम",
		state: "Tamil Nadu",
		country: "India",
		latitude: 12.8342,
		longitude: 79.7036,
		timezone: "Asia/Kolkata",
		category: "pilgrimage"
	},
	{
		id: "jaipur",
		name: "Jaipur",
		nameHi: "जयपुर",
		state: "Rajasthan",
		country: "India",
		latitude: 26.9124,
		longitude: 75.7873,
		timezone: "Asia/Kolkata",
		category: "north"
	},
	{
		id: "noida",
		name: "Noida (NCR)",
		nameHi: "नोएडा",
		state: "Uttar Pradesh",
		country: "India",
		latitude: 28.5355,
		longitude: 77.391,
		timezone: "Asia/Kolkata",
		category: "north"
	},
	{
		id: "gurugram",
		name: "Gurugram (Gurgaon)",
		nameHi: "गुरुग्राम",
		state: "Haryana",
		country: "India",
		latitude: 28.4595,
		longitude: 77.0266,
		timezone: "Asia/Kolkata",
		category: "north"
	},
	{
		id: "ghaziabad",
		name: "Ghaziabad",
		nameHi: "गाजियाबाद",
		state: "Uttar Pradesh",
		country: "India",
		latitude: 28.6692,
		longitude: 77.4538,
		timezone: "Asia/Kolkata",
		category: "north"
	},
	{
		id: "faridabad",
		name: "Faridabad",
		nameHi: "फरीदाबाद",
		state: "Haryana",
		country: "India",
		latitude: 28.4089,
		longitude: 77.3178,
		timezone: "Asia/Kolkata",
		category: "north"
	},
	{
		id: "lucknow",
		name: "Lucknow",
		nameHi: "लखनऊ",
		state: "Uttar Pradesh",
		country: "India",
		latitude: 26.8467,
		longitude: 80.9462,
		timezone: "Asia/Kolkata",
		category: "north"
	},
	{
		id: "kanpur",
		name: "Kanpur",
		nameHi: "कानपुर",
		state: "Uttar Pradesh",
		country: "India",
		latitude: 26.4499,
		longitude: 80.3319,
		timezone: "Asia/Kolkata",
		category: "north"
	},
	{
		id: "agra",
		name: "Agra",
		nameHi: "आगरा",
		state: "Uttar Pradesh",
		country: "India",
		latitude: 27.1767,
		longitude: 78.0081,
		timezone: "Asia/Kolkata",
		category: "north"
	},
	{
		id: "gorakhpur",
		name: "Gorakhpur",
		nameHi: "गोरखपुर",
		state: "Uttar Pradesh",
		country: "India",
		latitude: 26.7606,
		longitude: 83.3732,
		timezone: "Asia/Kolkata",
		category: "north"
	},
	{
		id: "meerut",
		name: "Meerut",
		nameHi: "मेरठ",
		state: "Uttar Pradesh",
		country: "India",
		latitude: 28.9845,
		longitude: 77.7064,
		timezone: "Asia/Kolkata",
		category: "north"
	},
	{
		id: "bareilly",
		name: "Bareilly",
		nameHi: "बरेली",
		state: "Uttar Pradesh",
		country: "India",
		latitude: 28.367,
		longitude: 79.4304,
		timezone: "Asia/Kolkata",
		category: "north"
	},
	{
		id: "aligarh",
		name: "Aligarh",
		nameHi: "अलीगढ़",
		state: "Uttar Pradesh",
		country: "India",
		latitude: 27.8974,
		longitude: 78.088,
		timezone: "Asia/Kolkata",
		category: "north"
	},
	{
		id: "moradabad",
		name: "Moradabad",
		nameHi: "मुरादाबाद",
		state: "Uttar Pradesh",
		country: "India",
		latitude: 28.8351,
		longitude: 78.7747,
		timezone: "Asia/Kolkata",
		category: "north"
	},
	{
		id: "saharanpur",
		name: "Saharanpur",
		nameHi: "सहारनपुर",
		state: "Uttar Pradesh",
		country: "India",
		latitude: 29.9671,
		longitude: 77.545,
		timezone: "Asia/Kolkata",
		category: "north"
	},
	{
		id: "jhansi",
		name: "Jhansi",
		nameHi: "झांसी",
		state: "Uttar Pradesh",
		country: "India",
		latitude: 25.4484,
		longitude: 78.5685,
		timezone: "Asia/Kolkata",
		category: "north"
	},
	{
		id: "muzaffarnagar",
		name: "Muzaffarnagar",
		nameHi: "मुजफ्फरनगर",
		state: "Uttar Pradesh",
		country: "India",
		latitude: 29.4727,
		longitude: 77.7085,
		timezone: "Asia/Kolkata",
		category: "north"
	},
	{
		id: "chandigarh",
		name: "Chandigarh",
		nameHi: "चंडीगढ़",
		state: "Punjab / Haryana",
		country: "India",
		latitude: 30.7333,
		longitude: 76.7794,
		timezone: "Asia/Kolkata",
		category: "north"
	},
	{
		id: "amritsar",
		name: "Amritsar",
		nameHi: "अमृतसर",
		state: "Punjab",
		country: "India",
		latitude: 31.634,
		longitude: 74.8723,
		timezone: "Asia/Kolkata",
		category: "north"
	},
	{
		id: "ludhiana",
		name: "Ludhiana",
		nameHi: "लुधियाना",
		state: "Punjab",
		country: "India",
		latitude: 30.901,
		longitude: 75.8573,
		timezone: "Asia/Kolkata",
		category: "north"
	},
	{
		id: "jalandhar",
		name: "Jalandhar",
		nameHi: "जालंधर",
		state: "Punjab",
		country: "India",
		latitude: 31.326,
		longitude: 75.5762,
		timezone: "Asia/Kolkata",
		category: "north"
	},
	{
		id: "patiala",
		name: "Patiala",
		nameHi: "पटियाला",
		state: "Punjab",
		country: "India",
		latitude: 30.3398,
		longitude: 76.3869,
		timezone: "Asia/Kolkata",
		category: "north"
	},
	{
		id: "bathinda",
		name: "Bathinda",
		nameHi: "बठिंडा",
		state: "Punjab",
		country: "India",
		latitude: 30.211,
		longitude: 74.9455,
		timezone: "Asia/Kolkata",
		category: "north"
	},
	{
		id: "mohali",
		name: "Mohali (SAS Nagar)",
		nameHi: "मोहाली",
		state: "Punjab",
		country: "India",
		latitude: 30.7046,
		longitude: 76.7179,
		timezone: "Asia/Kolkata",
		category: "north"
	},
	{
		id: "panipat",
		name: "Panipat",
		nameHi: "पानीपत",
		state: "Haryana",
		country: "India",
		latitude: 29.3909,
		longitude: 76.9635,
		timezone: "Asia/Kolkata",
		category: "north"
	},
	{
		id: "karnal",
		name: "Karnal",
		nameHi: "करनाल",
		state: "Haryana",
		country: "India",
		latitude: 29.6857,
		longitude: 76.9905,
		timezone: "Asia/Kolkata",
		category: "north"
	},
	{
		id: "rohtak",
		name: "Rohtak",
		nameHi: "रोहतक",
		state: "Haryana",
		country: "India",
		latitude: 28.8955,
		longitude: 76.6066,
		timezone: "Asia/Kolkata",
		category: "north"
	},
	{
		id: "hisar",
		name: "Hisar",
		nameHi: "हिसार",
		state: "Haryana",
		country: "India",
		latitude: 29.1492,
		longitude: 75.7217,
		timezone: "Asia/Kolkata",
		category: "north"
	},
	{
		id: "sonipat",
		name: "Sonipat",
		nameHi: "सोनीपत",
		state: "Haryana",
		country: "India",
		latitude: 28.9931,
		longitude: 77.0151,
		timezone: "Asia/Kolkata",
		category: "north"
	},
	{
		id: "dehradun",
		name: "Dehradun",
		nameHi: "देहरादून",
		state: "Uttarakhand",
		country: "India",
		latitude: 30.3165,
		longitude: 78.0322,
		timezone: "Asia/Kolkata",
		category: "north"
	},
	{
		id: "haldwani",
		name: "Haldwani",
		nameHi: "हल्द्वानी",
		state: "Uttarakhand",
		country: "India",
		latitude: 29.2183,
		longitude: 79.513,
		timezone: "Asia/Kolkata",
		category: "north"
	},
	{
		id: "roorkee",
		name: "Roorkee",
		nameHi: "रुड़की",
		state: "Uttarakhand",
		country: "India",
		latitude: 29.8543,
		longitude: 77.888,
		timezone: "Asia/Kolkata",
		category: "north"
	},
	{
		id: "shimla",
		name: "Shimla",
		nameHi: "शिमला",
		state: "Himachal Pradesh",
		country: "India",
		latitude: 31.1048,
		longitude: 77.1734,
		timezone: "Asia/Kolkata",
		category: "north"
	},
	{
		id: "dharamshala",
		name: "Dharamshala",
		nameHi: "धर्मशाला",
		state: "Himachal Pradesh",
		country: "India",
		latitude: 32.219,
		longitude: 76.3234,
		timezone: "Asia/Kolkata",
		category: "north"
	},
	{
		id: "solan",
		name: "Solan",
		nameHi: "सोलन",
		state: "Himachal Pradesh",
		country: "India",
		latitude: 30.9084,
		longitude: 77.0999,
		timezone: "Asia/Kolkata",
		category: "north"
	},
	{
		id: "jammu",
		name: "Jammu",
		nameHi: "जम्मू",
		state: "Jammu & Kashmir",
		country: "India",
		latitude: 32.7266,
		longitude: 74.857,
		timezone: "Asia/Kolkata",
		category: "north"
	},
	{
		id: "srinagar",
		name: "Srinagar",
		nameHi: "श्रीनगर",
		state: "Jammu & Kashmir",
		country: "India",
		latitude: 34.0837,
		longitude: 74.7973,
		timezone: "Asia/Kolkata",
		category: "north"
	},
	{
		id: "jodhpur",
		name: "Jodhpur",
		nameHi: "जोधपुर",
		state: "Rajasthan",
		country: "India",
		latitude: 26.2389,
		longitude: 73.0243,
		timezone: "Asia/Kolkata",
		category: "north"
	},
	{
		id: "udaipur",
		name: "Udaipur",
		nameHi: "उदयपुर",
		state: "Rajasthan",
		country: "India",
		latitude: 24.5854,
		longitude: 73.7125,
		timezone: "Asia/Kolkata",
		category: "north"
	},
	{
		id: "kota",
		name: "Kota",
		nameHi: "कोटा",
		state: "Rajasthan",
		country: "India",
		latitude: 25.2138,
		longitude: 75.8648,
		timezone: "Asia/Kolkata",
		category: "north"
	},
	{
		id: "bikaner",
		name: "Bikaner",
		nameHi: "बीकानेर",
		state: "Rajasthan",
		country: "India",
		latitude: 28.0229,
		longitude: 73.3119,
		timezone: "Asia/Kolkata",
		category: "north"
	},
	{
		id: "ajmer",
		name: "Ajmer",
		nameHi: "अजमेर",
		state: "Rajasthan",
		country: "India",
		latitude: 26.4499,
		longitude: 74.6399,
		timezone: "Asia/Kolkata",
		category: "north"
	},
	{
		id: "alwar",
		name: "Alwar",
		nameHi: "अलवर",
		state: "Rajasthan",
		country: "India",
		latitude: 27.553,
		longitude: 76.6346,
		timezone: "Asia/Kolkata",
		category: "north"
	},
	{
		id: "bhilwara",
		name: "Bhilwara",
		nameHi: "भीलवाड़ा",
		state: "Rajasthan",
		country: "India",
		latitude: 25.3407,
		longitude: 74.6313,
		timezone: "Asia/Kolkata",
		category: "north"
	},
	{
		id: "sriganganagar",
		name: "Sri Ganganagar",
		nameHi: "श्रीगंगानगर",
		state: "Rajasthan",
		country: "India",
		latitude: 29.9094,
		longitude: 73.8799,
		timezone: "Asia/Kolkata",
		category: "north"
	},
	{
		id: "sikar",
		name: "Sikar",
		nameHi: "सीकर",
		state: "Rajasthan",
		country: "India",
		latitude: 27.6094,
		longitude: 75.1398,
		timezone: "Asia/Kolkata",
		category: "north"
	},
	{
		id: "bhopal",
		name: "Bhopal",
		nameHi: "भोपाल",
		state: "Madhya Pradesh",
		country: "India",
		latitude: 23.2599,
		longitude: 77.4126,
		timezone: "Asia/Kolkata",
		category: "central"
	},
	{
		id: "indore",
		name: "Indore",
		nameHi: "इन्दौर",
		state: "Madhya Pradesh",
		country: "India",
		latitude: 22.7196,
		longitude: 75.8577,
		timezone: "Asia/Kolkata",
		category: "central"
	},
	{
		id: "gwalior",
		name: "Gwalior",
		nameHi: "ग्वालियर",
		state: "Madhya Pradesh",
		country: "India",
		latitude: 26.2183,
		longitude: 78.1828,
		timezone: "Asia/Kolkata",
		category: "central"
	},
	{
		id: "jabalpur",
		name: "Jabalpur",
		nameHi: "जबलपुर",
		state: "Madhya Pradesh",
		country: "India",
		latitude: 23.1815,
		longitude: 79.9864,
		timezone: "Asia/Kolkata",
		category: "central"
	},
	{
		id: "sagar",
		name: "Sagar",
		nameHi: "सागर",
		state: "Madhya Pradesh",
		country: "India",
		latitude: 23.8388,
		longitude: 78.7378,
		timezone: "Asia/Kolkata",
		category: "central"
	},
	{
		id: "ratlam",
		name: "Ratlam",
		nameHi: "रतलाम",
		state: "Madhya Pradesh",
		country: "India",
		latitude: 23.3315,
		longitude: 75.0367,
		timezone: "Asia/Kolkata",
		category: "central"
	},
	{
		id: "satna",
		name: "Satna",
		nameHi: "सतना",
		state: "Madhya Pradesh",
		country: "India",
		latitude: 24.6005,
		longitude: 80.8322,
		timezone: "Asia/Kolkata",
		category: "central"
	},
	{
		id: "rewa",
		name: "Rewa",
		nameHi: "रीवा",
		state: "Madhya Pradesh",
		country: "India",
		latitude: 24.5373,
		longitude: 81.3042,
		timezone: "Asia/Kolkata",
		category: "central"
	},
	{
		id: "dewas",
		name: "Dewas",
		nameHi: "देवास",
		state: "Madhya Pradesh",
		country: "India",
		latitude: 22.9676,
		longitude: 76.0534,
		timezone: "Asia/Kolkata",
		category: "central"
	},
	{
		id: "raipur",
		name: "Raipur",
		nameHi: "रायपुर",
		state: "Chhattisgarh",
		country: "India",
		latitude: 21.2514,
		longitude: 81.6296,
		timezone: "Asia/Kolkata",
		category: "central"
	},
	{
		id: "bilaspur",
		name: "Bilaspur",
		nameHi: "बिलासपुर",
		state: "Chhattisgarh",
		country: "India",
		latitude: 22.0797,
		longitude: 82.1409,
		timezone: "Asia/Kolkata",
		category: "central"
	},
	{
		id: "durg",
		name: "Durg-Bhilai",
		nameHi: "दुर्ग-भिलाई",
		state: "Chhattisgarh",
		country: "India",
		latitude: 21.1904,
		longitude: 81.2849,
		timezone: "Asia/Kolkata",
		category: "central"
	},
	{
		id: "korba",
		name: "Korba",
		nameHi: "कोरबा",
		state: "Chhattisgarh",
		country: "India",
		latitude: 22.3595,
		longitude: 82.7501,
		timezone: "Asia/Kolkata",
		category: "central"
	},
	{
		id: "thane",
		name: "Thane",
		nameHi: "ठाणे",
		state: "Maharashtra",
		country: "India",
		latitude: 19.2183,
		longitude: 72.9781,
		timezone: "Asia/Kolkata",
		category: "west"
	},
	{
		id: "navimumbai",
		name: "Navi Mumbai",
		nameHi: "नवी मुंबई",
		state: "Maharashtra",
		country: "India",
		latitude: 19.033,
		longitude: 73.0297,
		timezone: "Asia/Kolkata",
		category: "west"
	},
	{
		id: "kalyan",
		name: "Kalyan-Dombivli",
		nameHi: "कल्याण-डोंबिवली",
		state: "Maharashtra",
		country: "India",
		latitude: 19.2403,
		longitude: 73.1305,
		timezone: "Asia/Kolkata",
		category: "west"
	},
	{
		id: "nagpur",
		name: "Nagpur",
		nameHi: "नागपुर",
		state: "Maharashtra",
		country: "India",
		latitude: 21.1458,
		longitude: 79.0882,
		timezone: "Asia/Kolkata",
		category: "west"
	},
	{
		id: "nashik",
		name: "Nashik (Trimbak)",
		nameHi: "नासिक (त्र्यंबकेश्वर)",
		state: "Maharashtra",
		country: "India",
		latitude: 19.9975,
		longitude: 73.7898,
		timezone: "Asia/Kolkata",
		category: "west"
	},
	{
		id: "sambhajinagar",
		name: "Chh. Sambhajinagar",
		nameHi: "छत्रपती संभाजीनगर",
		state: "Maharashtra",
		country: "India",
		latitude: 19.8762,
		longitude: 75.3433,
		timezone: "Asia/Kolkata",
		category: "west"
	},
	{
		id: "kolhapur",
		name: "Kolhapur (Mahalaxmi)",
		nameHi: "कोल्हापुर (महालक्ष्मी)",
		state: "Maharashtra",
		country: "India",
		latitude: 16.705,
		longitude: 74.2433,
		timezone: "Asia/Kolkata",
		category: "west"
	},
	{
		id: "solapur",
		name: "Solapur",
		nameHi: "सोलापूर",
		state: "Maharashtra",
		country: "India",
		latitude: 17.6599,
		longitude: 75.9064,
		timezone: "Asia/Kolkata",
		category: "west"
	},
	{
		id: "amravati",
		name: "Amravati",
		nameHi: "अमरावती",
		state: "Maharashtra",
		country: "India",
		latitude: 20.9374,
		longitude: 77.7796,
		timezone: "Asia/Kolkata",
		category: "west"
	},
	{
		id: "nanded",
		name: "Nanded (Sachkhand)",
		nameHi: "नांदेड",
		state: "Maharashtra",
		country: "India",
		latitude: 19.1383,
		longitude: 77.321,
		timezone: "Asia/Kolkata",
		category: "west"
	},
	{
		id: "jalgaon",
		name: "Jalgaon",
		nameHi: "जलगांव",
		state: "Maharashtra",
		country: "India",
		latitude: 21.0077,
		longitude: 75.5626,
		timezone: "Asia/Kolkata",
		category: "west"
	},
	{
		id: "akola",
		name: "Akola",
		nameHi: "अकोला",
		state: "Maharashtra",
		country: "India",
		latitude: 20.7002,
		longitude: 77.0082,
		timezone: "Asia/Kolkata",
		category: "west"
	},
	{
		id: "latur",
		name: "Latur",
		nameHi: "लातूर",
		state: "Maharashtra",
		country: "India",
		latitude: 18.4088,
		longitude: 76.5604,
		timezone: "Asia/Kolkata",
		category: "west"
	},
	{
		id: "dhule",
		name: "Dhule",
		nameHi: "धुले",
		state: "Maharashtra",
		country: "India",
		latitude: 20.9042,
		longitude: 74.7749,
		timezone: "Asia/Kolkata",
		category: "west"
	},
	{
		id: "ahmednagar",
		name: "Ahilyanagar (Ahmednagar)",
		nameHi: "अहिल्यानगर (अहमदनगर)",
		state: "Maharashtra",
		country: "India",
		latitude: 19.0948,
		longitude: 74.748,
		timezone: "Asia/Kolkata",
		category: "west"
	},
	{
		id: "chandrapur",
		name: "Chandrapur",
		nameHi: "चंद्रपुर",
		state: "Maharashtra",
		country: "India",
		latitude: 19.9615,
		longitude: 79.2961,
		timezone: "Asia/Kolkata",
		category: "west"
	},
	{
		id: "satara",
		name: "Satara",
		nameHi: "सातारा",
		state: "Maharashtra",
		country: "India",
		latitude: 17.6805,
		longitude: 73.9997,
		timezone: "Asia/Kolkata",
		category: "west"
	},
	{
		id: "sangli",
		name: "Sangli-Miraj",
		nameHi: "सांगली-मिरज",
		state: "Maharashtra",
		country: "India",
		latitude: 16.8524,
		longitude: 74.5815,
		timezone: "Asia/Kolkata",
		category: "west"
	},
	{
		id: "ratnagiri",
		name: "Ratnagiri",
		nameHi: "रत्नागिरी",
		state: "Maharashtra",
		country: "India",
		latitude: 16.9902,
		longitude: 73.312,
		timezone: "Asia/Kolkata",
		category: "west"
	},
	{
		id: "surat",
		name: "Surat",
		nameHi: "सूरत",
		state: "Gujarat",
		country: "India",
		latitude: 21.1702,
		longitude: 72.8311,
		timezone: "Asia/Kolkata",
		category: "west"
	},
	{
		id: "vadodara",
		name: "Vadodara",
		nameHi: "वडोदरा",
		state: "Gujarat",
		country: "India",
		latitude: 22.3072,
		longitude: 73.1812,
		timezone: "Asia/Kolkata",
		category: "west"
	},
	{
		id: "rajkot",
		name: "Rajkot",
		nameHi: "राजकोट",
		state: "Gujarat",
		country: "India",
		latitude: 22.3039,
		longitude: 70.8022,
		timezone: "Asia/Kolkata",
		category: "west"
	},
	{
		id: "bhavnagar",
		name: "Bhavnagar",
		nameHi: "भावनगर",
		state: "Gujarat",
		country: "India",
		latitude: 21.7645,
		longitude: 72.1519,
		timezone: "Asia/Kolkata",
		category: "west"
	},
	{
		id: "jamnagar",
		name: "Jamnagar",
		nameHi: "जामनगर",
		state: "Gujarat",
		country: "India",
		latitude: 22.4707,
		longitude: 70.0577,
		timezone: "Asia/Kolkata",
		category: "west"
	},
	{
		id: "junagadh",
		name: "Junagadh",
		nameHi: "जूनागढ़",
		state: "Gujarat",
		country: "India",
		latitude: 21.5222,
		longitude: 70.4579,
		timezone: "Asia/Kolkata",
		category: "west"
	},
	{
		id: "gandhinagar",
		name: "Gandhinagar",
		nameHi: "गांधीनगर",
		state: "Gujarat",
		country: "India",
		latitude: 23.2156,
		longitude: 72.6369,
		timezone: "Asia/Kolkata",
		category: "west"
	},
	{
		id: "anand",
		name: "Anand",
		nameHi: "आणंद",
		state: "Gujarat",
		country: "India",
		latitude: 22.5645,
		longitude: 72.9289,
		timezone: "Asia/Kolkata",
		category: "west"
	},
	{
		id: "bharuch",
		name: "Bharuch",
		nameHi: "भरूच",
		state: "Gujarat",
		country: "India",
		latitude: 21.7051,
		longitude: 72.9959,
		timezone: "Asia/Kolkata",
		category: "west"
	},
	{
		id: "navsari",
		name: "Navsari",
		nameHi: "नवसारी",
		state: "Gujarat",
		country: "India",
		latitude: 20.9467,
		longitude: 72.952,
		timezone: "Asia/Kolkata",
		category: "west"
	},
	{
		id: "vapi",
		name: "Vapi-Valsad",
		nameHi: "वापी-वलसाड",
		state: "Gujarat",
		country: "India",
		latitude: 20.3893,
		longitude: 72.9106,
		timezone: "Asia/Kolkata",
		category: "west"
	},
	{
		id: "bhuj",
		name: "Bhuj (Kutch)",
		nameHi: "भुज (कच्छ)",
		state: "Gujarat",
		country: "India",
		latitude: 23.242,
		longitude: 69.6669,
		timezone: "Asia/Kolkata",
		category: "west"
	},
	{
		id: "morbi",
		name: "Morbi",
		nameHi: "मोरबी",
		state: "Gujarat",
		country: "India",
		latitude: 22.812,
		longitude: 70.8378,
		timezone: "Asia/Kolkata",
		category: "west"
	},
	{
		id: "mehsana",
		name: "Mehsana",
		nameHi: "मेहसाणा",
		state: "Gujarat",
		country: "India",
		latitude: 23.588,
		longitude: 72.3693,
		timezone: "Asia/Kolkata",
		category: "west"
	},
	{
		id: "porbandar",
		name: "Porbandar",
		nameHi: "पोरबंदर",
		state: "Gujarat",
		country: "India",
		latitude: 21.6417,
		longitude: 69.6293,
		timezone: "Asia/Kolkata",
		category: "west"
	},
	{
		id: "panaji",
		name: "Panaji (Goa)",
		nameHi: "पणजी (गोवा)",
		state: "Goa",
		country: "India",
		latitude: 15.4909,
		longitude: 73.8278,
		timezone: "Asia/Kolkata",
		category: "west"
	},
	{
		id: "margao",
		name: "Margao (Madgaon)",
		nameHi: "मडगांव (गोवा)",
		state: "Goa",
		country: "India",
		latitude: 15.2832,
		longitude: 73.9862,
		timezone: "Asia/Kolkata",
		category: "west"
	},
	{
		id: "patna",
		name: "Patna",
		nameHi: "पटना",
		state: "Bihar",
		country: "India",
		latitude: 25.5941,
		longitude: 85.1376,
		timezone: "Asia/Kolkata",
		category: "east"
	},
	{
		id: "muzaffarpur",
		name: "Muzaffarpur",
		nameHi: "मुजफ्फरपुर",
		state: "Bihar",
		country: "India",
		latitude: 26.1209,
		longitude: 85.3647,
		timezone: "Asia/Kolkata",
		category: "east"
	},
	{
		id: "bhagalpur",
		name: "Bhagalpur",
		nameHi: "भागलपुर",
		state: "Bihar",
		country: "India",
		latitude: 25.2425,
		longitude: 86.9842,
		timezone: "Asia/Kolkata",
		category: "east"
	},
	{
		id: "darbhanga",
		name: "Darbhanga",
		nameHi: "दरभंगा",
		state: "Bihar",
		country: "India",
		latitude: 26.1542,
		longitude: 85.8918,
		timezone: "Asia/Kolkata",
		category: "east"
	},
	{
		id: "purnia",
		name: "Purnia",
		nameHi: "पूर्णिया",
		state: "Bihar",
		country: "India",
		latitude: 25.7771,
		longitude: 87.4753,
		timezone: "Asia/Kolkata",
		category: "east"
	},
	{
		id: "ranchi",
		name: "Ranchi",
		nameHi: "राँची",
		state: "Jharkhand",
		country: "India",
		latitude: 23.3441,
		longitude: 85.3096,
		timezone: "Asia/Kolkata",
		category: "east"
	},
	{
		id: "jamshedpur",
		name: "Jamshedpur",
		nameHi: "जमशेदपुर",
		state: "Jharkhand",
		country: "India",
		latitude: 22.8046,
		longitude: 86.2029,
		timezone: "Asia/Kolkata",
		category: "east"
	},
	{
		id: "dhanbad",
		name: "Dhanbad",
		nameHi: "धनबाद",
		state: "Jharkhand",
		country: "India",
		latitude: 23.7957,
		longitude: 86.4304,
		timezone: "Asia/Kolkata",
		category: "east"
	},
	{
		id: "bokaro",
		name: "Bokaro Steel City",
		nameHi: "बोकारो",
		state: "Jharkhand",
		country: "India",
		latitude: 23.6693,
		longitude: 86.1511,
		timezone: "Asia/Kolkata",
		category: "east"
	},
	{
		id: "bhubaneswar",
		name: "Bhubaneswar",
		nameHi: "भुवनेश्वर",
		state: "Odisha",
		country: "India",
		latitude: 20.2961,
		longitude: 85.8245,
		timezone: "Asia/Kolkata",
		category: "east"
	},
	{
		id: "cuttack",
		name: "Cuttack",
		nameHi: "कटक",
		state: "Odisha",
		country: "India",
		latitude: 20.4625,
		longitude: 85.883,
		timezone: "Asia/Kolkata",
		category: "east"
	},
	{
		id: "rourkela",
		name: "Rourkela",
		nameHi: "राउरकेला",
		state: "Odisha",
		country: "India",
		latitude: 22.2604,
		longitude: 84.8536,
		timezone: "Asia/Kolkata",
		category: "east"
	},
	{
		id: "berhampur",
		name: "Berhampur (Brahmapur)",
		nameHi: "ब्रह्मपुर",
		state: "Odisha",
		country: "India",
		latitude: 19.3149,
		longitude: 84.7941,
		timezone: "Asia/Kolkata",
		category: "east"
	},
	{
		id: "sambalpur",
		name: "Sambalpur",
		nameHi: "संबलपुर",
		state: "Odisha",
		country: "India",
		latitude: 21.4669,
		longitude: 83.9812,
		timezone: "Asia/Kolkata",
		category: "east"
	},
	{
		id: "howrah",
		name: "Howrah",
		nameHi: "हावड़ा",
		state: "West Bengal",
		country: "India",
		latitude: 22.5958,
		longitude: 88.2636,
		timezone: "Asia/Kolkata",
		category: "east"
	},
	{
		id: "siliguri",
		name: "Siliguri",
		nameHi: "सिलीगुड़ी",
		state: "West Bengal",
		country: "India",
		latitude: 26.7271,
		longitude: 88.3953,
		timezone: "Asia/Kolkata",
		category: "east"
	},
	{
		id: "asansol",
		name: "Asansol",
		nameHi: "आसनसोल",
		state: "West Bengal",
		country: "India",
		latitude: 23.6739,
		longitude: 86.9524,
		timezone: "Asia/Kolkata",
		category: "east"
	},
	{
		id: "durgapur",
		name: "Durgapur",
		nameHi: "दुर्गापुर",
		state: "West Bengal",
		country: "India",
		latitude: 23.5204,
		longitude: 87.3119,
		timezone: "Asia/Kolkata",
		category: "east"
	},
	{
		id: "guwahati",
		name: "Guwahati (Kamakhya)",
		nameHi: "गुवाहाटी (कामाख्या)",
		state: "Assam",
		country: "India",
		latitude: 26.1445,
		longitude: 91.7362,
		timezone: "Asia/Kolkata",
		category: "east"
	},
	{
		id: "dibrugarh",
		name: "Dibrugarh",
		nameHi: "डिब्रूगढ़",
		state: "Assam",
		country: "India",
		latitude: 27.4728,
		longitude: 94.912,
		timezone: "Asia/Kolkata",
		category: "east"
	},
	{
		id: "silchar",
		name: "Silchar",
		nameHi: "सिलचर",
		state: "Assam",
		country: "India",
		latitude: 24.8333,
		longitude: 92.7789,
		timezone: "Asia/Kolkata",
		category: "east"
	},
	{
		id: "agartala",
		name: "Agartala",
		nameHi: "अगरतला",
		state: "Tripura",
		country: "India",
		latitude: 23.8315,
		longitude: 91.2868,
		timezone: "Asia/Kolkata",
		category: "east"
	},
	{
		id: "shillong",
		name: "Shillong",
		nameHi: "शिलांग",
		state: "Meghalaya",
		country: "India",
		latitude: 25.5788,
		longitude: 91.8933,
		timezone: "Asia/Kolkata",
		category: "east"
	},
	{
		id: "mysuru",
		name: "Mysuru (Chamundeshwari)",
		nameHi: "मैसूर (चामुंडेश्वरी)",
		state: "Karnataka",
		country: "India",
		latitude: 12.2958,
		longitude: 76.6394,
		timezone: "Asia/Kolkata",
		category: "south"
	},
	{
		id: "hubballi",
		name: "Hubballi-Dharwad",
		nameHi: "हुबली-धारवाड़",
		state: "Karnataka",
		country: "India",
		latitude: 15.3647,
		longitude: 75.124,
		timezone: "Asia/Kolkata",
		category: "south"
	},
	{
		id: "belagavi",
		name: "Belagavi (Belgaum)",
		nameHi: "बेलगावी (बेलगाम)",
		state: "Karnataka",
		country: "India",
		latitude: 15.8497,
		longitude: 74.4977,
		timezone: "Asia/Kolkata",
		category: "south"
	},
	{
		id: "mangaluru",
		name: "Mangaluru",
		nameHi: "मंगलुरु",
		state: "Karnataka",
		country: "India",
		latitude: 12.9141,
		longitude: 74.856,
		timezone: "Asia/Kolkata",
		category: "south"
	},
	{
		id: "udupi",
		name: "Udupi (Krishna Mutt)",
		nameHi: "उडुपी (कृष्ण मठ)",
		state: "Karnataka",
		country: "India",
		latitude: 13.3409,
		longitude: 74.7421,
		timezone: "Asia/Kolkata",
		category: "south"
	},
	{
		id: "davanagere",
		name: "Davanagere",
		nameHi: "दावणगेरे",
		state: "Karnataka",
		country: "India",
		latitude: 14.4644,
		longitude: 75.9218,
		timezone: "Asia/Kolkata",
		category: "south"
	},
	{
		id: "ballari",
		name: "Ballari (Bellary)",
		nameHi: "बल्लारी",
		state: "Karnataka",
		country: "India",
		latitude: 15.1394,
		longitude: 76.9214,
		timezone: "Asia/Kolkata",
		category: "south"
	},
	{
		id: "visakhapatnam",
		name: "Visakhapatnam",
		nameHi: "विशाखापट्टनम",
		state: "Andhra Pradesh",
		country: "India",
		latitude: 17.6868,
		longitude: 83.2185,
		timezone: "Asia/Kolkata",
		category: "south"
	},
	{
		id: "vijayawada",
		name: "Vijayawada (Kanaka Durga)",
		nameHi: "विजयवाड़ा",
		state: "Andhra Pradesh",
		country: "India",
		latitude: 16.5062,
		longitude: 80.648,
		timezone: "Asia/Kolkata",
		category: "south"
	},
	{
		id: "guntur",
		name: "Guntur",
		nameHi: "गुंटूर",
		state: "Andhra Pradesh",
		country: "India",
		latitude: 16.3067,
		longitude: 80.4365,
		timezone: "Asia/Kolkata",
		category: "south"
	},
	{
		id: "rajahmundry",
		name: "Rajahmundry",
		nameHi: "राजमहेंद्री",
		state: "Andhra Pradesh",
		country: "India",
		latitude: 17.0005,
		longitude: 81.804,
		timezone: "Asia/Kolkata",
		category: "south"
	},
	{
		id: "kakinada",
		name: "Kakinada",
		nameHi: "काकीनाडा",
		state: "Andhra Pradesh",
		country: "India",
		latitude: 16.9891,
		longitude: 82.2475,
		timezone: "Asia/Kolkata",
		category: "south"
	},
	{
		id: "nellore",
		name: "Nellore",
		nameHi: "नेल्लोर",
		state: "Andhra Pradesh",
		country: "India",
		latitude: 14.4426,
		longitude: 79.9865,
		timezone: "Asia/Kolkata",
		category: "south"
	},
	{
		id: "kurnool",
		name: "Kurnool",
		nameHi: "कुरनूल",
		state: "Andhra Pradesh",
		country: "India",
		latitude: 15.8281,
		longitude: 78.0373,
		timezone: "Asia/Kolkata",
		category: "south"
	},
	{
		id: "warangal",
		name: "Warangal",
		nameHi: "वारंगल",
		state: "Telangana",
		country: "India",
		latitude: 17.9689,
		longitude: 79.5941,
		timezone: "Asia/Kolkata",
		category: "south"
	},
	{
		id: "nizamabad",
		name: "Nizamabad",
		nameHi: "निजामाबाद",
		state: "Telangana",
		country: "India",
		latitude: 18.6725,
		longitude: 78.0941,
		timezone: "Asia/Kolkata",
		category: "south"
	},
	{
		id: "karimnagar",
		name: "Karimnagar",
		nameHi: "करीमनगर",
		state: "Telangana",
		country: "India",
		latitude: 18.4386,
		longitude: 79.1288,
		timezone: "Asia/Kolkata",
		category: "south"
	},
	{
		id: "coimbatore",
		name: "Coimbatore",
		nameHi: "कोयंबटूर",
		state: "Tamil Nadu",
		country: "India",
		latitude: 11.0168,
		longitude: 76.9558,
		timezone: "Asia/Kolkata",
		category: "south"
	},
	{
		id: "tiruchirappalli",
		name: "Tiruchirappalli (Trichy)",
		nameHi: "तिरुचिरापल्ली (श्रीरंगम)",
		state: "Tamil Nadu",
		country: "India",
		latitude: 10.7905,
		longitude: 78.7047,
		timezone: "Asia/Kolkata",
		category: "south"
	},
	{
		id: "salem",
		name: "Salem",
		nameHi: "सेलम",
		state: "Tamil Nadu",
		country: "India",
		latitude: 11.6643,
		longitude: 78.146,
		timezone: "Asia/Kolkata",
		category: "south"
	},
	{
		id: "tirunelveli",
		name: "Tirunelveli",
		nameHi: "तिरुनेलवेली",
		state: "Tamil Nadu",
		country: "India",
		latitude: 8.7139,
		longitude: 77.7567,
		timezone: "Asia/Kolkata",
		category: "south"
	},
	{
		id: "erode",
		name: "Erode",
		nameHi: "ईरोड",
		state: "Tamil Nadu",
		country: "India",
		latitude: 11.341,
		longitude: 77.7172,
		timezone: "Asia/Kolkata",
		category: "south"
	},
	{
		id: "vellore",
		name: "Vellore",
		nameHi: "वेल्लोर",
		state: "Tamil Nadu",
		country: "India",
		latitude: 12.9165,
		longitude: 79.1325,
		timezone: "Asia/Kolkata",
		category: "south"
	},
	{
		id: "thanjavur",
		name: "Thanjavur (Brihadisvara)",
		nameHi: "तंजாவूर (बृहदीश्वर)",
		state: "Tamil Nadu",
		country: "India",
		latitude: 10.787,
		longitude: 79.1378,
		timezone: "Asia/Kolkata",
		category: "south"
	},
	{
		id: "kochi",
		name: "Kochi",
		nameHi: "कोच्चि",
		state: "Kerala",
		country: "India",
		latitude: 9.9312,
		longitude: 76.2673,
		timezone: "Asia/Kolkata",
		category: "south"
	},
	{
		id: "thiruvananthapuram",
		name: "Thiruvananthapuram",
		nameHi: "तिरुवनंतपुरम (पद्मनाभ)",
		state: "Kerala",
		country: "India",
		latitude: 8.5241,
		longitude: 76.9366,
		timezone: "Asia/Kolkata",
		category: "south"
	},
	{
		id: "thrissur",
		name: "Thrissur",
		nameHi: "त्रिशूर",
		state: "Kerala",
		country: "India",
		latitude: 10.5276,
		longitude: 76.2144,
		timezone: "Asia/Kolkata",
		category: "south"
	},
	{
		id: "kozhikode",
		name: "Kozhikode",
		nameHi: "कोझिकोड",
		state: "Kerala",
		country: "India",
		latitude: 11.2588,
		longitude: 75.7804,
		timezone: "Asia/Kolkata",
		category: "south"
	},
	{
		id: "kollam",
		name: "Kollam",
		nameHi: "कोल्लम",
		state: "Kerala",
		country: "India",
		latitude: 8.8932,
		longitude: 76.6141,
		timezone: "Asia/Kolkata",
		category: "south"
	},
	{
		id: "palakkad",
		name: "Palakkad",
		nameHi: "पालक्काड़",
		state: "Kerala",
		country: "India",
		latitude: 10.7867,
		longitude: 76.6548,
		timezone: "Asia/Kolkata",
		category: "south"
	},
	{
		id: "kathmandu",
		name: "Kathmandu (Pashupatinath)",
		nameHi: "काठमांडू (पशुपतिनाथ)",
		state: "Bagmati",
		country: "Nepal",
		latitude: 27.7172,
		longitude: 85.324,
		timezone: "Asia/Kathmandu",
		category: "international",
		region: "South Asia"
	},
	{
		id: "paris",
		name: "Paris",
		nameHi: "पेरिस",
		state: "Île-de-France",
		country: "France",
		latitude: 48.8566,
		longitude: 2.3522,
		timezone: "Europe/Paris",
		category: "international",
		region: "Europe & United Kingdom"
	},
	{
		id: "newyork",
		name: "New York City, New York",
		nameHi: "न्यूयॉर्क सिटी (New York)",
		state: "New York",
		country: "United States",
		latitude: 40.7128,
		longitude: -74.006,
		timezone: "America/New_York",
		category: "international",
		region: "North America"
	},
	{
		id: "edison",
		name: "Edison, New Jersey",
		nameHi: "एडिसन (New Jersey)",
		state: "New Jersey",
		country: "United States",
		latitude: 40.5187,
		longitude: -74.4121,
		timezone: "America/New_York",
		category: "international",
		region: "North America"
	},
	{
		id: "jerseycity",
		name: "Jersey City, New Jersey",
		nameHi: "जर्सी सिटी (New Jersey)",
		state: "New Jersey",
		country: "United States",
		latitude: 40.7178,
		longitude: -74.0431,
		timezone: "America/New_York",
		category: "international",
		region: "North America"
	},
	{
		id: "sanjose",
		name: "San Jose, California (Silicon Valley)",
		nameHi: "सैन जोस (सिलिकॉन वैली)",
		state: "California",
		country: "United States",
		latitude: 37.3382,
		longitude: -121.8863,
		timezone: "America/Los_Angeles",
		category: "international",
		region: "North America"
	},
	{
		id: "sanfrancisco",
		name: "San Francisco, California",
		nameHi: "सैन फ्रांसिस्को (California)",
		state: "California",
		country: "United States",
		latitude: 37.7749,
		longitude: -122.4194,
		timezone: "America/Los_Angeles",
		category: "international",
		region: "North America"
	},
	{
		id: "chicago",
		name: "Chicago, Illinois",
		nameHi: "शिकागो (Illinois)",
		state: "Illinois",
		country: "United States",
		latitude: 41.8781,
		longitude: -87.6298,
		timezone: "America/Chicago",
		category: "international",
		region: "North America"
	},
	{
		id: "houston",
		name: "Houston, Texas",
		nameHi: "ह्यूस्टन (Texas)",
		state: "Texas",
		country: "United States",
		latitude: 29.7604,
		longitude: -95.3698,
		timezone: "America/Chicago",
		category: "international",
		region: "North America"
	},
	{
		id: "dallas",
		name: "Dallas, Texas",
		nameHi: "डलास (Texas)",
		state: "Texas",
		country: "United States",
		latitude: 32.7767,
		longitude: -96.797,
		timezone: "America/Chicago",
		category: "international",
		region: "North America"
	},
	{
		id: "atlanta",
		name: "Atlanta, Georgia",
		nameHi: "अटलांटा (Georgia)",
		state: "Georgia",
		country: "United States",
		latitude: 33.749,
		longitude: -84.388,
		timezone: "America/New_York",
		category: "international",
		region: "North America"
	},
	{
		id: "losangeles",
		name: "Los Angeles, California",
		nameHi: "लॉस एंजिल्स (California)",
		state: "California",
		country: "United States",
		latitude: 34.0522,
		longitude: -118.2437,
		timezone: "America/Los_Angeles",
		category: "international",
		region: "North America"
	},
	{
		id: "seattle",
		name: "Seattle, Washington",
		nameHi: "सिएटल (Washington)",
		state: "Washington",
		country: "United States",
		latitude: 47.6062,
		longitude: -122.3321,
		timezone: "America/Los_Angeles",
		category: "international",
		region: "North America"
	},
	{
		id: "brampton",
		name: "Brampton, Ontario",
		nameHi: "ब्रैम्पटन (Ontario)",
		state: "Ontario",
		country: "Canada",
		latitude: 43.7315,
		longitude: -79.7624,
		timezone: "America/Toronto",
		category: "international",
		region: "North America"
	},
	{
		id: "toronto",
		name: "Toronto, Ontario",
		nameHi: "टोरंटो (Ontario)",
		state: "Ontario",
		country: "Canada",
		latitude: 43.6532,
		longitude: -79.3832,
		timezone: "America/Toronto",
		category: "international",
		region: "North America"
	},
	{
		id: "surrey",
		name: "Surrey, British Columbia",
		nameHi: "सरे (British Columbia)",
		state: "British Columbia",
		country: "Canada",
		latitude: 49.1913,
		longitude: -122.849,
		timezone: "America/Vancouver",
		category: "international",
		region: "North America"
	},
	{
		id: "vancouver",
		name: "Vancouver, British Columbia",
		nameHi: "वैंकूवर (British Columbia)",
		state: "British Columbia",
		country: "Canada",
		latitude: 49.2827,
		longitude: -123.1207,
		timezone: "America/Vancouver",
		category: "international",
		region: "North America"
	},
	{
		id: "calgary",
		name: "Calgary, Alberta",
		nameHi: "कैलगरी (Alberta)",
		state: "Alberta",
		country: "Canada",
		latitude: 51.0447,
		longitude: -114.0719,
		timezone: "America/Edmonton",
		category: "international",
		region: "North America"
	},
	{
		id: "mississauga",
		name: "Mississauga, Ontario",
		nameHi: "मिसिसॉगा (Ontario)",
		state: "Ontario",
		country: "Canada",
		latitude: 43.589,
		longitude: -79.6441,
		timezone: "America/Toronto",
		category: "international",
		region: "North America"
	},
	{
		id: "london",
		name: "London (Wembley & Harrow)",
		nameHi: "लंदन (वेम्बली व हैरो)",
		state: "England",
		country: "United Kingdom",
		latitude: 51.5074,
		longitude: -.1278,
		timezone: "Europe/London",
		category: "international",
		region: "Europe & United Kingdom"
	},
	{
		id: "leicester",
		name: "Leicester",
		nameHi: "लीस्टर (Leicester)",
		state: "England",
		country: "United Kingdom",
		latitude: 52.6369,
		longitude: -1.1398,
		timezone: "Europe/London",
		category: "international",
		region: "Europe & United Kingdom"
	},
	{
		id: "birmingham",
		name: "Birmingham",
		nameHi: "बर्मिंघम (Birmingham)",
		state: "England",
		country: "United Kingdom",
		latitude: 52.4862,
		longitude: -1.8904,
		timezone: "Europe/London",
		category: "international",
		region: "Europe & United Kingdom"
	},
	{
		id: "manchester",
		name: "Manchester",
		nameHi: "मैनचेस्टर (Manchester)",
		state: "England",
		country: "United Kingdom",
		latitude: 53.4808,
		longitude: -2.2426,
		timezone: "Europe/London",
		category: "international",
		region: "Europe & United Kingdom"
	},
	{
		id: "coventry",
		name: "Coventry",
		nameHi: "कोवेंट्री (Coventry)",
		state: "England",
		country: "United Kingdom",
		latitude: 52.4068,
		longitude: -1.5197,
		timezone: "Europe/London",
		category: "international",
		region: "Europe & United Kingdom"
	},
	{
		id: "berlin",
		name: "Berlin",
		nameHi: "बर्लिन (Berlin)",
		state: "Berlin",
		country: "Germany",
		latitude: 52.52,
		longitude: 13.405,
		timezone: "Europe/Berlin",
		category: "international",
		region: "Europe & United Kingdom"
	},
	{
		id: "frankfurt",
		name: "Frankfurt",
		nameHi: "फ्रैंकफर्ट (Frankfurt)",
		state: "Hesse",
		country: "Germany",
		latitude: 50.1109,
		longitude: 8.6821,
		timezone: "Europe/Berlin",
		category: "international",
		region: "Europe & United Kingdom"
	},
	{
		id: "munich",
		name: "Munich",
		nameHi: "म्यूनिख (Munich)",
		state: "Bavaria",
		country: "Germany",
		latitude: 48.1351,
		longitude: 11.582,
		timezone: "Europe/Berlin",
		category: "international",
		region: "Europe & United Kingdom"
	},
	{
		id: "thehague",
		name: "The Hague",
		nameHi: "द हेग (The Hague)",
		state: "South Holland",
		country: "Netherlands",
		latitude: 52.0705,
		longitude: 4.3007,
		timezone: "Europe/Amsterdam",
		category: "international",
		region: "Europe & United Kingdom"
	},
	{
		id: "amsterdam",
		name: "Amsterdam",
		nameHi: "एम्स्टर्डम (Amsterdam)",
		state: "North Holland",
		country: "Netherlands",
		latitude: 52.3676,
		longitude: 4.9041,
		timezone: "Europe/Amsterdam",
		category: "international",
		region: "Europe & United Kingdom"
	},
	{
		id: "dubai",
		name: "Dubai",
		nameHi: "दुबई (Dubai)",
		state: "Dubai",
		country: "United Arab Emirates",
		latitude: 25.2048,
		longitude: 55.2708,
		timezone: "Asia/Dubai",
		category: "international",
		region: "Middle East"
	},
	{
		id: "abudhabi",
		name: "Abu Dhabi (BAPS Mandir)",
		nameHi: "अबू धाबी (Abu Dhabi)",
		state: "Abu Dhabi",
		country: "United Arab Emirates",
		latitude: 24.4539,
		longitude: 54.3773,
		timezone: "Asia/Dubai",
		category: "international",
		region: "Middle East"
	},
	{
		id: "sharjah",
		name: "Sharjah",
		nameHi: "शारजाह (Sharjah)",
		state: "Sharjah",
		country: "United Arab Emirates",
		latitude: 25.3463,
		longitude: 55.4209,
		timezone: "Asia/Dubai",
		category: "international",
		region: "Middle East"
	},
	{
		id: "riyadh",
		name: "Riyadh",
		nameHi: "रियाद (Riyadh)",
		state: "Riyadh",
		country: "Saudi Arabia",
		latitude: 24.7136,
		longitude: 46.6753,
		timezone: "Asia/Riyadh",
		category: "international",
		region: "Middle East"
	},
	{
		id: "jeddah",
		name: "Jeddah",
		nameHi: "जेद्दा (Jeddah)",
		state: "Makkah",
		country: "Saudi Arabia",
		latitude: 21.5433,
		longitude: 39.1728,
		timezone: "Asia/Riyadh",
		category: "international",
		region: "Middle East"
	},
	{
		id: "muscat",
		name: "Muscat",
		nameHi: "मस्कट (Muscat)",
		state: "Muscat",
		country: "Oman",
		latitude: 23.588,
		longitude: 58.3829,
		timezone: "Asia/Muscat",
		category: "international",
		region: "Middle East"
	},
	{
		id: "kuwait",
		name: "Kuwait City",
		nameHi: "कुवैत सिटी (Kuwait City)",
		state: "Al Asimah",
		country: "Kuwait",
		latitude: 29.3759,
		longitude: 47.9774,
		timezone: "Asia/Kuwait",
		category: "international",
		region: "Middle East"
	},
	{
		id: "doha",
		name: "Doha",
		nameHi: "दोहा (Doha)",
		state: "Doha",
		country: "Qatar",
		latitude: 25.2854,
		longitude: 51.531,
		timezone: "Asia/Qatar",
		category: "international",
		region: "Middle East"
	},
	{
		id: "kualalumpur",
		name: "Kuala Lumpur",
		nameHi: "कुआलालंपुर (बाटू गुफाएं)",
		state: "Federal Territory",
		country: "Malaysia",
		latitude: 3.139,
		longitude: 101.6869,
		timezone: "Asia/Kuala_Lumpur",
		category: "international",
		region: "Southeast Asia & Oceania"
	},
	{
		id: "klang",
		name: "Klang",
		nameHi: "क्लांग (Klang)",
		state: "Selangor",
		country: "Malaysia",
		latitude: 3.0449,
		longitude: 101.4456,
		timezone: "Asia/Kuala_Lumpur",
		category: "international",
		region: "Southeast Asia & Oceania"
	},
	{
		id: "penang",
		name: "Penang",
		nameHi: "पेनांग (George Town)",
		state: "Penang",
		country: "Malaysia",
		latitude: 5.4141,
		longitude: 100.3288,
		timezone: "Asia/Kuala_Lumpur",
		category: "international",
		region: "Southeast Asia & Oceania"
	},
	{
		id: "singapore",
		name: "Singapore",
		nameHi: "सिंगापुर (Singapore)",
		state: "Singapore",
		country: "Singapore",
		latitude: 1.3521,
		longitude: 103.8198,
		timezone: "Asia/Singapore",
		category: "international",
		region: "Southeast Asia & Oceania"
	},
	{
		id: "sydney",
		name: "Sydney, New South Wales",
		nameHi: "सिडनी (New South Wales)",
		state: "New South Wales",
		country: "Australia",
		latitude: -33.8688,
		longitude: 151.2093,
		timezone: "Australia/Sydney",
		category: "international",
		region: "Southeast Asia & Oceania"
	},
	{
		id: "melbourne",
		name: "Melbourne, Victoria",
		nameHi: "मेलबर्न (Victoria)",
		state: "Victoria",
		country: "Australia",
		latitude: -37.8136,
		longitude: 144.9631,
		timezone: "Australia/Melbourne",
		category: "international",
		region: "Southeast Asia & Oceania"
	},
	{
		id: "brisbane",
		name: "Brisbane, Queensland",
		nameHi: "ब्रिसबेन (Queensland)",
		state: "Queensland",
		country: "Australia",
		latitude: -27.4698,
		longitude: 153.0251,
		timezone: "Australia/Brisbane",
		category: "international",
		region: "Southeast Asia & Oceania"
	},
	{
		id: "perth",
		name: "Perth, Western Australia",
		nameHi: "पर्थ (Western Australia)",
		state: "Western Australia",
		country: "Australia",
		latitude: -31.9505,
		longitude: 115.8605,
		timezone: "Australia/Perth",
		category: "international",
		region: "Southeast Asia & Oceania"
	},
	{
		id: "auckland",
		name: "Auckland",
		nameHi: "ऑकलैंड (Auckland)",
		state: "Auckland",
		country: "New Zealand",
		latitude: -36.8485,
		longitude: 174.7633,
		timezone: "Pacific/Auckland",
		category: "international",
		region: "Southeast Asia & Oceania"
	},
	{
		id: "wellington",
		name: "Wellington",
		nameHi: "वेलिंगटन (Wellington)",
		state: "Wellington",
		country: "New Zealand",
		latitude: -41.2865,
		longitude: 174.7762,
		timezone: "Pacific/Auckland",
		category: "international",
		region: "Southeast Asia & Oceania"
	},
	{
		id: "portlouis",
		name: "Port Louis",
		nameHi: "पोर्ट लुईस (Port Louis)",
		state: "Port Louis",
		country: "Mauritius",
		latitude: -20.1609,
		longitude: 57.5012,
		timezone: "Indian/Mauritius",
		category: "international",
		region: "Historic Diaspora Hubs"
	},
	{
		id: "vacoas",
		name: "Vacoas-Phoenix",
		nameHi: "वाकोआस-फ़ीनिक्स (Vacoas-Phoenix)",
		state: "Plaines Wilhems",
		country: "Mauritius",
		latitude: -20.2974,
		longitude: 57.4988,
		timezone: "Indian/Mauritius",
		category: "international",
		region: "Historic Diaspora Hubs"
	},
	{
		id: "suva",
		name: "Suva",
		nameHi: "सुवा (Suva)",
		state: "Central Division",
		country: "Fiji",
		latitude: -18.1416,
		longitude: 178.4419,
		timezone: "Pacific/Fiji",
		category: "international",
		region: "Historic Diaspora Hubs"
	},
	{
		id: "nadi",
		name: "Nadi",
		nameHi: "नादी (Nadi)",
		state: "Western Division",
		country: "Fiji",
		latitude: -17.8065,
		longitude: 177.415,
		timezone: "Pacific/Fiji",
		category: "international",
		region: "Historic Diaspora Hubs"
	},
	{
		id: "durban",
		name: "Durban",
		nameHi: "डरबन (Durban)",
		state: "KwaZulu-Natal",
		country: "South Africa",
		latitude: -29.8587,
		longitude: 31.0218,
		timezone: "Africa/Johannesburg",
		category: "international",
		region: "Historic Diaspora Hubs"
	},
	{
		id: "johannesburg",
		name: "Johannesburg",
		nameHi: "जोहान्सबर्ग (Johannesburg)",
		state: "Gauteng",
		country: "South Africa",
		latitude: -26.2041,
		longitude: 28.0473,
		timezone: "Africa/Johannesburg",
		category: "international",
		region: "Historic Diaspora Hubs"
	},
	{
		id: "chaguanas",
		name: "Chaguanas",
		nameHi: "चागुआनास (Chaguanas)",
		state: "Borough of Chaguanas",
		country: "Trinidad and Tobago",
		latitude: 10.5167,
		longitude: -61.4114,
		timezone: "America/Port_of_Spain",
		category: "international",
		region: "Historic Diaspora Hubs"
	},
	{
		id: "portofspain",
		name: "Port of Spain",
		nameHi: "पोर्ट ऑफ स्पेन (Port of Spain)",
		state: "City of Port of Spain",
		country: "Trinidad and Tobago",
		latitude: 10.6549,
		longitude: -61.5019,
		timezone: "America/Port_of_Spain",
		category: "international",
		region: "Historic Diaspora Hubs"
	},
	{
		id: "georgetown",
		name: "Georgetown",
		nameHi: "जॉर्जटाउन (Georgetown)",
		state: "Demerara-Mahaica",
		country: "Guyana",
		latitude: 6.8013,
		longitude: -58.1551,
		timezone: "America/Guyana",
		category: "international",
		region: "Historic Diaspora Hubs"
	}
];
var TITHI_NAMES = [
	"Pratipada",
	"Dwitiya",
	"Tritiya",
	"Chaturthi",
	"Panchami",
	"Shashthi",
	"Saptami",
	"Ashtami",
	"Navami",
	"Dashami",
	"Ekadashi",
	"Dwadashi",
	"Trayodashi",
	"Chaturdashi",
	"Purnima",
	"Pratipada",
	"Dwitiya",
	"Tritiya",
	"Chaturthi",
	"Panchami",
	"Shashthi",
	"Saptami",
	"Ashtami",
	"Navami",
	"Dashami",
	"Ekadashi",
	"Dwadashi",
	"Trayodashi",
	"Chaturdashi",
	"Amavasya"
];
var NAKSHATRA_NAMES = [
	"Ashwini",
	"Bharani",
	"Krittika",
	"Rohini",
	"Mrigashirsha",
	"Ardra",
	"Punarvasu",
	"Pushya",
	"Ashlesha",
	"Magha",
	"Purva Phalguni",
	"Uttara Phalguni",
	"Hasta",
	"Chitra",
	"Swati",
	"Vishakha",
	"Anuradha",
	"Jyeshtha",
	"Mula",
	"Purva Ashadha",
	"Uttara Ashadha",
	"Shravana",
	"Dhanishta",
	"Shatabhisha",
	"Purva Bhadrapada",
	"Uttara Bhadrapada",
	"Revati"
];
var YOGA_NAMES = [
	"Vishkambha",
	"Priti",
	"Ayushman",
	"Saubhagya",
	"Shobhana",
	"Atiganda",
	"Sukarma",
	"Dhriti",
	"Shula",
	"Ganda",
	"Vriddhi",
	"Dhruva",
	"Vyaghata",
	"Harshana",
	"Vajra",
	"Siddhi",
	"Vyatipata",
	"Variyan",
	"Parigha",
	"Shiva",
	"Siddha",
	"Sadhya",
	"Shubha",
	"Shukla",
	"Brahma",
	"Indra",
	"Vaidhriti"
];
var KARANA_NAMES = [
	"Bava",
	"Balava",
	"Kaulava",
	"Taitila",
	"Garija",
	"Vanija",
	"Vishti (Bhadra)",
	"Shakuni",
	"Chatushpada",
	"Naga",
	"Kintughna"
];
var HINDU_MONTHS = [
	"Chaitra",
	"Vaishakha",
	"Jyeshtha",
	"Ashadha",
	"Shravana",
	"Bhadrapada",
	"Ashvina",
	"Kartika",
	"Margashirsha",
	"Pausha",
	"Magha",
	"Phalguna"
];
function getJulianDay(year, month, day) {
	if (month <= 2) {
		year -= 1;
		month += 12;
	}
	const A = Math.floor(year / 100);
	const B = 2 - A + Math.floor(A / 4);
	return Math.floor(365.25 * (year + 4716)) + Math.floor(30.6001 * (month + 1)) + day + B - 1524.5;
}
function calculateSunTimes(date, lat, lon) {
	const dayOfYear = Math.floor((date.getTime() - new Date(date.getFullYear(), 0, 0).getTime()) / 864e5);
	const declination = 23.45 * Math.sin(360 / 365 * (dayOfYear - 81) * Math.PI / 180);
	const latRad = lat * Math.PI / 180;
	const decRad = declination * Math.PI / 180;
	const cosH = -Math.tan(latRad) * Math.tan(decRad);
	const hourAngle = Math.acos(Math.max(-1, Math.min(1, cosH))) * 180 / Math.PI;
	const solarNoonMinutes = 720 + (82.5 - lon) * 4;
	const halfDayMinutes = hourAngle / 15 * 60;
	const sunriseMinutes = solarNoonMinutes - halfDayMinutes;
	const sunsetMinutes = solarNoonMinutes + halfDayMinutes;
	const toTimeString = (mins) => {
		const totalM = Math.floor(mins);
		const h = Math.floor(totalM / 60);
		const m = totalM % 60;
		const period = h >= 12 ? "PM" : "AM";
		return `${(h % 12 === 0 ? 12 : h % 12).toString().padStart(2, "0")}:${m.toString().padStart(2, "0")} ${period}`;
	};
	return {
		sunriseMins: sunriseMinutes,
		sunsetMins: sunsetMinutes,
		sunrise: toTimeString(sunriseMinutes),
		sunset: toTimeString(sunsetMinutes)
	};
}
function calculateMoonTimes(date, lat, lon, tithiNum) {
	const baseRiseMins = (360 + (tithiNum - 1) * 48) % 1440;
	const baseSetMins = (baseRiseMins + 720) % 1440;
	const toTimeString = (mins) => {
		const h = Math.floor(mins / 60);
		const m = Math.floor(mins % 60);
		const period = h >= 12 ? "PM" : "AM";
		return `${(h % 12 === 0 ? 12 : h % 12).toString().padStart(2, "0")}:${m.toString().padStart(2, "0")} ${period}`;
	};
	return {
		moonrise: toTimeString(baseRiseMins),
		moonset: toTimeString(baseSetMins)
	};
}
function getChoghadiyas(dayOfWeek, sunriseMins, sunsetMins) {
	const DAY_ORDERS = {
		0: [
			"Udveg",
			"Chal",
			"Labh",
			"Amrit",
			"Kaal",
			"Shubh",
			"Rog",
			"Udveg"
		],
		1: [
			"Amrit",
			"Kaal",
			"Shubh",
			"Rog",
			"Udveg",
			"Chal",
			"Labh",
			"Amrit"
		],
		2: [
			"Rog",
			"Udveg",
			"Chal",
			"Labh",
			"Amrit",
			"Kaal",
			"Shubh",
			"Rog"
		],
		3: [
			"Labh",
			"Amrit",
			"Kaal",
			"Shubh",
			"Rog",
			"Udveg",
			"Chal",
			"Labh"
		],
		4: [
			"Shubh",
			"Rog",
			"Udveg",
			"Chal",
			"Labh",
			"Amrit",
			"Kaal",
			"Shubh"
		],
		5: [
			"Chal",
			"Labh",
			"Amrit",
			"Kaal",
			"Shubh",
			"Rog",
			"Udveg",
			"Chal"
		],
		6: [
			"Kaal",
			"Shubh",
			"Rog",
			"Udveg",
			"Chal",
			"Labh",
			"Amrit",
			"Kaal"
		]
	};
	const NIGHT_ORDERS = {
		0: [
			"Shubh",
			"Amrit",
			"Chal",
			"Rog",
			"Kaal",
			"Labh",
			"Udveg",
			"Shubh"
		],
		1: [
			"Chal",
			"Rog",
			"Kaal",
			"Labh",
			"Udveg",
			"Shubh",
			"Amrit",
			"Chal"
		],
		2: [
			"Kaal",
			"Labh",
			"Udveg",
			"Shubh",
			"Amrit",
			"Chal",
			"Rog",
			"Kaal"
		],
		3: [
			"Udveg",
			"Shubh",
			"Amrit",
			"Chal",
			"Rog",
			"Kaal",
			"Labh",
			"Udveg"
		],
		4: [
			"Amrit",
			"Chal",
			"Rog",
			"Kaal",
			"Labh",
			"Udveg",
			"Shubh",
			"Amrit"
		],
		5: [
			"Rog",
			"Kaal",
			"Labh",
			"Udveg",
			"Shubh",
			"Amrit",
			"Chal",
			"Rog"
		],
		6: [
			"Labh",
			"Udveg",
			"Shubh",
			"Amrit",
			"Chal",
			"Rog",
			"Kaal",
			"Labh"
		]
	};
	const RULERS = {
		Amrit: "Moon",
		Shubh: "Jupiter",
		Labh: "Mercury",
		Chal: "Venus",
		Rog: "Mars",
		Kaal: "Saturn",
		Udveg: "Sun"
	};
	const NATURES = {
		Amrit: "Auspicious",
		Shubh: "Auspicious",
		Labh: "Auspicious",
		Chal: "Neutral",
		Rog: "Inauspicious",
		Kaal: "Inauspicious",
		Udveg: "Inauspicious"
	};
	const daySlotDuration = (sunsetMins - sunriseMins) / 8;
	const nightSlotDuration = (1440 - (sunsetMins - sunriseMins)) / 8;
	const formatSlotTime = (m) => {
		let normalized = (m % 1440 + 1440) % 1440;
		const hour = Math.floor(normalized / 60);
		const minute = Math.floor(normalized % 60);
		const period = hour >= 12 ? "PM" : "AM";
		return `${(hour % 12 === 0 ? 12 : hour % 12).toString().padStart(2, "0")}:${minute.toString().padStart(2, "0")} ${period}`;
	};
	return {
		day: DAY_ORDERS[dayOfWeek].map((name, i) => {
			const start = sunriseMins + i * daySlotDuration;
			const end = start + daySlotDuration;
			return {
				name,
				ruler: RULERS[name],
				nature: NATURES[name],
				start: formatSlotTime(start),
				end: formatSlotTime(end)
			};
		}),
		night: NIGHT_ORDERS[dayOfWeek].map((name, i) => {
			const start = sunsetMins + i * nightSlotDuration;
			const end = start + nightSlotDuration;
			return {
				name,
				ruler: RULERS[name],
				nature: NATURES[name],
				start: formatSlotTime(start),
				end: formatSlotTime(end)
			};
		})
	};
}
function calculateInauspiciousPeriods(dayOfWeek, sunriseMins, sunsetMins) {
	const partDuration = (sunsetMins - sunriseMins) / 8;
	const rahuSlots = [
		8,
		2,
		7,
		5,
		6,
		4,
		3
	];
	const yamaSlots = [
		5,
		4,
		3,
		2,
		1,
		7,
		6
	];
	const gulikaSlots = [
		7,
		6,
		5,
		4,
		3,
		2,
		1
	];
	const toRange = (slotIndex) => {
		const start = sunriseMins + (slotIndex - 1) * partDuration;
		const end = start + partDuration;
		const toStr = (mins) => {
			const h = Math.floor(mins / 60);
			const m = Math.floor(mins % 60);
			const period = h >= 12 ? "PM" : "AM";
			return `${(h % 12 === 0 ? 12 : h % 12).toString().padStart(2, "0")}:${m.toString().padStart(2, "0")} ${period}`;
		};
		return {
			start: toStr(start),
			end: toStr(end)
		};
	};
	const noonMins = (sunriseMins + sunsetMins) / 2;
	const abhijitStart = noonMins - 24;
	const abhijitEnd = noonMins + 24;
	const toStr = (mins) => {
		const h = Math.floor(mins / 60);
		const m = Math.floor(mins % 60);
		const period = h >= 12 ? "PM" : "AM";
		return `${(h % 12 === 0 ? 12 : h % 12).toString().padStart(2, "0")}:${m.toString().padStart(2, "0")} ${period}`;
	};
	return {
		rahuKaal: toRange(rahuSlots[dayOfWeek]),
		yamaganda: toRange(yamaSlots[dayOfWeek]),
		gulikaKaal: toRange(gulikaSlots[dayOfWeek]),
		abhijitMuhurat: {
			start: toStr(abhijitStart),
			end: toStr(abhijitEnd)
		},
		brahmaMuhurat: {
			start: toStr(sunriseMins - 96),
			end: toStr(sunriseMins - 48)
		}
	};
}
function getPanchangForDate(dateObj, cityId = "delhi") {
	const city = CITIES.find((c) => c.id === cityId) || CITIES[0];
	const year = dateObj.getFullYear();
	const month = dateObj.getMonth() + 1;
	const day = dateObj.getDate();
	const dayOfWeek = dateObj.getDay();
	const d = getJulianDay(year, month, day) - 2451545;
	const sunMeanLong = (280.46 + .9856474 * d) % 360;
	const moonMeanLong = (218.316 + 13.176396 * d) % 360;
	const normSun = (sunMeanLong + 360) % 360;
	const normMoon = (moonMeanLong + 360) % 360;
	const elongation = (normMoon - normSun + 360) % 360;
	const tithiIndex = Math.floor(elongation / 12);
	const tithiNum = tithiIndex + 1;
	const paksha = tithiNum <= 15 ? "Shukla" : "Krishna";
	const tithiName = TITHI_NAMES[tithiIndex];
	const nakshatraIndex = Math.floor(normMoon / (360 / 27)) % 27;
	const nakshatraName = NAKSHATRA_NAMES[nakshatraIndex];
	const yogaIndex = Math.floor((normSun + normMoon) % 360 / (360 / 27)) % 27;
	const yogaName = YOGA_NAMES[yogaIndex];
	let karanaIndex = 0;
	const halfTithi = Math.floor(elongation / 6);
	if (halfTithi === 0) karanaIndex = 10;
	else if (halfTithi >= 57) karanaIndex = 7 + (halfTithi - 57);
	else karanaIndex = (halfTithi - 1) % 7;
	const karanaName = KARANA_NAMES[karanaIndex];
	const { sunriseMins, sunsetMins, sunrise, sunset } = calculateSunTimes(dateObj, city.latitude, city.longitude);
	const { moonrise, moonset } = calculateMoonTimes(dateObj, city.latitude, city.longitude, tithiNum);
	const choghadiya = getChoghadiyas(dayOfWeek, sunriseMins, sunsetMins);
	const inauspicious = calculateInauspiciousPeriods(dayOfWeek, sunriseMins, sunsetMins);
	const monthOffset = (month + 9) % 12;
	const hinduMonthAmavasyant = HINDU_MONTHS[monthOffset];
	const hinduMonthPurnimant = paksha === "Krishna" && tithiNum > 15 ? HINDU_MONTHS[(monthOffset + 1) % 12] : hinduMonthAmavasyant;
	const vikramSamvat = year + 57;
	const shakaSamvat = year - 78;
	const ayana = month >= 1 && month <= 6 ? "Uttarayana" : "Dakshinayana";
	const ritu = [
		"Shishira (Winter)",
		"Vasanta (Spring)",
		"Grishma (Summer)",
		"Varsha (Monsoon)",
		"Sharad (Autumn)",
		"Hemanta (Pre-Winter)"
	][Math.floor((month - 1) / 2) % 6];
	return {
		date: `${year.toString()}-${month.toString().padStart(2, "0")}-${day.toString().padStart(2, "0")}`,
		dayOfWeek: [
			"Sunday (Ravivara)",
			"Monday (Somavara)",
			"Tuesday (Mangalavara)",
			"Wednesday (Budhavara)",
			"Thursday (Guruvara)",
			"Friday (Shukravara)",
			"Saturday (Shanivara)"
		][dayOfWeek],
		tithi: {
			name: tithiName,
			number: tithiNum,
			paksha
		},
		nakshatra: {
			name: nakshatraName,
			number: nakshatraIndex + 1
		},
		yoga: {
			name: yogaName,
			number: yogaIndex + 1
		},
		karana: {
			name: karanaName,
			number: karanaIndex + 1
		},
		hinduMonthAmavasyant,
		hinduMonthPurnimant,
		shakaSamvat,
		vikramSamvat,
		ritu,
		ayana,
		sunrise,
		sunset,
		moonrise,
		moonset,
		...inauspicious,
		choghadiya,
		city
	};
}
// src/data/calendarData.ts
var FESTIVALS_2027 = [
	{
		id: "makar-sankranti-2027",
		slug: "makar-sankranti-2027",
		name: "Makar Sankranti",
		nameHi: "मकर संक्रांति",
		nameRegional: {
			mr: "मकर संक्रांत",
			gu: "ઉત્તરાયણ",
			te: "మకర సంక్రాంతి",
			ta: "தை பொங்கல்",
			kn: "ಮಕರ ಸಂಕ್ರಾಂತಿ",
			bn: "পৌষ সংক্রান্তি"
		},
		date2027: "2027-01-14",
		dayOfWeek2027: "Thursday",
		category: "Sankranti",
		deity: "Surya Dev",
		tithiText: "Magha Krishna Saptami",
		hinduMonth: "Pausha / Magha",
		summary: "Makar Sankranti marks the auspicious transition of the Sun into the zodiac sign of Makara (Capricorn) and the beginning of Uttarayana, the six-month auspicious journey of the Sun northward.",
		significance: "Celebrated across India under regional names such as Pongal in Tamil Nadu, Uttarayan in Gujarat, Maghi in Punjab, and Poush Sankranti in Bengal. It is considered an exceptionally holy time for sacred river baths (Snana), charity (Daana), flying kites, and preparing sesame and jaggery delicacies.",
		rituals: [
			"Holy bath in the Ganga, Yamuna, Godavari, or Kaveri at sunrise",
			"Arghya offering of water, red flowers, and unbroken rice (Akshat) to Surya Dev",
			"Donation of warm clothing, sesame seeds (Til), jaggery (Gud), and khichdi to the needy",
			"Preparation of Tilgul (Til-Gud ladoos) exchanging the greeting: \"Tilgul ghya, god god bola\""
		],
		pujaVidhi: "Take a bath during the Sankranti Punya Kaal. Face east towards the rising sun and chant the Surya Gayatri mantra or Aditya Hridaya Stotram while pouring water from a copper vessel.",
		shubhMuhurat: "Punya Kaal: 07:15 AM to 12:45 PM | Maha Punya Kaal: 07:15 AM to 09:05 AM",
		regions: [
			"Pan-India",
			"Maharashtra",
			"Gujarat",
			"Tamil Nadu",
			"Andhra Pradesh",
			"Bengal",
			"Punjab"
		]
	},
	{
		id: "vasant-panchami-2027",
		slug: "vasant-panchami-2027",
		name: "Vasant Panchami (Saraswati Puja)",
		nameHi: "बसंत पंचमी",
		nameRegional: {
			mr: "वसंत पंचमी",
			bn: "সরস্বতী পূজা",
			te: "వసంత పంచమి"
		},
		date2027: "2027-02-11",
		dayOfWeek2027: "Thursday",
		category: "Deity",
		deity: "Maa Saraswati",
		tithiText: "Magha Shukla Panchami",
		hinduMonth: "Magha",
		summary: "Vasant Panchami heralds the arrival of spring (Vasant Ritu) and is devoted to Maa Saraswati, the goddess of wisdom, learning, music, arts, and speech.",
		significance: "Regarded as an Abujha Muhurat (an inherently auspicious day requiring no astrological calculation for starting education, weddings, or Griha Pravesh). Young children are initiated into formal learning via the sacred Vidhyarambham / Akshar Abhyasam ceremony.",
		rituals: [
			"Wearing yellow clothing symbolizing energy and spring mustard blooms",
			"Placing notebooks, musical instruments, and pens at the feet of Goddess Saraswati",
			"Offering yellow flowers (Marigold, Palash) and yellow saffron sweet rice (Kesar Chawal)",
			"Vidhyarambham ritual for toddlers"
		],
		pujaVidhi: "Invoke Maa Saraswati with white and yellow flowers, chandan, and akshat. Recite the Saraswati Vandana: \"Ya Kundendu Tushara Hara Dhavala\".",
		shubhMuhurat: "Puja Muhurat: 07:05 AM to 12:35 PM",
		regions: [
			"Pan-India",
			"West Bengal",
			"Bihar",
			"Uttar Pradesh",
			"Maharashtra",
			"Odisha"
		]
	},
	{
		id: "maha-shivratri-2027",
		slug: "maha-shivratri-2027",
		name: "Maha Shivratri",
		nameHi: "महाशिवरात्रि",
		nameRegional: {
			mr: "महाशिवरात्र",
			gu: "મહા શિવરાત્રી",
			te: "మహా శివరాత్రి",
			ta: "மகா சிவராத்திரி",
			kn: "ಮಹಾ ಶಿವರಾತ್ರಿ"
		},
		date2027: "2027-02-25",
		dayOfWeek2027: "Thursday",
		category: "Major",
		deity: "Bhagwan Shiva",
		tithiText: "Phalguna Krishna Chaturdashi",
		hinduMonth: "Phalguna (Magha in Amavasyant)",
		summary: "The great night of Bhagwan Shiva celebrating the cosmic dance of creation, preservation, and destruction (Tandava) and the divine wedding of Shiva and Devi Parvati.",
		significance: "Devotees observe a strict day-and-night vigil (Jagaran) and fast. Spiritual seekers recognize this night as the alignment of planetary forces that facilitate an effortless natural surge of spiritual energy along the human spine.",
		rituals: [
			"Continuous Maha Shivratri Vrat (Nirjala or Phalahar)",
			"Char Pahar Abhishek: Rudrabhishekam performed during four quarters of the night with Milk, Curd, Ghee, Honey, and Gangajal",
			"Offering sacred Bilva patra (Bel leaves), Dhatura, Bhasma, and white flowers",
			"Night-long chanting of \"Om Namah Shivaya\" and the Maha Mrityunjaya Mantra"
		],
		pujaVidhi: "Perform continuous Abhishek on the Shiva Lingam. Bel leaves must be offered smooth side down with three leaflets intact.",
		shubhMuhurat: "Nishita Kaal Puja: 12:08 AM to 12:58 AM (Midnight of Feb 25-26)",
		regions: [
			"Pan-India",
			"Kashmir",
			"Uttar Pradesh",
			"Maharashtra",
			"Karnataka",
			"Tamil Nadu",
			"Gujarat"
		]
	},
	{
		id: "holi-2027",
		slug: "holi-2027",
		name: "Holi (Rangwali Holi)",
		nameHi: "होली",
		nameRegional: {
			mr: "धूलिवंदन / होळी",
			gu: "હોળી ધુળેટી",
			bn: "দোল যাত্রা",
			te: "హోళీ"
		},
		date2027: "2027-03-22",
		dayOfWeek2027: "Monday",
		category: "Major",
		deity: "Bhagwan Krishna & Vishnu",
		tithiText: "Chaitra Krishna Pratipada (Holika Dahan on Phalguna Purnima)",
		hinduMonth: "Phalguna / Chaitra",
		summary: "The radiant festival of colors celebrating the victory of divine devotion over demonic tyranny (Bhakt Prahlad and Holika) and the divine love of Radha and Krishna.",
		significance: "Holika Dahan is lit on the eve of Phalguna Purnima to purge negative energies and impurities. The following day, Rangwali Holi (Dhulandi/Dhuleti), unites communities in joyous celebration with herbal colors (Gulal), traditional music, and sweets like Gujiya.",
		rituals: [
			"Holika Dahan fire ritual with coconut, cow dung cakes, wheat stalks, and sugarcane",
			"Exchanging organic gulal and greeting neighbors and elders",
			"Preparation of traditional sweets: Gujiya, Mathri, Thandai, and Malpua",
			"Dol Jatra celebration with Radha Krishna deities in Bengal and Odisha"
		],
		pujaVidhi: "Worship Holika with Akshat, flowers, turmeric, and sweets before lighting the bonfire in the evening during the auspicious Muhurat after Bhadra.",
		shubhMuhurat: "Holika Dahan Muhurat (March 21): 06:35 PM to 08:55 PM",
		regions: [
			"Pan-India",
			"North India",
			"Maharashtra",
			"Bengal",
			"Braj (Mathura-Vrindavan)"
		]
	},
	{
		id: "gudi-padwa-2027",
		slug: "gudi-padwa-ugadi-2027",
		name: "Gudi Padwa / Ugadi (Chaitra Navratri Day 1)",
		nameHi: "गुड़ी पड़वा / उगादी",
		nameRegional: {
			mr: "गुढी पाडवा",
			te: "ఉగాది",
			kn: "ಯುಗಾದಿ",
			gu: "ચૈત્રી નવરાત્રી"
		},
		date2027: "2027-04-07",
		dayOfWeek2027: "Wednesday",
		category: "Major",
		deity: "Bhagwan Brahma, Rama, Maa Durga",
		tithiText: "Chaitra Shukla Pratipada",
		hinduMonth: "Chaitra",
		summary: "Traditional Hindu New Year marking the dawn of Vikram Samvat 2084 and Shalivahana Shaka 1949. Also marks the commencement of the sacred 9-day Chaitra Navratri festival.",
		significance: "According to the Brahma Purana, Lord Brahma created the universe on this sacred day. In Maharashtra, homes hoist the triumphant Gudi (copper pot wrapped in bright silk, neem leaves, and sugar crystals) to commemorate victory and prosperity. In Andhra Pradesh, Telangana, and Karnataka, people prepare the six-taste Ugadi Pachadi reflecting life experiences.",
		rituals: [
			"Early oil bath and wearing auspicious traditional garments",
			"Erection of the Gudi at the entrance or balcony on the right side",
			"Consuming Neem leaves with jaggery to cultivate balance of health and emotions",
			"Ghatasthapana (Kalash Sthapana) for Chaitra Navratri",
			"Panchanga Sravanam: Listening to the predictions of the new Vedic year"
		],
		pujaVidhi: "Perform Ghatasthapana facing East or North. Sow barley (Jowar/Jau) seeds in clean soil, invoke Maa Shailaputri, and light the Akhand Jyot.",
		shubhMuhurat: "Ghatasthapana Muhurat: 06:12 AM to 10:18 AM",
		regions: [
			"Maharashtra",
			"Karnataka",
			"Andhra Pradesh",
			"Telangana",
			"Goa",
			"North India"
		]
	},
	{
		id: "ram-navami-2027",
		slug: "ram-navami-2027",
		name: "Ram Navami",
		nameHi: "राम नवमी",
		nameRegional: {
			mr: "राम नवमी",
			te: "శ్రీరామ నవమి",
			ta: "ஸ்ரீ ராம நவமி"
		},
		date2027: "2027-04-16",
		dayOfWeek2027: "Friday",
		category: "Deity",
		deity: "Maryada Purushottam Bhagwan Rama",
		tithiText: "Chaitra Shukla Navami",
		hinduMonth: "Chaitra",
		summary: "The auspicious appearance day of Maryada Purushottam Lord Rama, the seventh avatar of Bhagwan Vishnu, born at midday in Ayodhya to King Dasharatha and Queen Kausalya.",
		significance: "Concludes the nine-day Chaitra Navratri fast. Midday (Madhyahna Kaal) sees grand celebrations in Ayodhya, Bhadrachalam, and worldwide temples with Ram Janma Kirtan, panchamrit distribution, and reading of the Ramcharitmanas.",
		rituals: [
			"Fast throughout the day until Madhyahna (noon)",
			"Shri Ram Janma celebration at 12:00 noon with conch blowing and flower showers",
			"Reading and continuous recitation of the Valmiki Ramayana or Sundarkand",
			"Kanya Pujan (Nine young girls worshipped as forms of Maa Durga) concluding Navratri"
		],
		pujaVidhi: "Bathe the deity of infant Rama with Panchamrit, dress in pitambar (yellow silk), offer tulsi leaves and peda, and rock the baby cradle chanting \"Bhaye Pragat Kripala\".",
		shubhMuhurat: "Madhyahna Ram Janma Muhurat: 11:04 AM to 01:34 PM (Peak: 12:19 PM)",
		regions: [
			"Pan-India",
			"Ayodhya",
			"North India",
			"Andhra Pradesh",
			"Maharashtra"
		]
	},
	{
		id: "akshaya-tritiya-2027",
		slug: "akshaya-tritiya-2027",
		name: "Akshaya Tritiya (Akha Teej)",
		nameHi: "अक्षय तृतीया",
		nameRegional: {
			mr: "अक्षय्य तृतीया",
			gu: "અખા ત્રીજ",
			bn: "অক্ষয় তৃতীয়া",
			te: "అక్షయ తృతీయ"
		},
		date2027: "2027-05-09",
		dayOfWeek2027: "Sunday",
		category: "Major",
		deity: "Bhagwan Vishnu, Maa Lakshmi, Parashurama",
		tithiText: "Vaishakha Shukla Tritiya",
		hinduMonth: "Vaishakha",
		summary: "Akshaya means \"never diminishing\" or eternal. Any auspicious deed, charity, gold purchase, or spiritual japa begun on this sacred day yields infinite, imperishable blessings.",
		significance: "Marks the Treta Yuga commencement and the Jayanti of Bhagwan Parashurama. On this day, Ved Vyasa and Ganesha began writing the Mahabharata, and the portals of the revered Badrinath Temple are opened.",
		rituals: [
			"Purchasing gold, silver, property, or investment assets as tokens of unending prosperity",
			"Daana (charity) of earthenware water pots (Ghat/Kalash), barley, food grains, umbrellas, and hand fans",
			"Lakshmi-Narayana Puja with fresh yellow lotus and sandalwood",
			"Beginning new ventures, shops, or contracts without needing individual kundli checking"
		],
		pujaVidhi: "Install photos of Lakshmi Narayana. Offer yellow clothes, water pot with mango leaves, and chant Sri Suktam or Vishnu Sahasranama.",
		shubhMuhurat: "Puja Muhurat: 05:42 AM to 12:15 PM | Gold Purchase: Entire day",
		regions: [
			"Pan-India",
			"Maharashtra",
			"Gujarat",
			"Rajasthan",
			"Karnataka",
			"Bengal"
		]
	},
	{
		id: "raksha-bandhan-2027",
		slug: "raksha-bandhan-2027",
		name: "Raksha Bandhan",
		nameHi: "रक्षाबंधन",
		nameRegional: {
			mr: "राखी पौर्णिमा / नारळी पौर्णिमा",
			gu: "રક્ષાબંધન",
			te: "రాఖీ పౌర్ణమి"
		},
		date2027: "2027-08-17",
		dayOfWeek2027: "Tuesday",
		category: "Major",
		deity: "Surya, Varuna, Vishnu",
		tithiText: "Shravana Shukla Purnima",
		hinduMonth: "Shravana",
		summary: "Celebration of the sacred bond of love, care, and protection between brothers and sisters. Also celebrated in coastal Maharashtra as Narali Purnima by offering coconuts to Lord Varuna.",
		significance: "Sisters tie the protective sacred thread (Rakhi) on the right wrists of their brothers, praying for their long life and happiness, while brothers take a vow to protect their sisters through all adversity. Brahmins also perform Upakarma (changing the sacred thread / Yagnopavita).",
		rituals: [
			"Tying of Rakhi on the auspicious Aparahna or Pradosh Kaal avoiding Bhadra",
			"Applying Tilak of roli and akshat on brother's forehead and performing Aarti",
			"Narali Purnima coconut offering by fishing communities in Maharashtra",
			"Rigveda and Yajurveda Upakarma rituals by sacred thread wearers"
		],
		pujaVidhi: "Tie Rakhi chanting: \"Yena baddho Bali raja danavendro mahabalah, Tena twam anubadhnami rakshe ma chala ma chala\".",
		shubhMuhurat: "Rakhi Tying Muhurat: 01:45 PM to 08:32 PM (Free from Bhadra shadow)",
		regions: [
			"Pan-India",
			"Maharashtra",
			"North India",
			"Gujarat",
			"Madhya Pradesh"
		]
	},
	{
		id: "krishna-janmashtami-2027",
		slug: "krishna-janmashtami-2027",
		name: "Krishna Janmashtami",
		nameHi: "कृष्ण जन्माष्टमी",
		nameRegional: {
			mr: "गोकुळाष्टमी / दहीहंडी",
			gu: "જન્માષ્ટમી",
			te: "శ్రీ కృష్ణ జన్మాష్టమి",
			ta: "கோகுலாஷ்டமி"
		},
		date2027: "2027-08-25",
		dayOfWeek2027: "Wednesday",
		category: "Major",
		deity: "Bhagwan Shri Krishna",
		tithiText: "Bhadrapada Krishna Ashtami (Rohini Nakshatra)",
		hinduMonth: "Bhadrapada (Shravana in Amavasyant)",
		summary: "The birth celebration of Bhagwan Krishna, the supreme avatar who revealed the timeless wisdom of the Bhagavad Gita on the battlefield of Kurukshetra.",
		significance: "Celebrated at midnight with immense devotion. Devotees keep a fast, decorate infant Krishna in swings (Jhula), prepare 56 Bhog offerings, and celebrate Dahi Handi human pyramids next morning in Maharashtra to reenact Krishna's playful childhood in Gokul.",
		rituals: [
			"Nishita Kaal midnight celebration with Panchamrit Abhishek",
			"Dressing Laddu Gopal with peacock feather (Mor Pankh) and fresh floral clothes",
			"Preparing Makhan-Mishri, Panjiri, and Chappan Bhog",
			"Singing Hare Krishna Maha-Mantra and reading the 10th Canto of Srimad Bhagavatam",
			"Dahi Handi celebrations on the following day (Gopal Kala)"
		],
		pujaVidhi: "At 12:00 AM midnight, bathe the deity in milk, yogurt, honey, ghee, and Gangajal. Chant Krishna Ashtakam and offer tulsi leaves with fresh white butter.",
		shubhMuhurat: "Nishita Puja Kaal: 11:58 PM to 12:44 AM (Midnight of Aug 25-26)",
		regions: [
			"Pan-India",
			"Mathura-Vrindavan",
			"Maharashtra",
			"Gujarat (Dwarka)",
			"Kerala",
			"Bengal"
		]
	},
	{
		id: "ganesh-chaturthi-2027",
		slug: "ganesh-chaturthi-2027",
		name: "Ganesh Chaturthi (Vinayaka Chavithi)",
		nameHi: "गणेश चतुर्थी",
		nameRegional: {
			mr: "गणेशोत्सव",
			te: "వినాయక చవితి",
			ta: "விநாயகர் சதுர்த்தி",
			kn: "ಗಣೇಶ ಚತುರ್ಥಿ"
		},
		date2027: "2027-09-05",
		dayOfWeek2027: "Sunday",
		category: "Major",
		deity: "Vighnaharta Bhagwan Ganesha",
		tithiText: "Bhadrapada Shukla Chaturthi",
		hinduMonth: "Bhadrapada",
		summary: "The grand 10-day festival welcoming Bhagwan Ganesha, the remover of all obstacles and harbinger of wisdom and auspiciousness, concluding on Anant Chaturdashi.",
		significance: "Publicly popularized by Lokmanya Tilak in 1893 to unite the nation. Clay murtis of Lord Ganesha are welcomed into homes and elaborate community Pandals with Dhol-Tasha, Aarti, and sweet Modaks, concluding with grand immersion (Visarjan).",
		rituals: [
			"Prana Pratishtha: Invoking the life force into the clay idol of Ganpati Bappa",
			"Shodashopachara Puja with 21 Durva grass blades, red Hibiscus flowers, and chandan",
			"Offering 21 Ukadiche Modak (steamed coconut and jaggery dumplings)",
			"Avoiding looking at the Moon on Ganesh Chaturthi night to prevent Mithya Dosha"
		],
		pujaVidhi: "Perform Ganesha invocation during Madhyahna Kaal. Offer modaks and chant the Atharvashirsha: \"Om Namaste Ganapataye...\".",
		shubhMuhurat: "Madhyahna Ganesha Sthapana Muhurat: 11:08 AM to 01:38 PM",
		regions: [
			"Maharashtra",
			"Goa",
			"Karnataka",
			"Andhra Pradesh",
			"Telangana",
			"Tamil Nadu",
			"Gujarat"
		]
	},
	{
		id: "sharad-navratri-2027",
		slug: "sharad-navratri-2027",
		name: "Sharad Navratri (Day 1 - Ghatasthapana)",
		nameHi: "शारदीय नवरात्रि",
		nameRegional: {
			mr: "नवरात्रोत्सव",
			gu: "ગરબા / નવરાત્રી",
			bn: "শারদীয়া দুর্গোৎসব",
			te: "దేవి నవరాత్రులు"
		},
		date2027: "2027-10-01",
		dayOfWeek2027: "Friday",
		category: "Major",
		deity: "Navadurga (Maa Durga)",
		tithiText: "Ashvina Shukla Pratipada",
		hinduMonth: "Ashvina",
		summary: "The supreme nine-night celebration of the Divine Feminine (Shakti), honoring the nine cosmic forms of Maa Durga fighting and vanquishing the buffalo-demon Mahishasura.",
		significance: "Celebrated through nine days with strict fasting, devotional Durga Saptashati recitations, vibrant Garba and Dandiya folk dances in Gujarat and Maharashtra, and grand artistic Durga Puja celebrations across Bengal, Assam, and Odisha.",
		rituals: [
			"Ghatasthapana and lighting of the sacred Akhand Jyoti",
			"Daily worship of each Navadurga avatar (Shailaputri to Siddhidatri)",
			"Sowing of Jau (barley sprouts) symbolizing agricultural abundance and divine blessing",
			"Evening community Garba-Dandiya dances invoking Amba Mata",
			"Kanya Pujan on Ashtami and Navami"
		],
		pujaVidhi: "Install sacred Kalash filled with holy water, betel nuts, and coins, topped with five mango leaves and a coconut wrapped in red chunri.",
		shubhMuhurat: "Ghatasthapana Muhurat: 06:18 AM to 10:24 AM",
		regions: [
			"Pan-India",
			"Gujarat",
			"West Bengal",
			"Maharashtra",
			"North India",
			"Karnataka"
		]
	},
	{
		id: "dussehra-2027",
		slug: "dussehra-vijayadashami-2027",
		name: "Dussehra (Vijayadashami)",
		nameHi: "दशहरा / विजयादशमी",
		nameRegional: {
			mr: "दसरा",
			bn: "বিজয়া দশমী",
			kn: "ಮೈಸೂರು ದಸರಾ",
			te: "విజయదశమి"
		},
		date2027: "2027-10-10",
		dayOfWeek2027: "Sunday",
		category: "Major",
		deity: "Bhagwan Rama & Maa Durga",
		tithiText: "Ashvina Shukla Dashami",
		hinduMonth: "Ashvina",
		summary: "The day of ultimate triumph of virtue over vice. Celebrates Lord Rama vanquishing Ravana in Lanka and Maa Durga slaying Mahishasura after ten days of combat.",
		significance: "Recognized as an auspicious moment for Shastra Puja (worship of weapons, tools, books, and vehicles), Simholanghan (crossing boundaries for conquest), Mysore Dasara royal procession, and exchanging Apta tree leaves (representing gold) in Maharashtra.",
		rituals: [
			"Burning towering effigies of Ravana, Kumbhakarna, and Meghnada at dusk",
			"Shastra Puja and Vahan (vehicle) Puja with vermilion and marigold garlands",
			"Exchanging Apta tree leaves (Son-Patta) wishing prosperity and health",
			"Sindoor Khela in Bengal following Durga Pratima Visarjan"
		],
		pujaVidhi: "Worship the sacred Shami tree chanting: \"Shamī shamayate pāpaṁ shamī shatruvināshinī\". Perform Aarti for household tools, books, and transport.",
		shubhMuhurat: "Vijay Muhurat: 02:05 PM to 02:52 PM | Aparahna Puja: 01:18 PM to 03:39 PM",
		regions: [
			"Pan-India",
			"Karnataka (Mysuru)",
			"Maharashtra",
			"Bengal",
			"Himachal (Kullu)",
			"Delhi"
		]
	},
	{
		id: "karwa-chauth-2027",
		slug: "karwa-chauth-2027",
		name: "Karwa Chauth",
		nameHi: "करवा चौथ",
		nameRegional: {
			mr: "करवा चौथ",
			pa: "ਕਰਵਾ ਚੌਥ"
		},
		date2027: "2027-10-19",
		dayOfWeek2027: "Tuesday",
		category: "Vrat",
		deity: "Maa Karwa, Shiva-Parvati, Ganesha, Chandra Dev",
		tithiText: "Kartika Krishna Chaturthi",
		hinduMonth: "Kartika (Ashvina in Amavasyant)",
		summary: "The sacred fast observed by married women from sunrise until moonrise for the longevity, health, and prosperity of their husbands.",
		significance: "Women observe Nirjala fast (without drinking even water), apply intricate henna mehendi, dress in bridal red, listen to the Karwa Chauth Vrat Katha, and break the fast only after offering Arghya to the rising Moon through a sieve (Chhalni).",
		rituals: [
			"Pre-dawn meal of Sargi given by the mother-in-law before sunrise",
			"Observing strict Nirjala fasting through the day",
			"Evening Vrat Katha narrated in a gathering of women passing the Karwa clay pots",
			"Viewing the Moon through a sieve, offering water to Chandra Dev, and taking water from the husband's hand"
		],
		pujaVidhi: "Draw or install Karwa Chauth image, prepare sweet wheat flour or mawa sweets, offer 13 grains of wheat to Maa Gauri while listening to the story.",
		shubhMuhurat: "Puja Muhurat: 05:48 PM to 07:04 PM | Moonrise: 08:15 PM",
		regions: [
			"North India",
			"Punjab",
			"Haryana",
			"Uttar Pradesh",
			"Rajasthan",
			"Delhi"
		]
	},
	{
		id: "diwali-2027",
		slug: "diwali-deepavali-2027",
		name: "Diwali (Deepavali & Lakshmi Puja)",
		nameHi: "दिवाली / दीपावली",
		nameRegional: {
			mr: "दिवाळी / लक्ष्मीपूजन",
			gu: "દિવાળી",
			te: "దీపావళి",
			ta: "தீபாவளி",
			bn: "দীপাবলি / কালী পূজা"
		},
		date2027: "2027-11-08",
		dayOfWeek2027: "Monday",
		category: "Major",
		deity: "Maa Lakshmi & Bhagwan Ganesha",
		tithiText: "Kartika Krishna Amavasya",
		hinduMonth: "Kartika",
		summary: "The pinnacle of Hindu festivals—the Festival of Lights—celebrating the return of Lord Rama to Ayodhya after 14 years in exile and the emergence of Goddess Lakshmi during the Samudra Manthan.",
		significance: "Illuminates darkness with rows of clay diyas, signifies inner spiritual awakening, clean homes, business account book blessings (Chopda Pujan), gift exchanges, and invocations of prosperity and auspiciousness.",
		rituals: [
			"Early morning Abhyanga Snan (fragrant oil bath) in Maharashtra and South India",
			"Drawing radiant Rangoli and lighting clay oil lamps (Diyas) at dusk",
			"Pradosh Kaal Lakshmi-Ganesha Puja with gold/silver coins, lotus flowers, and batasha",
			"Kali Puja observed at midnight in West Bengal, Assam, and Odisha",
			"Chopda Pujan and opening of new account ledgers for the New Year"
		],
		pujaVidhi: "Clean the puja altar, lay a red silk cloth, place idols of Lakshmi and Ganesha. Offer Kheer, lotus flowers, coriander seeds (Dhana), and jaggery while reciting Sri Suktam.",
		shubhMuhurat: "Lakshmi Puja Muhurat (Pradosh Kaal): 05:38 PM to 07:34 PM | Vrishabha Lagna: 05:42 PM to 07:38 PM",
		regions: ["Pan-India", "Global Indian Diaspora"]
	},
	{
		id: "chhath-puja-2027",
		slug: "chhath-puja-2027",
		name: "Chhath Puja (Surya Shashthi)",
		nameHi: "छठ पूजा",
		nameRegional: { hi: "छठ मइया पूजा" },
		date2027: "2027-11-14",
		dayOfWeek2027: "Sunday",
		category: "Major",
		deity: "Surya Dev & Chhathi Maiya",
		tithiText: "Kartika Shukla Shashthi",
		hinduMonth: "Kartika",
		summary: "The supreme Vedic solar festival observed over four rigorous days with unmatched purity, offering Arghya to the setting and rising Sun at holy riverbanks.",
		significance: "Celebrates the Sun as the visible source of life on Earth and honors Chhathi Maiya (Usha and Pratyusha). Famous for its austere 36-hour waterless fast and the iconic, wholesome Thekua prasad prepared in pure desi ghee.",
		rituals: [
			"Day 1 (Nahay Khay): Holy bath and pure sattvic meal of pumpkin and bottle gourd",
			"Day 2 (Kharna): Fasting followed by evening kheer and roti prasad made on earthen stove",
			"Day 3 (Sandhya Arghya): Standing in knee-deep river water offering bamboo winnow (Soop) Arghya to the setting Sun",
			"Day 4 (Usha Arghya): Offering morning Arghya to the rising Sun and breaking the fast"
		],
		pujaVidhi: "Offer water and milk to the Sun with sugarcane, seasonal fruits, coconut, and freshly prepared Thekua while singing devotional Chhath geet.",
		shubhMuhurat: "Sunset Arghya (Nov 13): 05:28 PM | Sunrise Arghya (Nov 14): 06:44 AM",
		regions: [
			"Bihar",
			"Jharkhand",
			"Eastern Uttar Pradesh",
			"Nepal",
			"Delhi",
			"Mumbai"
		]
	}
];
var EKADASHI_2027 = [
	{
		id: "pausha-putrada-ekadashi-2027",
		slug: "pausha-putrada-ekadashi-2027",
		name: "Pausha Putrada Ekadashi",
		date2027: "2027-01-18",
		dayOfWeek2027: "Monday",
		paksha: "Shukla",
		hinduMonth: "Pausha",
		paranaTime: "07:15 AM to 09:22 AM (Jan 19)",
		significance: "Bestows the blessing of virtuous offspring, inner peace, and relief from karmic ancestral burdens.",
		storySummary: "King Suketuman of Bhadravati had no heir and meditated deeply. By the grace of Vishvedevas on this Ekadashi, he was blessed with an exemplary, noble son."
	},
	{
		id: "shattila-ekadashi-2027",
		slug: "shattila-ekadashi-2027",
		name: "Shattila Ekadashi",
		date2027: "2027-02-02",
		dayOfWeek2027: "Tuesday",
		paksha: "Krishna",
		hinduMonth: "Magha",
		paranaTime: "07:09 AM to 09:18 AM (Feb 03)",
		significance: "Involves six specific uses of sesame (Til) seeds: bath, paste, libation, food, charity, and havan to cleanse accumulated transgressions.",
		storySummary: "Bhagwan Vishnu demonstrated that while penance is sacred, donating food and sesame creates enduring eternal abundance in the spiritual realm."
	},
	{
		id: "jaya-ekadashi-2027",
		slug: "jaya-ekadashi-2027",
		name: "Jaya Ekadashi",
		date2027: "2027-02-17",
		dayOfWeek2027: "Wednesday",
		paksha: "Shukla",
		hinduMonth: "Magha",
		paranaTime: "07:01 AM to 09:12 AM (Feb 18)",
		significance: "Liberates the soul from lower ghostly species and bestows victory (Jaya) over inner doubts and attachments.",
		storySummary: "A Gandharva named Malyavan was cursed to become a Pisacha. By observing this holy fast unknowingly in penance, he was restored to divine beauty and heavenly status."
	},
	{
		id: "vijaya-ekadashi-2027",
		slug: "vijaya-ekadashi-2027",
		name: "Vijaya Ekadashi",
		date2027: "2027-03-04",
		dayOfWeek2027: "Thursday",
		paksha: "Krishna",
		hinduMonth: "Phalguna",
		paranaTime: "06:48 AM to 09:04 AM (Mar 05)",
		significance: "Guarantees victory in righteous undertakings, competitive examinations, and difficult spiritual endeavors.",
		storySummary: "Lord Rama observed this fast on the advice of Sage Bakadalbhya before building the bridge across the ocean to Lanka to secure triumphant victory over Ravana."
	},
	{
		id: "amalaki-ekadashi-2027",
		slug: "amalaki-ekadashi-2027",
		name: "Amalaki Ekadashi",
		date2027: "2027-03-19",
		dayOfWeek2027: "Friday",
		paksha: "Shukla",
		hinduMonth: "Phalguna",
		paranaTime: "06:31 AM to 08:52 AM (Mar 20)",
		significance: "Centers around the worship of the sacred Indian Gooseberry (Amla) tree, in which Lord Vishnu and Lakshmi reside.",
		storySummary: "King Chaitraratha and all his subjects worshipped the Amla tree with night-long vigil, granting spiritual salvation even to a hunter sheltering beneath its branches."
	},
	{
		id: "papmochani-ekadashi-2027",
		slug: "papmochani-ekadashi-2027",
		name: "Papmochani Ekadashi",
		date2027: "2027-04-03",
		dayOfWeek2027: "Saturday",
		paksha: "Krishna",
		hinduMonth: "Chaitra",
		paranaTime: "06:14 AM to 08:38 AM (Apr 04)",
		significance: "Cleanses the devotee from the darkest karmic debts and sins, inaugurating spiritual renewal before the Hindu New Year.",
		storySummary: "Sage Medhavi was tempted by the Apsara Manjughosha. When awakened to spiritual truth, both observed Papmochani Ekadashi and achieved divine release."
	},
	{
		id: "nirjala-ekadashi-2027",
		slug: "nirjala-ekadashi-2027",
		name: "Nirjala Ekadashi (Bhima Ekadashi)",
		date2027: "2027-06-15",
		dayOfWeek2027: "Tuesday",
		paksha: "Shukla",
		hinduMonth: "Jyeshtha",
		paranaTime: "05:23 AM to 08:11 AM (Jun 16)",
		significance: "The most austere of all 24 Ekadashis, observed without drinking a single drop of water for 24 hours. Bestows the spiritual fruit of having observed all 24 Ekadashis of the year.",
		storySummary: "Bhima, unable to withstand hunger on other Ekadashis, asked Maharishi Ved Vyasa for one single fast capable of granting full liberation. Vyasa prescribed the waterless Nirjala Ekadashi."
	},
	{
		id: "devshayani-ekadashi-2027",
		slug: "devshayani-ekadashi-2027",
		name: "Devshayani Ekadashi (Ashadhi Ekadashi)",
		date2027: "2027-07-15",
		dayOfWeek2027: "Thursday",
		paksha: "Shukla",
		hinduMonth: "Ashadha",
		paranaTime: "05:35 AM to 08:20 AM (Jul 16)",
		significance: "Marks the onset of Chaturmas (four sacred months) during which Lord Vishnu enters cosmic yogic slumber on Shesha Naga. Culmination of the great Pandharpur Wari pilgrimage in Maharashtra.",
		storySummary: "Millions of Varkaris walk hundreds of kilometers singing abhangas of Sant Tukaram and Dnyaneshwar to gather at the feet of Lord Vitthal in Pandharpur."
	},
	{
		id: "devutthana-ekadashi-2027",
		slug: "devutthana-ekadashi-2027",
		name: "Devutthana Ekadashi (Prabodhini Ekadashi)",
		date2027: "2027-11-10",
		dayOfWeek2027: "Wednesday",
		paksha: "Shukla",
		hinduMonth: "Kartika",
		paranaTime: "06:42 AM to 08:51 AM (Nov 11)",
		significance: "Lord Vishnu awakens from his four-month yogic slumber. Concludes Chaturmas and inaugurates the auspicious Hindu wedding season alongside the holy Tulsi Vivah.",
		storySummary: "Goddess Tulsi (Vrinda) is ceremoniously wedded to Shaligram (Lord Vishnu) with sugarcane mandaps, lamps, and joyous wedding chants."
	},
	{
		id: "mokshada-ekadashi-2027",
		slug: "mokshada-ekadashi-2027",
		name: "Mokshada Ekadashi (Gita Jayanti)",
		date2027: "2027-12-09",
		dayOfWeek2027: "Thursday",
		paksha: "Shukla",
		hinduMonth: "Margashirsha",
		paranaTime: "07:04 AM to 09:12 AM (Dec 10)",
		significance: "Commemorates the historic day Bhagwan Krishna bestowed the Srimad Bhagavad Gita to Arjuna at Kurukshetra. Fasting frees ancestors from hellish realms directly into Vaikuntha.",
		storySummary: "King Vaikhanasa saw his father suffering in the netherworld. Following Sage Parvata's advice, he observed Mokshada Ekadashi, instantly releasing his father to heavenly liberation."
	}
];
var PURNIMA_2027 = [
	{
		id: "purnima-jan-2027",
		name: "Pausha Purnima (Shakambhari Purnima)",
		date2027: "2027-01-22",
		dayOfWeek2027: "Friday",
		hinduMonth: "Pausha",
		tithiStart: "Jan 21, 09:40 PM",
		tithiEnd: "Jan 22, 07:15 PM",
		moonriseTime: "05:32 PM",
		significance: "Marks the conclusion of Shakambhari Navratri and the beginning of the holy Magha Snana month on sacred sangams.",
		vratDetails: "Satyanarayan Katha in evening and holy dip at Triveni Sangam Prayagraj."
	},
	{
		id: "purnima-feb-2027",
		name: "Magha Purnima (Maha Maghi)",
		date2027: "2027-02-21",
		dayOfWeek2027: "Sunday",
		hinduMonth: "Magha",
		tithiStart: "Feb 20, 01:15 PM",
		tithiEnd: "Feb 21, 11:20 AM",
		moonriseTime: "06:12 PM",
		significance: "Deities descend to the earth in subtle form to bathe in holy waters. Ideal for Til and blanket charity.",
		vratDetails: "Bathing in sacred rivers before sunrise, giving charity of food and warm clothes."
	},
	{
		id: "purnima-mar-2027",
		name: "Phalguna Purnima (Holika Dahan)",
		date2027: "2027-03-22",
		dayOfWeek2027: "Monday",
		hinduMonth: "Phalguna",
		tithiStart: "Mar 21, 04:32 PM",
		tithiEnd: "Mar 22, 02:40 PM",
		moonriseTime: "06:34 PM",
		significance: "Auspicious bonfire of Holika Dahan destroying evil tendencies, Lakshmi Jayanti, and Chaitanya Mahaprabhu appearance day.",
		vratDetails: "Fast until Holika bonfire is lit and Pradosh puja is conducted."
	},
	{
		id: "purnima-apr-2027",
		name: "Chaitra Purnima (Hanuman Jayanti)",
		date2027: "2027-04-21",
		dayOfWeek2027: "Wednesday",
		hinduMonth: "Chaitra",
		tithiStart: "Apr 20, 07:45 AM",
		tithiEnd: "Apr 21, 05:58 AM",
		moonriseTime: "06:55 PM",
		significance: "Celebrates the birth of Lord Hanuman, the epitome of selfless devotion, strength, and humility.",
		vratDetails: "Reciting Hanuman Chalisa 108 times, offering vermilion and Jasmine oil."
	},
	{
		id: "purnima-may-2027",
		name: "Vaishakha Purnima (Buddha Purnima)",
		date2027: "2027-05-20",
		dayOfWeek2027: "Thursday",
		hinduMonth: "Vaishakha",
		tithiStart: "May 19, 10:12 PM",
		tithiEnd: "May 20, 08:35 PM",
		moonriseTime: "07:22 PM",
		significance: "Birth, enlightenment, and Mahaparinirvana of Gautama Buddha. Also observed as Kurma Jayanti.",
		vratDetails: "Observing Ahimsa, meditating, and serving water to parched travelers."
	},
	{
		id: "purnima-jun-2027",
		name: "Jyeshtha Purnima (Vat Purnima)",
		date2027: "2027-06-19",
		dayOfWeek2027: "Saturday",
		hinduMonth: "Jyeshtha",
		tithiStart: "Jun 18, 11:40 AM",
		tithiEnd: "Jun 19, 10:15 AM",
		moonriseTime: "07:48 PM",
		significance: "Married women worship the sacred Banyan tree for their husbands' health, mirroring Savitri reclaiming Satyavan from Yamaraj.",
		vratDetails: "Wrapping white cotton thread around the Banyan tree 108 times."
	},
	{
		id: "purnima-jul-2027",
		name: "Ashadha Purnima (Guru Purnima)",
		date2027: "2027-07-18",
		dayOfWeek2027: "Sunday",
		hinduMonth: "Ashadha",
		tithiStart: "Jul 17, 11:58 PM",
		tithiEnd: "Jul 18, 10:42 PM",
		moonriseTime: "07:54 PM",
		significance: "Dedicated to paying homage to spiritual Gurus and Maharishi Ved Vyasa, compiler of the Vedas.",
		vratDetails: "Pada Puja of Guru, reciting Guru Gita, and recommitting to spiritual vows."
	},
	{
		id: "purnima-aug-2027",
		name: "Shravana Purnima (Rakhi & Narali)",
		date2027: "2027-08-17",
		dayOfWeek2027: "Tuesday",
		hinduMonth: "Shravana",
		tithiStart: "Aug 16, 11:15 AM",
		tithiEnd: "Aug 17, 09:55 AM",
		moonriseTime: "07:38 PM",
		significance: "Raksha Bandhan and changing of the sacred Yagnopavita thread during Upakarma.",
		vratDetails: "Gayatri Japa and offering prayers to Lord Varuna with coconuts."
	},
	{
		id: "purnima-sep-2027",
		name: "Bhadrapada Purnima (Shraddha Begins)",
		date2027: "2027-09-15",
		dayOfWeek2027: "Wednesday",
		hinduMonth: "Bhadrapada",
		tithiStart: "Sep 14, 09:30 PM",
		tithiEnd: "Sep 15, 08:12 PM",
		moonriseTime: "07:05 PM",
		significance: "Inaugurates the holy 16-day Pitru Paksha period dedicated to ancestral homage and tarpan.",
		vratDetails: "Offering water and black sesame (Kala Til) libations for departed ancestors."
	},
	{
		id: "purnima-oct-2027",
		name: "Ashvina Purnima (Sharad Purnima)",
		date2027: "2027-10-15",
		dayOfWeek2027: "Friday",
		hinduMonth: "Ashvina",
		tithiStart: "Oct 14, 07:10 AM",
		tithiEnd: "Oct 15, 05:45 AM",
		moonriseTime: "06:22 PM",
		significance: "The Moon shines with all 16 divine digits (Kalas). Amrit rains from moonbeams into Kheer bowls kept overnight.",
		vratDetails: "Preparing rice kheer, leaving it under full moonlight, and performing Kojagari Lakshmi Puja."
	},
	{
		id: "purnima-nov-2027",
		name: "Kartika Purnima (Dev Diwali)",
		date2027: "2027-11-13",
		dayOfWeek2027: "Saturday",
		hinduMonth: "Kartika",
		tithiStart: "Nov 12, 04:25 PM",
		tithiEnd: "Nov 13, 03:00 PM",
		moonriseTime: "05:40 PM",
		significance: "Celebrates Lord Shiva vanquishing Tripurasura. The ghats of Varanasi shine with millions of diyas.",
		vratDetails: "Deep Daan at rivers, sacred dip, and Matsya Avatar Jayanti worship."
	},
	{
		id: "purnima-dec-2027",
		name: "Margashirsha Purnima (Dattatreya Jayanti)",
		date2027: "2027-12-13",
		dayOfWeek2027: "Monday",
		hinduMonth: "Margashirsha",
		tithiStart: "Dec 12, 01:20 AM",
		tithiEnd: "Dec 12, 11:45 PM",
		moonriseTime: "05:30 PM",
		significance: "Appearance day of Lord Dattatreya, embodiment of the divine Trimurti (Brahma, Vishnu, Mahesh).",
		vratDetails: "Chanting \"Digambara Digambara Shripada Vallabha Digambara\" and reading Guru Charitra."
	}
];
var AMAVASYA_2027 = [
	{
		id: "amavasya-jan-2027",
		name: "Pausha Amavasya",
		date2027: "2027-01-08",
		dayOfWeek2027: "Friday",
		hinduMonth: "Pausha",
		tithiStart: "Jan 07, 08:12 PM",
		tithiEnd: "Jan 08, 06:40 PM",
		significance: "Bestows peace upon departed ancestors through Pind Daan and tarpana rituals.",
		tarpanRules: "Perform tarpan facing South during Kutup and Rohina Muhurat using copper vessel, kusha grass, and sesame."
	},
	{
		id: "amavasya-feb-2027",
		name: "Magha Amavasya (Mauni Amavasya)",
		date2027: "2027-02-06",
		dayOfWeek2027: "Saturday",
		hinduMonth: "Magha",
		tithiStart: "Feb 05, 11:35 AM",
		tithiEnd: "Feb 06, 09:48 AM",
		significance: "The king of Amavasyas. Devotees observe complete silence (Mauna Vrata) and bathe at the Triveni Sangam in Prayagraj.",
		tarpanRules: "Strict silence observed until the holy bath and ancestral tarpan is concluded."
	},
	{
		id: "amavasya-mar-2027",
		name: "Phalguna Amavasya",
		date2027: "2027-03-08",
		dayOfWeek2027: "Monday",
		hinduMonth: "Phalguna",
		tithiStart: "Mar 07, 02:40 AM",
		tithiEnd: "Mar 08, 12:45 AM",
		significance: "Somvati Amavasya occurring on Monday. Walking 108 rounds around the Peepal tree brings relief from Pitru Dosha.",
		tarpanRules: "Watering the Peepal tree, tying raw cotton thread, and feeding crows, cows, and fish."
	},
	{
		id: "amavasya-apr-2027",
		name: "Chaitra Amavasya",
		date2027: "2027-04-06",
		dayOfWeek2027: "Tuesday",
		hinduMonth: "Chaitra",
		tithiStart: "Apr 05, 04:55 PM",
		tithiEnd: "Apr 06, 03:02 PM",
		significance: "Final day before the Hindu New Year. Removes negativity and resolves pending ancestral rituals.",
		tarpanRules: "Charity of earthen pots, flour, and mustard oil."
	},
	{
		id: "amavasya-may-2027",
		name: "Vaishakha Amavasya (Shani Jayanti & Vat Savitri)",
		date2027: "2027-05-06",
		dayOfWeek2027: "Thursday",
		hinduMonth: "Vaishakha",
		tithiStart: "May 05, 06:10 AM",
		tithiEnd: "May 06, 04:22 AM",
		significance: "Appearance day of Lord Shani Dev and Vat Savitri Vrat in Gujarat and North India.",
		tarpanRules: "Offer mustard oil, black sesame, and blue flowers to Shani Dev to mitigate Sade Sati."
	},
	{
		id: "amavasya-jun-2027",
		name: "Jyeshtha Amavasya",
		date2027: "2027-06-04",
		dayOfWeek2027: "Friday",
		hinduMonth: "Jyeshtha",
		tithiStart: "Jun 03, 06:15 PM",
		tithiEnd: "Jun 04, 04:30 PM",
		significance: "Excellent day to donate water and provide shade to travelers during scorching summer.",
		tarpanRules: "Feed hungry souls and perform Jal Daan."
	},
	{
		id: "amavasya-jul-2027",
		name: "Ashadha Amavasya (Deepa Amavasya / Gatari)",
		date2027: "2027-07-04",
		dayOfWeek2027: "Sunday",
		hinduMonth: "Ashadha",
		tithiStart: "Jul 03, 05:22 AM",
		tithiEnd: "Jul 04, 03:45 AM",
		significance: "Worship of household lamps (Diyas) in Maharashtra; welcoming the auspicious holy month of Shravana.",
		tarpanRules: "Clean and illuminate brass lamps with sesame oil."
	},
	{
		id: "amavasya-aug-2027",
		name: "Shravana Amavasya (Hariyali Amavasya / Pithori)",
		date2027: "2027-08-02",
		dayOfWeek2027: "Monday",
		hinduMonth: "Shravana",
		tithiStart: "Aug 01, 03:40 PM",
		tithiEnd: "Aug 02, 02:15 PM",
		significance: "Somvati Amavasya celebrating monsoon greenery. Farmers worship oxen (Pola festival) in Maharashtra.",
		tarpanRules: "Planting sacred saplings (Peepal, Banyan, Neem, Amla) for generational merits."
	},
	{
		id: "amavasya-aug-end-2027",
		name: "Bhadrapada Amavasya (Kushagrahani Amavasya)",
		date2027: "2027-08-31",
		dayOfWeek2027: "Tuesday",
		hinduMonth: "Bhadrapada",
		tithiStart: "Aug 30, 01:25 AM",
		tithiEnd: "Aug 30, 11:58 PM",
		significance: "Harvesting wild Kusha grass used in all Vedic rituals throughout the year.",
		tarpanRules: "Gather fresh kusha with right hand chanting \"Hum Phat\"."
	},
	{
		id: "amavasya-sep-2027",
		name: "Sarva Pitru Amavasya (Mahalaya Amavasya)",
		date2027: "2027-09-30",
		dayOfWeek2027: "Thursday",
		hinduMonth: "Ashvina (Bhadrapada in Amavasyant)",
		tithiStart: "Sep 29, 11:15 AM",
		tithiEnd: "Sep 30, 09:48 AM",
		significance: "The ultimate climax of Pitru Paksha. Shraddha performed on this day satisfies all ancestors whose death tithi is unknown.",
		tarpanRules: "Offer Pind Daan with rice balls, honey, and sesame; feed five beings: cow, dog, crow, ants, and a guest."
	},
	{
		id: "amavasya-nov-2027",
		name: "Kartika Amavasya (Diwali & Lakshmi Puja)",
		date2027: "2027-10-29",
		dayOfWeek2027: "Friday",
		hinduMonth: "Kartika",
		tithiStart: "Oct 28, 09:12 PM",
		tithiEnd: "Oct 29, 07:45 PM",
		significance: "Supreme illumination of lights, arrival of Maa Lakshmi and Lord Ganesha.",
		tarpanRules: "Light ancestral Yama Deepam facing South to illuminate ancestors' return path."
	},
	{
		id: "amavasya-nov-end-2027",
		name: "Margashirsha Amavasya",
		date2027: "2027-11-28",
		dayOfWeek2027: "Sunday",
		hinduMonth: "Margashirsha",
		tithiStart: "Nov 27, 07:20 AM",
		tithiEnd: "Nov 28, 05:55 AM",
		significance: "Beloved month of Bhagwan Krishna. Removes chronic illnesses through sun prayer.",
		tarpanRules: "Offer Arghya to Surya Dev with red sandalwood paste."
	},
	{
		id: "amavasya-dec-2027",
		name: "Pausha Amavasya",
		date2027: "2027-12-28",
		dayOfWeek2027: "Tuesday",
		hinduMonth: "Pausha",
		tithiStart: "Dec 27, 05:40 PM",
		tithiEnd: "Dec 28, 04:15 PM",
		significance: "Winter ancestral tarpana and charity of woolen garments.",
		tarpanRules: "Feed cows with green fodder and donate sesame laddoos."
	}
];
var MUHURATS_2027 = [
	{
		id: "marriage",
		slug: "marriage-muhurat-2027",
		title: "Marriage Muhurat 2027 (Shubh Vivah Dates)",
		subtitle: "Auspicious Vedic Wedding Dates & Timings for 2027",
		description: "Calculated using Guru and Shukra Tara Udaya, avoiding combust periods (Tara Astha), Kharmas, and Chaturmas. The prime auspicious months in 2027 are January, February, April, May, June, November, and December.",
		dates2027: [
			{
				date: "2027-01-18",
				dayOfWeek: "Monday",
				tithi: "Shukla Dashami",
				nakshatra: "Rohini",
				timeWindow: "07:15 AM to 02:40 PM",
				auspiciousScore: "98%"
			},
			{
				date: "2027-01-23",
				dayOfWeek: "Saturday",
				tithi: "Krishna Pratipada",
				nakshatra: "Magha",
				timeWindow: "08:30 PM to 06:12 AM (Overnight)",
				auspiciousScore: "95%"
			},
			{
				date: "2027-02-08",
				dayOfWeek: "Monday",
				tithi: "Shukla Dwitiya",
				nakshatra: "Uttara Phalguni",
				timeWindow: "03:15 PM to 11:20 PM",
				auspiciousScore: "96%"
			},
			{
				date: "2027-02-14",
				dayOfWeek: "Sunday",
				tithi: "Shukla Saptami",
				nakshatra: "Rohini",
				timeWindow: "07:05 AM to 05:40 PM",
				auspiciousScore: "99%"
			},
			{
				date: "2027-04-18",
				dayOfWeek: "Sunday",
				tithi: "Shukla Ekadashi",
				nakshatra: "Uttara Phalguni",
				timeWindow: "06:10 AM to 01:25 PM",
				auspiciousScore: "97%"
			},
			{
				date: "2027-04-26",
				dayOfWeek: "Monday",
				tithi: "Krishna Panchami",
				nakshatra: "Mula",
				timeWindow: "07:30 PM to 05:55 AM (Overnight)",
				auspiciousScore: "94%"
			},
			{
				date: "2027-05-12",
				dayOfWeek: "Wednesday",
				tithi: "Shukla Saptami",
				nakshatra: "Pushya",
				timeWindow: "05:38 AM to 03:15 PM",
				auspiciousScore: "98%"
			},
			{
				date: "2027-05-24",
				dayOfWeek: "Monday",
				tithi: "Krishna Chaturthi",
				nakshatra: "Uttara Ashadha",
				timeWindow: "08:45 AM to 04:30 PM",
				auspiciousScore: "95%"
			},
			{
				date: "2027-06-08",
				dayOfWeek: "Tuesday",
				tithi: "Shukla Chaturthi",
				nakshatra: "Pushya",
				timeWindow: "05:25 AM to 02:10 PM",
				auspiciousScore: "96%"
			},
			{
				date: "2027-06-22",
				dayOfWeek: "Tuesday",
				tithi: "Krishna Tritiya",
				nakshatra: "Shravana",
				timeWindow: "06:15 PM to 05:22 AM (Overnight)",
				auspiciousScore: "93%"
			},
			{
				date: "2027-11-21",
				dayOfWeek: "Sunday",
				tithi: "Krishna Ashtami",
				nakshatra: "Magha",
				timeWindow: "06:45 AM to 04:15 PM",
				auspiciousScore: "98%"
			},
			{
				date: "2027-11-28",
				dayOfWeek: "Sunday",
				tithi: "Amavasya / Pratipada",
				nakshatra: "Anuradha",
				timeWindow: "07:10 AM to 02:30 PM",
				auspiciousScore: "96%"
			},
			{
				date: "2027-12-06",
				dayOfWeek: "Monday",
				tithi: "Shukla Ashtami",
				nakshatra: "Uttara Bhadrapada",
				timeWindow: "07:01 AM to 06:15 PM",
				auspiciousScore: "99%"
			},
			{
				date: "2027-12-11",
				dayOfWeek: "Saturday",
				tithi: "Shukla Trayodashi",
				nakshatra: "Rohini",
				timeWindow: "01:40 PM to 09:50 PM",
				auspiciousScore: "97%"
			}
		],
		rules: [
			"Ensure Jupiter (Guru) and Venus (Shukra) are not combust (Astha).",
			"Avoid periods during Solar and Lunar Eclipses.",
			"Check Ashta-Koota Guna Milan for bride and groom compatibility.",
			"Refrain from wedding rituals during Bhadra and Rahu Kaal."
		]
	},
	{
		id: "griha-pravesh",
		slug: "griha-pravesh-muhurat-2027",
		title: "Griha Pravesh Muhurat 2027 (Housewarming Dates)",
		subtitle: "Auspicious Timings for Entering a New Home in 2027",
		description: "Vastu Shastra recommends entering a newly built or purchased home during Uttarayana, in auspicious tithis (Dwitiya, Tritiya, Panchami, Saptami, Dashami, Ekadashi, Trayodashi) and fixed lagna.",
		dates2027: [
			{
				date: "2027-01-25",
				dayOfWeek: "Monday",
				tithi: "Krishna Tritiya",
				nakshatra: "Uttara Phalguni",
				timeWindow: "07:14 AM to 11:30 AM",
				auspiciousScore: "96%"
			},
			{
				date: "2027-02-12",
				dayOfWeek: "Friday",
				tithi: "Shukla Shashthi",
				nakshatra: "Aswini",
				timeWindow: "07:04 AM to 12:15 PM",
				auspiciousScore: "97%"
			},
			{
				date: "2027-03-01",
				dayOfWeek: "Monday",
				tithi: "Krishna Ashtami",
				nakshatra: "Anuradha",
				timeWindow: "06:51 AM to 10:45 AM",
				auspiciousScore: "94%"
			},
			{
				date: "2027-04-12",
				dayOfWeek: "Monday",
				tithi: "Shukla Shashthi",
				nakshatra: "Mrigashirsha",
				timeWindow: "06:07 AM to 11:10 AM",
				auspiciousScore: "98%"
			},
			{
				date: "2027-05-10",
				dayOfWeek: "Monday",
				tithi: "Shukla Panchami",
				nakshatra: "Punarvasu",
				timeWindow: "05:39 AM to 10:20 AM",
				auspiciousScore: "99%"
			},
			{
				date: "2027-06-14",
				dayOfWeek: "Monday",
				tithi: "Shukla Dashami",
				nakshatra: "Chitra",
				timeWindow: "05:23 AM to 09:40 AM",
				auspiciousScore: "95%"
			},
			{
				date: "2027-11-15",
				dayOfWeek: "Monday",
				tithi: "Krishna Dwitiya",
				nakshatra: "Rohini",
				timeWindow: "06:44 AM to 11:50 AM",
				auspiciousScore: "97%"
			},
			{
				date: "2027-12-08",
				dayOfWeek: "Wednesday",
				tithi: "Shukla Dashami",
				nakshatra: "Revati",
				timeWindow: "07:02 AM to 12:20 PM",
				auspiciousScore: "98%"
			}
		],
		rules: [
			"Boil milk in a new vessel until it overflows to the right, symbolizing overflowing prosperity.",
			"Carry a copper Kalash filled with Ganga water, mango leaves, and a coconut across the threshold with the right foot first.",
			"Perform Vastu Shanti and Navagraha Havan prior to sleeping in the house."
		]
	},
	{
		id: "vehicle-purchase",
		slug: "vehicle-purchase-muhurat-2027",
		title: "Vehicle Purchase Muhurat 2027 (Vahan Kharid)",
		subtitle: "Auspicious Days for Buying Cars, Bikes & Commercial Vehicles",
		description: "Purchasing a vehicle under beneficial Choghadiya (Shubh, Labh, Amrit) and auspicious nakshatras protects against mechanical issues and travel mishaps.",
		dates2027: [
			{
				date: "2027-01-14",
				dayOfWeek: "Thursday",
				tithi: "Makar Sankranti",
				nakshatra: "Uttara Bhadrapada",
				timeWindow: "07:15 AM to 01:30 PM",
				auspiciousScore: "98%"
			},
			{
				date: "2027-02-11",
				dayOfWeek: "Thursday",
				tithi: "Vasant Panchami",
				nakshatra: "Revati",
				timeWindow: "07:05 AM to 02:45 PM",
				auspiciousScore: "99%"
			},
			{
				date: "2027-03-15",
				dayOfWeek: "Monday",
				tithi: "Shukla Saptami",
				nakshatra: "Rohini",
				timeWindow: "06:36 AM to 12:10 PM",
				auspiciousScore: "95%"
			},
			{
				date: "2027-04-07",
				dayOfWeek: "Wednesday",
				tithi: "Gudi Padwa / Ugadi",
				nakshatra: "Ashwini",
				timeWindow: "06:12 AM to 04:30 PM",
				auspiciousScore: "100%"
			},
			{
				date: "2027-05-09",
				dayOfWeek: "Sunday",
				tithi: "Akshaya Tritiya",
				nakshatra: "Rohini",
				timeWindow: "05:42 AM to 06:15 PM",
				auspiciousScore: "100%"
			},
			{
				date: "2027-09-05",
				dayOfWeek: "Sunday",
				tithi: "Ganesh Chaturthi",
				nakshatra: "Chitra",
				timeWindow: "11:08 AM to 03:40 PM",
				auspiciousScore: "99%"
			},
			{
				date: "2027-10-10",
				dayOfWeek: "Sunday",
				tithi: "Vijayadashami / Dussehra",
				nakshatra: "Shravana",
				timeWindow: "06:22 AM to 05:15 PM",
				auspiciousScore: "100%"
			},
			{
				date: "2027-11-06",
				dayOfWeek: "Saturday",
				tithi: "Dhanteras",
				nakshatra: "Hasta",
				timeWindow: "06:38 AM to 08:20 PM",
				auspiciousScore: "100%"
			}
		],
		rules: [
			"Draw a Swastika with vermilion (sindoor) and ghee on the hood of the vehicle.",
			"Break a coconut in front of the vehicle and distribute the kernel as prasad.",
			"Place lemons beneath all tires before driving the vehicle home."
		]
	},
	{
		id: "property-purchase",
		slug: "property-purchase-muhurat-2027",
		title: "Property & Land Purchase Muhurat 2027",
		subtitle: "Auspicious Registry & Stamp Duty Dates in 2027",
		description: "Ideal dates for signing land deeds, plot registry, flat booking, and structural foundation laying according to Vedic astrology.",
		dates2027: [
			{
				date: "2027-01-21",
				dayOfWeek: "Thursday",
				tithi: "Shukla Chaturdashi",
				nakshatra: "Punarvasu",
				timeWindow: "08:15 AM to 01:10 PM",
				auspiciousScore: "96%"
			},
			{
				date: "2027-02-26",
				dayOfWeek: "Friday",
				tithi: "Krishna Panchami",
				nakshatra: "Swati",
				timeWindow: "07:00 AM to 12:40 PM",
				auspiciousScore: "95%"
			},
			{
				date: "2027-04-15",
				dayOfWeek: "Thursday",
				tithi: "Shukla Ashtami",
				nakshatra: "Pushya",
				timeWindow: "06:10 AM to 02:00 PM",
				auspiciousScore: "99%"
			},
			{
				date: "2027-05-21",
				dayOfWeek: "Friday",
				tithi: "Krishna Pratipada",
				nakshatra: "Anuradha",
				timeWindow: "05:37 AM to 11:30 AM",
				auspiciousScore: "97%"
			},
			{
				date: "2027-08-20",
				dayOfWeek: "Friday",
				tithi: "Krishna Chaturthi",
				nakshatra: "Uttara Bhadrapada",
				timeWindow: "05:55 AM to 01:15 PM",
				auspiciousScore: "96%"
			},
			{
				date: "2027-10-14",
				dayOfWeek: "Thursday",
				tithi: "Shukla Chaturdashi",
				nakshatra: "Uttara Bhadrapada",
				timeWindow: "06:25 AM to 12:50 PM",
				auspiciousScore: "98%"
			},
			{
				date: "2027-11-26",
				dayOfWeek: "Friday",
				tithi: "Krishna Trayodashi",
				nakshatra: "Swati",
				timeWindow: "06:55 AM to 01:30 PM",
				auspiciousScore: "97%"
			}
		],
		rules: ["Select fixed signs (Taurus, Leo, Scorpio, Aquarius) for enduring asset stability.", "Avoid registering on Saturdays during Rahu Kaal or Vishti (Bhadra) Karana."]
	},
	{
		id: "namkaran",
		slug: "namkaran-muhurat-2027",
		title: "Namkaran Muhurat 2027 (Naming Ceremony)",
		subtitle: "Auspicious Days for Naming Newborns in 2027",
		description: "Namkaran Sanskar is performed on the 11th, 12th, or 16th day after birth, or on an auspicious nakshatra day.",
		dates2027: [
			{
				date: "2027-01-19",
				dayOfWeek: "Tuesday",
				tithi: "Shukla Ekadashi",
				nakshatra: "Mrigashirsha",
				timeWindow: "07:15 AM to 12:20 PM",
				auspiciousScore: "98%"
			},
			{
				date: "2027-02-15",
				dayOfWeek: "Monday",
				tithi: "Shukla Ashtami",
				nakshatra: "Rohini",
				timeWindow: "07:03 AM to 11:45 AM",
				auspiciousScore: "97%"
			},
			{
				date: "2027-04-19",
				dayOfWeek: "Monday",
				tithi: "Shukla Trayodashi",
				nakshatra: "Hasta",
				timeWindow: "06:08 AM to 01:15 PM",
				auspiciousScore: "99%"
			},
			{
				date: "2027-07-21",
				dayOfWeek: "Wednesday",
				tithi: "Krishna Tritiya",
				nakshatra: "Dhanishta",
				timeWindow: "05:37 AM to 11:10 AM",
				auspiciousScore: "96%"
			},
			{
				date: "2027-10-18",
				dayOfWeek: "Monday",
				tithi: "Krishna Tritiya",
				nakshatra: "Rohini",
				timeWindow: "06:27 AM to 12:35 PM",
				auspiciousScore: "98%"
			}
		],
		rules: ["Determine the child's Janma Rashi and Janma Nakshatra syllable (Charan).", "Father or elder whispers the sacred name into the baby's right ear first."]
	},
	{
		id: "business-opening",
		slug: "business-opening-muhurat-2027",
		title: "Business & Shop Opening Muhurat 2027",
		subtitle: "Auspicious Timings for New Ventures, Startups & Stores",
		description: "Starting a commercial venture during Labh, Shubh, or Amrit Choghadiya fosters financial expansion and enduring customer trust.",
		dates2027: [
			{
				date: "2027-01-14",
				dayOfWeek: "Thursday",
				tithi: "Makar Sankranti",
				nakshatra: "Uttara Bhadrapada",
				timeWindow: "07:15 AM to 12:45 PM",
				auspiciousScore: "99%"
			},
			{
				date: "2027-04-07",
				dayOfWeek: "Wednesday",
				tithi: "Gudi Padwa / Ugadi",
				nakshatra: "Ashwini",
				timeWindow: "06:12 AM to 11:30 AM",
				auspiciousScore: "100%"
			},
			{
				date: "2027-05-09",
				dayOfWeek: "Sunday",
				tithi: "Akshaya Tritiya",
				nakshatra: "Rohini",
				timeWindow: "05:42 AM to 02:15 PM",
				auspiciousScore: "100%"
			},
			{
				date: "2027-10-10",
				dayOfWeek: "Sunday",
				tithi: "Dussehra",
				nakshatra: "Shravana",
				timeWindow: "06:22 AM to 03:00 PM",
				auspiciousScore: "100%"
			},
			{
				date: "2027-11-06",
				dayOfWeek: "Saturday",
				tithi: "Dhanteras",
				nakshatra: "Hasta",
				timeWindow: "06:38 AM to 04:20 PM",
				auspiciousScore: "100%"
			}
		],
		rules: ["Place idols of Maa Lakshmi and Ganesha facing North or East.", "Perform Ganesha puja, break coconut at the doorway, and make the first sale to an elder or honored guest."]
	}
];
var HOLIDAYS_2027 = [
	{
		id: "h1",
		date: "2027-01-26",
		dayOfWeek: "Tuesday",
		name: "Republic Day",
		type: "Central",
		applicableStates: ["ALL"],
		description: "National holiday honoring the Constitution of India coming into effect in 1950."
	},
	{
		id: "h2",
		date: "2027-02-25",
		dayOfWeek: "Thursday",
		name: "Maha Shivratri",
		type: "Central",
		applicableStates: ["ALL"],
		description: "Gazetted holiday for Bhagwan Shiva celebration."
	},
	{
		id: "h3",
		date: "2027-03-22",
		dayOfWeek: "Monday",
		name: "Holi (Dhulandi)",
		type: "Central",
		applicableStates: ["ALL"],
		description: "Festival of colors across India."
	},
	{
		id: "h4",
		date: "2027-03-26",
		dayOfWeek: "Friday",
		name: "Good Friday",
		type: "Central",
		applicableStates: ["ALL"],
		description: "Christian observance commemorating the crucifixion of Jesus Christ."
	},
	{
		id: "h5",
		date: "2027-04-07",
		dayOfWeek: "Wednesday",
		name: "Gudi Padwa / Ugadi / Chaitra Sukladi",
		type: "State",
		applicableStates: [
			"MH",
			"KA",
			"TS",
			"AP",
			"GA"
		],
		description: "Regional New Year in Maharashtra, Karnataka, Telangana, Andhra Pradesh."
	},
	{
		id: "h6",
		date: "2027-04-14",
		dayOfWeek: "Wednesday",
		name: "Dr. B.R. Ambedkar Jayanti / Tamil New Year / Vishu",
		type: "Central",
		applicableStates: ["ALL"],
		description: "Birthday of Babasaheb Ambedkar, Puthandu in Tamil Nadu, Vishu in Kerala."
	},
	{
		id: "h7",
		date: "2027-04-16",
		dayOfWeek: "Friday",
		name: "Ram Navami",
		type: "Central",
		applicableStates: ["ALL"],
		description: "Birth anniversary of Maryada Purushottam Lord Rama."
	},
	{
		id: "h8",
		date: "2027-04-20",
		dayOfWeek: "Tuesday",
		name: "Mahavir Jayanti",
		type: "Central",
		applicableStates: ["ALL"],
		description: "Birth anniversary of Bhagwan Mahavira, the 24th Tirthankara of Jainism."
	},
	{
		id: "h9",
		date: "2027-05-01",
		dayOfWeek: "Saturday",
		name: "Maharashtra Day / May Day",
		type: "State",
		applicableStates: [
			"MH",
			"KL",
			"WB",
			"TN"
		],
		description: "Formation of Maharashtra state and International Workers' Day."
	},
	{
		id: "h10",
		date: "2027-05-20",
		dayOfWeek: "Thursday",
		name: "Buddha Purnima",
		type: "Central",
		applicableStates: ["ALL"],
		description: "Birth, enlightenment, and nirvana of Gautama Buddha."
	},
	{
		id: "h11",
		date: "2027-06-16",
		dayOfWeek: "Wednesday",
		name: "Eid al-Adha (Bakrid)",
		type: "Central",
		applicableStates: ["ALL"],
		description: "Islamic feast of sacrifice (subject to moon sighting)."
	},
	{
		id: "h12",
		date: "2027-07-16",
		dayOfWeek: "Friday",
		name: "Muharram",
		type: "Central",
		applicableStates: ["ALL"],
		description: "First month of Islamic calendar; Day of Ashura."
	},
	{
		id: "h13",
		date: "2027-08-15",
		dayOfWeek: "Sunday",
		name: "Independence Day",
		type: "Central",
		applicableStates: ["ALL"],
		description: "Commemorates India's freedom from British colonial rule in 1947."
	},
	{
		id: "h14",
		date: "2027-08-25",
		dayOfWeek: "Wednesday",
		name: "Janmashtami (Vaishnava)",
		type: "Central",
		applicableStates: ["ALL"],
		description: "Celebration of Lord Krishna's divine appearance."
	},
	{
		id: "h15",
		date: "2027-09-05",
		dayOfWeek: "Sunday",
		name: "Ganesh Chaturthi",
		type: "State",
		applicableStates: [
			"MH",
			"GA",
			"KA",
			"TS",
			"AP",
			"GJ"
		],
		description: "Grand celebration of Lord Ganesha in Maharashtra and southern states."
	},
	{
		id: "h16",
		date: "2027-10-02",
		dayOfWeek: "Saturday",
		name: "Mahatma Gandhi Jayanti",
		type: "Central",
		applicableStates: ["ALL"],
		description: "National holiday marking the birth of Mahatma Gandhi."
	},
	{
		id: "h17",
		date: "2027-10-08",
		dayOfWeek: "Friday",
		name: "Maha Saptami / Durga Puja",
		type: "State",
		applicableStates: [
			"WB",
			"AS",
			"OD",
			"TR"
		],
		description: "Durga Puja Saptami holiday in Bengal, Assam, Odisha."
	},
	{
		id: "h18",
		date: "2027-10-10",
		dayOfWeek: "Sunday",
		name: "Dussehra (Vijayadashami)",
		type: "Central",
		applicableStates: ["ALL"],
		description: "Victory of Rama over Ravana and Durga over Mahishasura."
	},
	{
		id: "h19",
		date: "2027-11-08",
		dayOfWeek: "Monday",
		name: "Diwali (Deepavali)",
		type: "Central",
		applicableStates: ["ALL"],
		description: "Festival of lights and Lakshmi Puja across the nation."
	},
	{
		id: "h20",
		date: "2027-11-14",
		dayOfWeek: "Sunday",
		name: "Chhath Puja",
		type: "State",
		applicableStates: [
			"BR",
			"JH",
			"UP",
			"DL"
		],
		description: "Surya Shashthi holiday in Bihar, Jharkhand, and UP."
	},
	{
		id: "h21",
		date: "2027-11-23",
		dayOfWeek: "Tuesday",
		name: "Guru Nanak Jayanti (Gurpurab)",
		type: "Central",
		applicableStates: ["ALL"],
		description: "Birth anniversary of Guru Nanak Dev Ji, founder of Sikhism."
	},
	{
		id: "h22",
		date: "2027-12-25",
		dayOfWeek: "Saturday",
		name: "Christmas Day",
		type: "Central",
		applicableStates: ["ALL"],
		description: "Christian celebration of the birth of Jesus Christ."
	}
];
var BANK_HOLIDAYS_2027 = [
	{
		id: "bh1",
		date: "2027-01-01",
		dayOfWeek: "Friday",
		name: "New Year's Day",
		states: [
			"MH",
			"WB",
			"TN",
			"KA",
			"DL",
			"GJ"
		],
		category: "Negotiable Instruments Act"
	},
	{
		id: "bh2",
		date: "2027-01-26",
		dayOfWeek: "Tuesday",
		name: "Republic Day",
		states: ["ALL"],
		category: "Negotiable Instruments Act"
	},
	{
		id: "bh3",
		date: "2027-02-25",
		dayOfWeek: "Thursday",
		name: "Maha Shivratri",
		states: [
			"MH",
			"GJ",
			"UP",
			"DL",
			"KA",
			"TS",
			"AP"
		],
		category: "Negotiable Instruments Act"
	},
	{
		id: "bh4",
		date: "2027-03-22",
		dayOfWeek: "Monday",
		name: "Holi / Dhulandi",
		states: [
			"MH",
			"GJ",
			"UP",
			"DL",
			"WB",
			"BR",
			"RJ"
		],
		category: "Negotiable Instruments Act"
	},
	{
		id: "bh5",
		date: "2027-04-01",
		dayOfWeek: "Thursday",
		name: "Annual Closing of Bank Accounts",
		states: ["ALL"],
		category: "Banks Closing Accounts"
	},
	{
		id: "bh6",
		date: "2027-04-07",
		dayOfWeek: "Wednesday",
		name: "Gudi Padwa / Ugadi",
		states: [
			"MH",
			"KA",
			"TS",
			"AP",
			"GA"
		],
		category: "Negotiable Instruments Act"
	},
	{
		id: "bh7",
		date: "2027-04-14",
		dayOfWeek: "Wednesday",
		name: "Dr. Ambedkar Jayanti / Tamil New Year",
		states: ["ALL"],
		category: "Negotiable Instruments Act"
	},
	{
		id: "bh8",
		date: "2027-05-01",
		dayOfWeek: "Saturday",
		name: "Maharashtra Day / May Day",
		states: [
			"MH",
			"KL",
			"WB",
			"TN"
		],
		category: "Negotiable Instruments Act"
	},
	{
		id: "bh9",
		date: "2027-08-15",
		dayOfWeek: "Sunday",
		name: "Independence Day",
		states: ["ALL"],
		category: "Negotiable Instruments Act"
	},
	{
		id: "bh10",
		date: "2027-09-05",
		dayOfWeek: "Sunday",
		name: "Ganesh Chaturthi",
		states: [
			"MH",
			"GJ",
			"GA",
			"KA",
			"TS",
			"AP"
		],
		category: "Negotiable Instruments Act"
	},
	{
		id: "bh11",
		date: "2027-10-02",
		dayOfWeek: "Saturday",
		name: "Mahatma Gandhi Jayanti",
		states: ["ALL"],
		category: "Negotiable Instruments Act"
	},
	{
		id: "bh12",
		date: "2027-10-10",
		dayOfWeek: "Sunday",
		name: "Dussehra (Vijayadashami)",
		states: ["ALL"],
		category: "Negotiable Instruments Act"
	},
	{
		id: "bh13",
		date: "2027-11-08",
		dayOfWeek: "Monday",
		name: "Diwali (Laxmi Pujan)",
		states: ["ALL"],
		category: "Negotiable Instruments Act"
	},
	{
		id: "bh14",
		date: "2027-11-09",
		dayOfWeek: "Tuesday",
		name: "Diwali Balipratipada / Vikram Samvat New Year",
		states: [
			"MH",
			"GJ",
			"RJ",
			"UP"
		],
		category: "Negotiable Instruments Act"
	},
	{
		id: "bh15",
		date: "2027-12-25",
		dayOfWeek: "Saturday",
		name: "Christmas Day",
		states: ["ALL"],
		category: "Negotiable Instruments Act"
	}
];
var RASHIFAL_DATA = [
	{
		rashiId: "mesha",
		name: "Mesha (Aries)",
		nameHi: "मेष",
		sanskritName: "मेष",
		westernSign: "Aries",
		ruler: "Mars (Mangal)",
		element: "Fire (Agni)",
		symbol: "Ram",
		syllables: [
			"Chu",
			"Che",
			"Cho",
			"La",
			"Li",
			"Lu",
			"Le",
			"Lo",
			"A"
		],
		dailyPrediction: {
			general: "Mars infuses vibrant energy and courage today. High confidence will help you tackle pending tasks effortlessly.",
			career: "New project responsibilities may arrive. Colleagues will appreciate your decisive problem-solving.",
			love: "Warm understanding prevails in marital ties. Singles might experience a mutual spark with someone at a work event.",
			health: "High stamina, but avoid overexertion during physical workouts. Drink plenty of water.",
			luckyColor: "Coral Red & Saffron",
			luckyNumber: "9",
			luckyTime: "08:30 AM to 10:15 AM"
		},
		weeklyPrediction: "This week highlights strategic financial decisions. Mid-week travel could open prosperous professional networking.",
		monthlyPrediction: "Jupiter transiting favorably supports educational expansions, competitive exams, and property gains throughout the month.",
		yearly2027Prediction: "2027 brings breakthrough career elevations. Saturn's placement encourages discipline, while Rahu transit in the 11th house supports sudden financial gains."
	},
	{
		rashiId: "vrishabha",
		name: "Vrishabha (Taurus)",
		nameHi: "वृषभ",
		sanskritName: "वृषभ",
		westernSign: "Taurus",
		ruler: "Venus (Shukra)",
		element: "Earth (Prithvi)",
		symbol: "Bull",
		syllables: [
			"I",
			"U",
			"E",
			"O",
			"Va",
			"Vi",
			"Vu",
			"Ve",
			"Vo"
		],
		dailyPrediction: {
			general: "Artistic appreciation and harmonious conversations dominate your day. Financial dealings remain stable.",
			career: "Creative pitches and client discussions will be favorably received. Excellent day for luxury retail professionals.",
			love: "Romantic evening with spouse. A thoughtful gesture brings joyful mutual appreciation.",
			health: "Throat or neck sensitivity might arise; prefer warm water with honey over chilled drinks.",
			luckyColor: "Pearl White & Emerald Green",
			luckyNumber: "6",
			luckyTime: "02:00 PM to 04:00 PM"
		},
		weeklyPrediction: "Focus on budget allocations. Family celebrations bring relatives together in cheerful spirits.",
		monthlyPrediction: "Career advancements and lucrative partnership agreements are well-aspected in the second half of the month.",
		yearly2027Prediction: "A landmark year for property and domestic harmony. Shukra provides creative fulfillment and social respect in 2027."
	},
	{
		rashiId: "mithuna",
		name: "Mithuna (Gemini)",
		nameHi: "मिथुन",
		sanskritName: "मिथुन",
		westernSign: "Gemini",
		ruler: "Mercury (Budh)",
		element: "Air (Vayu)",
		symbol: "Twins",
		syllables: [
			"Ka",
			"Ki",
			"Ku",
			"Gha",
			"Ng",
			"Chha",
			"Ke",
			"Ko",
			"Ha"
		],
		dailyPrediction: {
			general: "Intellectual dexterity is at its peak. Fast-paced communications and written correspondence yield quick dividends.",
			career: "Technical presentations and negotiation meetings succeed smoothly. Great day for software, media, and marketing.",
			love: "Engage in open, lighthearted conversations with your partner. Misunderstandings dissolve naturally.",
			health: "Keep mental anxiety in check with 15 minutes of Pranayama and mindful breathing.",
			luckyColor: "Parrot Green & Canary Yellow",
			luckyNumber: "5",
			luckyTime: "11:15 AM to 01:00 PM"
		},
		weeklyPrediction: "Short business trips yield positive leads. Review legal contracts thoroughly before executing.",
		monthlyPrediction: "Substantial intellectual breakthroughs and recognition in publishing, teaching, and IT fields.",
		yearly2027Prediction: "2027 is a transformative year for communication, international connections, and digital business ventures."
	},
	{
		rashiId: "karka",
		name: "Karka (Cancer)",
		nameHi: "कर्क",
		sanskritName: "कर्क",
		westernSign: "Cancer",
		ruler: "Moon (Chandra)",
		element: "Water (Jal)",
		symbol: "Crab",
		syllables: [
			"Hi",
			"Hu",
			"He",
			"Ho",
			"Da",
			"Di",
			"Du",
			"De",
			"Do"
		],
		dailyPrediction: {
			general: "Intuition is exceptionally sharp. Focus on domestic serenity and inner spiritual reflection.",
			career: "Colleagues seek your counsel on collaborative dilemmas. Real estate and culinary professions thrive.",
			love: "Emotional depth enriches relationships. Spending quiet evening time with family will be therapeutic.",
			health: "Digestive tract requires mindful eating; opt for fresh homemade sattvic food.",
			luckyColor: "Silver & Ocean Blue",
			luckyNumber: "2",
			luckyTime: "06:00 PM to 07:30 PM"
		},
		weeklyPrediction: "Auspicious news regarding family properties or children's accomplishments lifts your spirits.",
		monthlyPrediction: "Deepening emotional stability and savings growth. Charitable deeds multiply positive karma.",
		yearly2027Prediction: "A deeply fulfilling year of spiritual growth, home acquisitions, and family blessings in 2027."
	},
	{
		rashiId: "simha",
		name: "Simha (Leo)",
		nameHi: "सिंह",
		sanskritName: "सिंह",
		westernSign: "Leo",
		ruler: "Sun (Surya)",
		element: "Fire (Agni)",
		symbol: "Lion",
		syllables: [
			"Ma",
			"Mi",
			"Mu",
			"Me",
			"Mo",
			"Ta",
			"Ti",
			"Tu",
			"Te"
		],
		dailyPrediction: {
			general: "Surya Dev shines brightly on your charisma. Leadership opportunities manifest effortlessly.",
			career: "Senior executives endorse your proposals. Ideal timing for launching managerial initiatives.",
			love: "Generosity and warmth win your loved one's heart. Express appreciation without hesitation.",
			health: "Vitality remains high; incorporate cardiovascular exercise and morning sun exposure.",
			luckyColor: "Royal Gold & Ruby",
			luckyNumber: "1",
			luckyTime: "07:30 AM to 09:30 AM"
		},
		weeklyPrediction: "Professional authority expands significantly. Government-related sanctions or permissions arrive positively.",
		monthlyPrediction: "High recognition and prestigious accolades mark this month for Leos in governance, medicine, and entrepreneurship.",
		yearly2027Prediction: "2027 promises regal expansion, executive elevations, and victorious resolution of lingering disputes."
	},
	{
		rashiId: "kanya",
		name: "Kanya (Virgo)",
		nameHi: "कन्या",
		sanskritName: "कन्या",
		westernSign: "Virgo",
		ruler: "Mercury (Budh)",
		element: "Earth (Prithvi)",
		symbol: "Maiden",
		syllables: [
			"To",
			"Pa",
			"Pi",
			"Pu",
			"Sha",
			"Na",
			"Tha",
			"Pe",
			"Po"
		],
		dailyPrediction: {
			general: "Meticulous analytical attention ensures flawlessness in complex calculations and accounting.",
			career: "Audit reports, technical code, and research papers receive high commendation from peers.",
			love: "Practical gestures of care and service deepen your partner's gratitude and affection.",
			health: "Avoid skipping meals due to heavy work schedules; consume fresh seasonal fruits.",
			luckyColor: "Olive Green & Cream",
			luckyNumber: "5",
			luckyTime: "03:30 PM to 05:00 PM"
		},
		weeklyPrediction: "Systematic organization clears clutter at work. A profitable consulting opportunity may emerge.",
		monthlyPrediction: "Sound health recovery and clearing of debts mark this productive month.",
		yearly2027Prediction: "2027 is a masterclass in professional precision, skill enhancement, and commercial stabilization."
	},
	{
		rashiId: "tula",
		name: "Tula (Libra)",
		nameHi: "तुला",
		sanskritName: "तुला",
		westernSign: "Libra",
		ruler: "Venus (Shukra)",
		element: "Air (Vayu)",
		symbol: "Scales",
		syllables: [
			"Ra",
			"Ri",
			"Ru",
			"Re",
			"Ro",
			"Ta",
			"Ti",
			"Tu",
			"Te"
		],
		dailyPrediction: {
			general: "Equilibrium and diplomacy resolve complicated social negotiations. Aesthetics and music uplift your mood.",
			career: "Legal agreements, design ventures, and client negotiations proceed with remarkable mutual satisfaction.",
			love: "Romance blossoms. Unmarried Libras might receive promising matrimony proposals.",
			health: "Maintain posture awareness during long desk hours. Gentle yoga stretches will revitalize you.",
			luckyColor: "Sky Blue & Rose Pink",
			luckyNumber: "6",
			luckyTime: "10:00 AM to 12:00 PM"
		},
		weeklyPrediction: "Strategic partnerships flourish. Investments in art or interior enhancement prove satisfying.",
		monthlyPrediction: "Social prestige rises significantly. Invitations to high-profile gatherings and cultural events.",
		yearly2027Prediction: "2027 brings fruitful matrimonial alliances, legal triumphs, and lucrative commercial collaborations."
	},
	{
		rashiId: "vrishchika",
		name: "Vrishchika (Scorpio)",
		nameHi: "वृश्चिक",
		sanskritName: "वृश्चिक",
		westernSign: "Scorpio",
		ruler: "Mars & Ketu",
		element: "Water (Jal)",
		symbol: "Scorpion",
		syllables: [
			"To",
			"Na",
			"Ni",
			"Nu",
			"Ne",
			"No",
			"Ya",
			"Yi",
			"Yu"
		],
		dailyPrediction: {
			general: "Deep focus and psychological insight allow you to see through hidden motives and uncover vital solutions.",
			career: "Research, intelligence, forensic analysis, and surgical disciplines excel. Discreet work yields massive results.",
			love: "Passionate and loyal bonds. Honest sharing of vulnerabilities brings heartfelt closeness.",
			health: "Focus on detoxification; herbal infusions and green tea will soothe your internal system.",
			luckyColor: "Maroon & Deep Rust",
			luckyNumber: "9",
			luckyTime: "01:00 PM to 02:45 PM"
		},
		weeklyPrediction: "Sudden financial gains or inheritance resolutions are indicated. Guard confidential documents carefully.",
		monthlyPrediction: "Occult, research, and high-stakes financial operations prosper. Inner spiritual courage peaks.",
		yearly2027Prediction: "2027 represents profound personal metamorphosis, shedding old baggage and ascending to lasting empowerment."
	},
	{
		rashiId: "dhanu",
		name: "Dhanu (Sagittarius)",
		nameHi: "धनु",
		sanskritName: "धनु",
		westernSign: "Sagittarius",
		ruler: "Jupiter (Brihaspati)",
		element: "Fire (Agni)",
		symbol: "Archer / Centaur",
		syllables: [
			"Ye",
			"Yo",
			"Bha",
			"Bhi",
			"Bhu",
			"Dha",
			"Pha",
			"Dha",
			"Bhe"
		],
		dailyPrediction: {
			general: "Philosophical optimism and good fortune prevail. A mentor or respected guru provides illuminating guidance.",
			career: "Higher education, law, consulting, and publishing efforts gain substantial traction.",
			love: "Spiritual journeys or meaningful cultural discussions together reinforce marital joy.",
			health: "Liver and hip vitality is strong; maintain brisk morning walking routines.",
			luckyColor: "Bright Yellow & Saffron",
			luckyNumber: "3",
			luckyTime: "09:00 AM to 11:00 AM"
		},
		weeklyPrediction: "Foreign collaborations or pilgrimage plans materialize smoothly. Generous charitable impulses bring deep peace.",
		monthlyPrediction: "Jupiter's protective grace shields you from rivalries and ensures scholarly or career distinctions.",
		yearly2027Prediction: "2027 offers long-distance travel, spiritual awakening, and outstanding academic or institutional triumphs."
	},
	{
		rashiId: "makara",
		name: "Makara (Capricorn)",
		nameHi: "मकर",
		sanskritName: "मकर",
		westernSign: "Capricorn",
		ruler: "Saturn (Shani)",
		element: "Earth (Prithvi)",
		symbol: "Sea-Goat",
		syllables: [
			"Bho",
			"Ja",
			"Ji",
			"Khi",
			"Khu",
			"Khe",
			"Kho",
			"Ga",
			"Gi"
		],
		dailyPrediction: {
			general: "Unwavering perseverance and structural foresight guarantee steady progress on ambitious projects.",
			career: "Complex infrastructure, industrial engineering, and corporate planning goals are achieved on schedule.",
			love: "Devoted, steadfast commitment. Long-term family stability is prioritized.",
			health: "Joint and bone care is essential; ensure adequate calcium and morning Vitamin D.",
			luckyColor: "Charcoal Grey & Royal Navy",
			luckyNumber: "8",
			luckyTime: "04:00 PM to 05:45 PM"
		},
		weeklyPrediction: "Prudent investment portfolios yield consistent returns. Elders offer treasured blessings and support.",
		monthlyPrediction: "Professional endurance pays off with a major promotion or long-awaited leadership role.",
		yearly2027Prediction: "2027 is a monumental milestone year where past dedication crystallizes into lasting professional legacy."
	},
	{
		rashiId: "kumbha",
		name: "Kumbha (Aquarius)",
		nameHi: "कुंभ",
		sanskritName: "कुम्भ",
		westernSign: "Aquarius",
		ruler: "Saturn & Rahu",
		element: "Air (Vayu)",
		symbol: "Water-Bearer",
		syllables: [
			"Gu",
			"Ge",
			"Go",
			"Sa",
			"Si",
			"Su",
			"Se",
			"So",
			"Da"
		],
		dailyPrediction: {
			general: "Visionary thinking and humanitarian ideas inspire everyone around you. Community initiatives flourish.",
			career: "Breakthrough innovations in scientific, technological, and non-profit endeavors receive applause.",
			love: "Friendship forms the solid bedrock of your romance. Mutual intellectual respect shines.",
			health: "Circulation and calf wellness benefit from staying physically active and well-hydrated.",
			luckyColor: "Electric Cyan & Deep Indigo",
			luckyNumber: "7",
			luckyTime: "12:30 PM to 02:15 PM"
		},
		weeklyPrediction: "Networking with influential organizations opens doors. Collaborative team dynamics are energized.",
		monthlyPrediction: "Innovative inventions and social influence expand. Unexpected positive windfalls.",
		yearly2027Prediction: "2027 empowers your unconventional visions, bringing mass influence and progressive breakthroughs."
	},
	{
		rashiId: "meena",
		name: "Meena (Pisces)",
		nameHi: "मीन",
		sanskritName: "मीन",
		westernSign: "Pisces",
		ruler: "Jupiter (Brihaspati)",
		element: "Water (Jal)",
		symbol: "Two Fish",
		syllables: [
			"Di",
			"Du",
			"Th",
			"Jha",
			"Jn",
			"De",
			"Do",
			"Ch",
			"Chi"
		],
		dailyPrediction: {
			general: "Compassion, artistic imagination, and intuitive mysticism are profoundly heightened today.",
			career: "Artistic composition, philanthropic ventures, and counseling professions experience divine flow.",
			love: "Unconditional empathy and romantic tenderness soothe your partner's heart.",
			health: "Restful sleep and meditative music in the evening recharge your subtle energy body.",
			luckyColor: "Sea Green & Golden Saffron",
			luckyNumber: "3",
			luckyTime: "08:00 AM to 10:00 AM"
		},
		weeklyPrediction: "Spiritual retreats and creative pursuits bring deep emotional peace. Financial stability remains assured.",
		monthlyPrediction: "Inner enlightenment and international or overseas opportunities align beautifully.",
		yearly2027Prediction: "2027 is a year of deep spiritual transcendence, charitable fulfillment, and creative masterpiece creation."
	}
];
var BABY_NAMES_DATA = [
	{
		id: "b1",
		name: "Aarav",
		gender: "Boy",
		meaning: "Peaceful, melodious sound, wise reflection",
		rashi: "Mesha",
		nakshatra: "Ashwini",
		startingLetter: "A",
		origin: "Sanskrit",
		numerology: 1
	},
	{
		id: "b2",
		name: "Ananya",
		gender: "Girl",
		meaning: "Matchless, unique, Goddess Parvati",
		rashi: "Mesha",
		nakshatra: "Krittika",
		startingLetter: "A",
		origin: "Sanskrit",
		numerology: 6
	},
	{
		id: "b3",
		name: "Advait",
		gender: "Boy",
		meaning: "Non-dual, unique, Brahma, peerless unity",
		rashi: "Mesha",
		nakshatra: "Krittika",
		startingLetter: "A",
		origin: "Vedic",
		numerology: 9
	},
	{
		id: "b4",
		name: "Bhavya",
		gender: "Girl",
		meaning: "Grand, splendid, auspicious, Maa Parvati",
		rashi: "Dhanu",
		nakshatra: "Mula",
		startingLetter: "Bha",
		origin: "Sanskrit",
		numerology: 3
	},
	{
		id: "b5",
		name: "Chirag",
		gender: "Boy",
		meaning: "Radiant lamp, beacon of light and guidance",
		rashi: "Mithuna",
		nakshatra: "Ardra",
		startingLetter: "Ch",
		origin: "Sanskrit",
		numerology: 4
	},
	{
		id: "b6",
		name: "Devansh",
		gender: "Boy",
		meaning: "Divine part of God, sacred spiritual essence",
		rashi: "Karka",
		nakshatra: "Pushya",
		startingLetter: "De",
		origin: "Sanskrit",
		numerology: 7
	},
	{
		id: "b7",
		name: "Divya",
		gender: "Girl",
		meaning: "Divine light, heavenly celestial brilliance",
		rashi: "Karka",
		nakshatra: "Pushya",
		startingLetter: "Di",
		origin: "Sanskrit",
		numerology: 1
	},
	{
		id: "b8",
		name: "Eshaan",
		gender: "Boy",
		meaning: "Lord Shiva, ruling sun, guardian of North-East",
		rashi: "Vrishabha",
		nakshatra: "Krittika",
		startingLetter: "E",
		origin: "Sanskrit",
		numerology: 5
	},
	{
		id: "b9",
		name: "Gauri",
		gender: "Girl",
		meaning: "Pure white radiance, Goddess Parvati",
		rashi: "Kumbha",
		nakshatra: "Dhanishta",
		startingLetter: "Ga",
		origin: "Sanskrit",
		numerology: 8
	},
	{
		id: "b10",
		name: "Hriday",
		gender: "Boy",
		meaning: "Heart, compassion, the sacred spiritual core",
		rashi: "Mithuna",
		nakshatra: "Punarvasu",
		startingLetter: "Ha",
		origin: "Sanskrit",
		numerology: 2
	},
	{
		id: "b11",
		name: "Ishita",
		gender: "Girl",
		meaning: "Mastery, divine supremacy, wealthy and respected",
		rashi: "Vrishabha",
		nakshatra: "Rohini",
		startingLetter: "I",
		origin: "Sanskrit",
		numerology: 9
	},
	{
		id: "b12",
		name: "Kabir",
		gender: "Boy",
		meaning: "Great, famous mystic saint, boundless spirit",
		rashi: "Mithuna",
		nakshatra: "Mrigashirsha",
		startingLetter: "Ka",
		origin: "Indian",
		numerology: 3
	},
	{
		id: "b13",
		name: "Kavya",
		gender: "Girl",
		meaning: "Poetry in motion, lyrical wisdom, artistic grace",
		rashi: "Mithuna",
		nakshatra: "Mrigashirsha",
		startingLetter: "Ka",
		origin: "Sanskrit",
		numerology: 5
	},
	{
		id: "b14",
		name: "Lakshya",
		gender: "Boy",
		meaning: "Focused aim, divine goal, purpose of life",
		rashi: "Mesha",
		nakshatra: "Ashwini",
		startingLetter: "La",
		origin: "Sanskrit",
		numerology: 1
	},
	{
		id: "b15",
		name: "Mira",
		gender: "Girl",
		meaning: "Ocean, boundless devotee of Lord Krishna",
		rashi: "Simha",
		nakshatra: "Magha",
		startingLetter: "Mi",
		origin: "Sanskrit",
		numerology: 7
	},
	{
		id: "b16",
		name: "Neev",
		gender: "Boy",
		meaning: "Firm foundation, inception of righteousness",
		rashi: "Vrishchika",
		nakshatra: "Anuradha",
		startingLetter: "Ne",
		origin: "Sanskrit",
		numerology: 4
	},
	{
		id: "b17",
		name: "Navya",
		gender: "Girl",
		meaning: "Ever fresh, youthful praise, modern elegance",
		rashi: "Vrishchika",
		nakshatra: "Anuradha",
		startingLetter: "Na",
		origin: "Sanskrit",
		numerology: 6
	},
	{
		id: "b18",
		name: "Omkar",
		gender: "Boy",
		meaning: "The sacred primordial sound OM, pure consciousness",
		rashi: "Vrishabha",
		nakshatra: "Rohini",
		startingLetter: "O",
		origin: "Vedic",
		numerology: 9
	},
	{
		id: "b19",
		name: "Prisha",
		gender: "Girl",
		meaning: "Beloved gift of God, graceful and loving",
		rashi: "Kanya",
		nakshatra: "Hasta",
		startingLetter: "Pa",
		origin: "Sanskrit",
		numerology: 2
	},
	{
		id: "b20",
		name: "Reyansh",
		gender: "Boy",
		meaning: "First ray of sunlight, avatar of Lord Vishnu",
		rashi: "Tula",
		nakshatra: "Chitra",
		startingLetter: "Re",
		origin: "Sanskrit",
		numerology: 1
	},
	{
		id: "b21",
		name: "Riya",
		gender: "Girl",
		meaning: "Graceful singer, flowing prosperity, Lakshmi",
		rashi: "Tula",
		nakshatra: "Chitra",
		startingLetter: "Ri",
		origin: "Sanskrit",
		numerology: 8
	},
	{
		id: "b22",
		name: "Samar",
		gender: "Boy",
		meaning: "Heroic leader, evening conversation, courageous",
		rashi: "Kumbha",
		nakshatra: "Shatabhisha",
		startingLetter: "Sa",
		origin: "Sanskrit",
		numerology: 5
	},
	{
		id: "b23",
		name: "Saanvi",
		gender: "Girl",
		meaning: "Goddess Lakshmi, one who is followed and revered",
		rashi: "Kumbha",
		nakshatra: "Shatabhisha",
		startingLetter: "Sa",
		origin: "Sanskrit",
		numerology: 3
	},
	{
		id: "b24",
		name: "Tanmay",
		gender: "Boy",
		meaning: "Engrossed in divine meditation, absorbed in joy",
		rashi: "Tula",
		nakshatra: "Swati",
		startingLetter: "Ta",
		origin: "Sanskrit",
		numerology: 6
	},
	{
		id: "b25",
		name: "Tara",
		gender: "Girl",
		meaning: "Radiant star, Goddess of compassion and guidance",
		rashi: "Tula",
		nakshatra: "Swati",
		startingLetter: "Ta",
		origin: "Sanskrit",
		numerology: 9
	},
	{
		id: "b26",
		name: "Utkarsh",
		gender: "Boy",
		meaning: "High excellence, prosperity, ascent to greatness",
		rashi: "Vrishabha",
		nakshatra: "Krittika",
		startingLetter: "U",
		origin: "Sanskrit",
		numerology: 1
	},
	{
		id: "b27",
		name: "Vedant",
		gender: "Boy",
		meaning: "Ultimate Vedic philosophy, supreme wisdom",
		rashi: "Vrishabha",
		nakshatra: "Rohini",
		startingLetter: "Ve",
		origin: "Vedic",
		numerology: 7
	},
	{
		id: "b28",
		name: "Vanya",
		gender: "Girl",
		meaning: "Gracious gift of nature, wild beauty, peaceful",
		rashi: "Vrishabha",
		nakshatra: "Rohini",
		startingLetter: "Va",
		origin: "Sanskrit",
		numerology: 4
	},
	{
		id: "b29",
		name: "Yash",
		gender: "Boy",
		meaning: "Glory, triumph, honor, divine victory",
		rashi: "Vrishchika",
		nakshatra: "Jyeshtha",
		startingLetter: "Ya",
		origin: "Sanskrit",
		numerology: 2
	},
	{
		id: "b30",
		name: "Zara",
		gender: "Girl",
		meaning: "Radiance of dawn, blooming fragrant blossom",
		rashi: "Meena",
		nakshatra: "Purva Bhadrapada",
		startingLetter: "Jha",
		origin: "Indian",
		numerology: 5
	}
];
var ARTICLES_DATA = [
	{
		slug: "hindu-calendar-2027-guide",
		title: "Hindu Calendar 2027 Complete Guide: Samvat, Months, Tithis & Astronomical Science",
		category: "Vedic Astronomy",
		readTime: "6 min read",
		publishedDate: "2026-09-26",
		excerpt: "An authoritative examination of the 2027 lunisolar calendar architecture, explaining Vikram Samvat 2083-2084, Shalivahana Shaka 1948-1949, and the exact planetary alignments governing this auspicious year.",
		content: [
			"The Hindu calendar is an exquisite lunisolar timekeeping system codified thousands of years ago in texts like the Surya Siddhanta, Vedanga Jyotisha, and Aryabhatiya. Unlike purely solar calendars (such as the Gregorian calendar) or purely lunar calendars (which wander across seasons), the Hindu calendar maintains exact harmony with both the solar year (defining seasons or Ritus) and lunar phases (defining tithis and religious observances).",
			"The year 2027 encompasses Vikram Samvat 2083 leading into Vikram Samvat 2084 on Chaitra Shukla Pratipada (April 7, 2027). Simultaneously, it observes Shalivahana Shaka 1948 transitioning to Shaka 1949, predominantly celebrated across Maharashtra, Karnataka, Andhra Pradesh, and Goa.",
			"A lunar month lasts approximately 29.53 days, consisting of two fortnights: the waxing Shukla Paksha (culminating in the full moon, Purnima) and the waning Krishna Paksha (culminating in the new moon, Amavasya). Because 12 lunar months equal approximately 354 days (around 11 days shorter than the solar year of 365.25 days), the calendar inserts an extra intercalary month (Adhika Masa or Purushottama Masa) roughly every 32.5 months to ensure that religious festivals always fall in their natural agricultural and seasonal cycles.",
			"Our NewsDarshan calculation algorithms honor the classical Surya Siddhanta principles combined with modern topocentric ephemeris coordinates, ensuring that the tithi, nakshatra, and sunset times displayed for your specific city are mathematically accurate to within seconds."
		],
		relatedFestivals: [
			"gudi-padwa-ugadi-2027",
			"makar-sankranti-2027",
			"diwali-deepavali-2027"
		],
		faq: [
			{
				question: "What is the Vikram Samvat year in 2027?",
				answer: "In 2027, Vikram Samvat 2083 runs until April 6, 2027, after which Vikram Samvat 2084 commences on Chaitra Shukla Pratipada (April 7, 2027)."
			},
			{
				question: "Is 2027 an Adhika Masa (leap month) year?",
				answer: "The intercalary Adhika Masa cycle is calculated strictly by the absence of a solar transit (Sankranti) within a lunar month, ensuring seamless synchronization with natural solar seasons."
			},
			{
				question: "Why do festival dates differ across North and South India?",
				answer: "North India predominantly follows the Purnimant calendar system (where the month ends on Purnima), whereas South India, Maharashtra, and Gujarat follow the Amavasyant system (where the month ends on Amavasya). While month names vary by two weeks, the exact tithi of all major festivals remains identical throughout India."
			}
		]
	},
	{
		slug: "purnimant-vs-amavasyant-calendars",
		title: "Purnimant vs Amavasyant Calendars: Understanding Regional Indian Calendar Systems",
		category: "Regional Traditions",
		readTime: "5 min read",
		publishedDate: "2026-09-26",
		excerpt: "Why does Shravan month begin two weeks earlier in Varanasi than in Mumbai? Discover the historical divergence between the northern Purnimant system and the western/southern Amavasyant system.",
		content: [
			"One of the most common questions seekers ask is why calendars in Uttar Pradesh, Bihar, Rajasthan, and Madhya Pradesh designate a month nearly 15 days ahead of calendars in Maharashtra, Gujarat, Karnataka, Andhra Pradesh, and Telangana.",
			"The foundational reason lies in the method of lunar month demarcation. In the Purnimant system (followed in North India), the lunar month begins on the day after Purnima (Krishna Pratipada) and concludes on the next Purnima. The dark fortnight (Krishna Paksha) comes first, followed by the bright fortnight (Shukla Paksha).",
			"In contrast, the Amavasyant system (also called Mukhyamana, followed in Maharashtra, Gujarat, Karnataka, Andhra, and Tamil Nadu) begins the month on Shukla Pratipada (the day after the New Moon) and concludes on Amavasya. Here, the bright fortnight comes first, followed by the dark fortnight.",
			"Remarkably, both systems celebrate festivals on the exact same cosmic day! For example, Krishna Janmashtami is celebrated on Bhadrapada Krishna Ashtami in North India, while in Maharashtra and Gujarat it is called Shravana Krishna Ashtami. In reality, it is the exact same moon phase and identical calendar day."
		],
		relatedFestivals: ["krishna-janmashtami-2027", "maha-shivratri-2027"],
		faq: [{
			question: "Which states follow the Amavasyant calendar?",
			answer: "Maharashtra, Gujarat, Karnataka, Andhra Pradesh, Telangana, and Goa follow the Amavasyant calendar system."
		}, {
			question: "Which states follow the Purnimant calendar?",
			answer: "Uttar Pradesh, Bihar, Rajasthan, Madhya Pradesh, Haryana, Punjab, Himachal Pradesh, and Uttarakhand follow the Purnimant system."
		}]
	},
	{
		slug: "science-of-choghadiya-muhurat",
		title: "The Science of Choghadiya: Auspicious and Inauspicious Planetary Hours Explained",
		category: "Astrology & Muhurat",
		readTime: "5 min read",
		publishedDate: "2026-09-26",
		excerpt: "How to utilize the 7 classical Choghadiyas (Amrit, Shubh, Labh, Chal, Rog, Kaal, Udveg) for daily decision making, travel, business deals, and vehicle purchases.",
		content: [
			"The word Choghadiya originates from \"Chau-Ghati\" meaning four Ghatis (approximately 96 minutes or 1.6 hours). In classical Indian astrology, each day from sunrise to sunset, and each night from sunset to the next sunrise, is divided into eight equal time partitions, seven of which cycle under the rulership of planetary energies.",
			"The seven Choghadiyas are categorized into three auspicious periods: Amrit (ruled by Moon, highly auspicious for all divine tasks), Shubh (ruled by Jupiter, ideal for religious ceremonies and weddings), and Labh (ruled by Mercury, optimum for commercial ventures and education).",
			"Chal is considered neutral (ruled by Venus, recommended for swift travel and movement). Conversely, Rog (Mars, brings obstacles), Kaal (Saturn, delays and friction), and Udveg (Sun, anxiety and restlessness) are treated as inauspicious periods where starting new ventures should be avoided.",
			"NewsDarshan calculates real-time day and night Choghadiya partitions dynamically adjusted for your city's exact sunrise and sunset down to the precise minute."
		],
		relatedFestivals: ["akshaya-tritiya-2027", "diwali-deepavali-2027"],
		faq: [{
			question: "Which is the best Choghadiya for starting a journey?",
			answer: "Amrit, Shubh, and Chal Choghadiyas are traditionally considered ideal for beginning travels."
		}, {
			question: "Does Choghadiya timing vary by city?",
			answer: "Yes, because Choghadiya intervals are calculated by dividing the exact local day length (sunset minus sunrise) by eight, timings vary by location."
		}]
	},
	{
		slug: "ekadashi-vrat-rules-parana-science",
		title: "Ekadashi Vrat Rules & Parana Science: Harivasara and Dwadashi Windows Explained",
		category: "Vrat & Observances",
		readTime: "6 min read",
		publishedDate: "2026-10-02",
		excerpt: "Understand the scriptural rules of Ekadashi fasting, the difference between Smarta and Vaishnava Ekadashi, Harivasara restrictions, and how Parana timings are calculated.",
		content: [
			"Ekadashi—the eleventh lunar day (Tithi) of both the waxing (Shukla) and waning (Krishna) fortnights—is revered across Hindu scriptures such as the Padma Purana and Skanda Purana as the supreme day of spiritual discipline, meditation, and detoxification.",
			"Determining the exact Gregorian date of an Ekadashi fast requires analyzing Arunodaya (the 96-minute period equal to four Ghatis before local sunrise). When Dashami (the tenth tithi) extends into Arunodaya, the Ekadashi is classified as Viddha (mixed with Dashami). While Smarta householders observe Ekadashi when it prevails at sunrise, Bhagavata and Vaishnava traditions strictly fast on Shuddha (pure) Ekadashi, moving the fast to Dwadashi if any Dashami Vedha touches Arunodaya.",
			"Equally important is Parana—the ceremonial breaking of the fast on the morning after Ekadashi. Parana must be performed during the Dwadashi tithi before it expires, while strictly avoiding Harivasara (the first one-fourth duration of Dwadashi tithi).",
			"NewsDarshan computes all 24 Ekadashi dates and next-morning Parana windows for 2027 using precise solar sunrise and lunar elongation tables."
		],
		relatedFestivals: ["maha-shivratri-2027", "krishna-janmashtami-2027"],
		faq: [{
			question: "What is Harivasara in Ekadashi Parana?",
			answer: "Harivasara is the first quarter (first 25%) of the Dwadashi tithi immediately following Ekadashi. Scriptures state that one should wait for Harivasara to conclude before breaking the Ekadashi fast."
		}, {
			question: "Why are there sometimes two consecutive days of Ekadashi?",
			answer: "When Ekadashi touches Arunodaya with Dashami Vedha on day one and extends past sunrise on day two, Smarta followers fast on the first day while Vaishnava/ISKCON followers fast on the second (Mahadwadashi) day."
		}]
	},
	{
		slug: "rahu-kaal-yamaganda-abhijit-muhurat-guide",
		title: "Rahu Kaal, Yamaganda & Abhijit Muhurat: How Daily Vedic Time Windows Work",
		category: "Vedic Timekeeping",
		readTime: "5 min read",
		publishedDate: "2026-10-05",
		excerpt: "Learn how daily Rahu Kaal, Yamaganda, Gulika Kaal, and the auspicious midday Abhijit Muhurat are mathematically derived from your city sunrise and sunset.",
		content: [
			"In Vedic Panchang timekeeping, the daytime span between local Sunrise (Suryodaya) and Sunset (Suryasta) is known as Dinamana. Rather than using fixed clock hours (which assume a 6:00 AM sunrise and 6:00 PM sunset), authentic Panchang divides the actual Dinamana into eight equal segments.",
			"Each day of the week assigns one of these eight daytime segments to Rahu Kaal, one to Yamaganda, and one to Gulika Kaal. Because Rahu Kaal is governed by the shadow node Rahu, initiating new contracts, weddings, or financial investments is avoided during that 1.5-hour window, though routine ongoing work continues unhindered.",
			"Conversely, Abhijit Muhurat spans the 48-minute window (two Ghatis) centered directly on local Solar Noon (Madhyahna)—the exact midpoint between sunrise and sunset. Classical Muhurat texts celebrate Abhijit Muhurat as capable of neutralizing minor planetary afflictions when urgent auspicious work must be undertaken."
		],
		relatedFestivals: ["ram-navami-2027", "akshaya-tritiya-2027"],
		faq: [{
			question: "How is Rahu Kaal calculated for my city?",
			answer: "Subtract local sunrise from local sunset to find total daylight duration, divide by 8, and select the segment corresponding to the weekday (e.g., 2nd segment on Monday, 8th on Sunday, 5th on Wednesday)."
		}, {
			question: "What is the duration of Abhijit Muhurat?",
			answer: "Abhijit Muhurat lasts approximately one fifteenth (1/15th) of the daytime duration—roughly 48 minutes centered on local solar noon."
		}]
	}
];
// src/data/localization.ts
var SUPPORTED_LANGUAGES = [
	{
		code: "en",
		name: "English",
		nativeName: "English",
		script: "Latin"
	},
	{
		code: "hi",
		name: "Hindi",
		nativeName: "हिन्दी",
		script: "Devanagari"
	},
	{
		code: "mr",
		name: "Marathi",
		nativeName: "मराठी",
		script: "Devanagari"
	},
	{
		code: "gu",
		name: "Gujarati",
		nativeName: "ગુજરાતી",
		script: "Gujarati"
	},
	{
		code: "te",
		name: "Telugu",
		nativeName: "తెలుగు",
		script: "Telugu"
	},
	{
		code: "ta",
		name: "Tamil",
		nativeName: "தமிழ்",
		script: "Tamil"
	},
	{
		code: "kn",
		name: "Kannada",
		nativeName: "ಕನ್ನಡ",
		script: "Kannada"
	},
	{
		code: "ml",
		name: "Malayalam",
		nativeName: "മലയാളം",
		script: "Malayalam"
	},
	{
		code: "bn",
		name: "Bengali",
		nativeName: "বাংলা",
		script: "Bengali"
	},
	{
		code: "or",
		name: "Odia",
		nativeName: "ଓଡ଼ିଆ",
		script: "Odia"
	},
	{
		code: "pa",
		name: "Punjabi",
		nativeName: "ਪੰਜਾਬੀ",
		script: "Gurmukhi"
	},
	{
		code: "as",
		name: "Assamese",
		nativeName: "অসমীয়া",
		script: "Bengali-Assamese"
	}
];
var REGIONAL_CALENDARS_INFO = {
	marathi: {
		name: "Marathi Calendar 2027",
		nativeName: "मराठी दिनदर्शिका २०२७",
		language: "mr",
		eraName: "Shalivahana Shaka 1948–1949",
		year2027: "शके १९४८ - १९४९",
		startingMonth: "Chaitra (चैत्र)",
		system: "Amavasyant",
		description: "Authentic Marathi Panchang following the Shalivahana Shaka calendar and Chaitradi Amavasyant system, highlighting Maharashtra festivals such as Gudi Padwa, Ashadhi Ekadashi, Ganeshotsav, Pola, and Narali Purnima.",
		monthNames: [
			"चैत्र",
			"वैशाख",
			"ज्येष्ठ",
			"आषाढ",
			"श्रावण",
			"भाद्रपद",
			"अश्विन",
			"कार्तिक",
			"मार्गशीर्ष",
			"पौष",
			"माघ",
			"फाल्गुन"
		]
	},
	gujarati: {
		name: "Gujarati Calendar 2027",
		nativeName: "ગુજરાતી કેલેન્ડર ૨૦૨૭",
		language: "gu",
		eraName: "Vikram Samvat 2083–2084",
		year2027: "વિક્રમ સંવત ૨૦૮૩ - ૨૦૮૪",
		startingMonth: "Kartak (કારતક)",
		system: "Amavasyant",
		description: "Comprehensive Gujarati Panchang following Vikram Samvat with Kartakadi month sequence, featuring Bestu Varas, Janmashtami, Navratri Garba, and Uttarayan.",
		monthNames: [
			"કારતક",
			"માગશર",
			"પોષ",
			"મહા",
			"ફાગણ",
			"ચૈત્ર",
			"વૈશાખ",
			"જેઠ",
			"અષાઢ",
			"શ્રાવણ",
			"ભાદરવો",
			"આસો"
		]
	},
	telugu: {
		name: "Telugu Calendar 2027",
		nativeName: "తెలుగు క్యాలెండర్ 2027",
		language: "te",
		eraName: "Shalivahana Shaka / Telugu Samvatsaram",
		year2027: "శక సంవత్సరం 1948 - 1949",
		startingMonth: "Chaitramu (చైత్రము)",
		system: "Amavasyant",
		description: "Traditional Telugu Panchangam including Tithi, Nakshatram, Varjyam, Rahukalam, Durmuhurtham, Ugadi, Bonalu, and Bathukamma.",
		monthNames: [
			"చైత్రము",
			"వైశాఖము",
			"జ్యేష్ఠము",
			"ఆషాఢము",
			"శ్రావణము",
			"భాద్రపదము",
			"ఆశ్వయుజము",
			"కార్తీకము",
			"మార్గశిరము",
			"పుష్యము",
			"మాఘము",
			"ఫాల్గుణము"
		]
	},
	tamil: {
		name: "Tamil Calendar 2027",
		nativeName: "தமிழ் நாட்காட்டி 2027",
		language: "ta",
		eraName: "Thiruvalluvar Aandu 2058 / Solar Tamil Varudam",
		year2027: "திருவள்ளுவர் ஆண்டு 2058",
		startingMonth: "Chittirai (சித்திரை)",
		system: "Solar",
		description: "Complete Tamil Natkatti based on solar movement from Chittirai to Panguni, detailing Nalla Neram, Gowri Panchangam, Rahu Kalam, Yamagandam, Puthandu, Pongal, and Thaipusam.",
		monthNames: [
			"சித்திரை",
			"வைகாசி",
			"ஆனி",
			"ஆடி",
			"ஆவணி",
			"புரட்டாசி",
			"ஐப்பசி",
			"கார்த்திகை",
			"மார்கழி",
			"தை",
			"மாசி",
			"பங்குனி"
		]
	},
	kannada: {
		name: "Kannada Calendar 2027",
		nativeName: "ಕನ್ನಡ ಕ್ಯಾಲೆಂಡರ್ 2027",
		language: "kn",
		eraName: "Shalivahana Shaka 1948–1949",
		year2027: "ಶಕ 1948 - 1949",
		startingMonth: "Chaitra (ಚೈತ್ರ)",
		system: "Amavasyant",
		description: "Vedic Kannada Panchanga indicating Dina Bhavishya, Shaka Samvatsara, Yugadi, Karaga, and Mysore Dasara celebrations.",
		monthNames: [
			"ಚೈತ್ರ",
			"ವೈಶಾಖ",
			"ಜ್ಯೇಷ್ಠ",
			"ಆಷಾಢ",
			"ಶ್ರಾವಣ",
			"ಭಾದ್ರಪದ",
			"ಆಶ್ವಯುಜ",
			"ಕಾರ್ತಿಕ",
			"ಮಾರ್ಗಶಿರ",
			"ಪುಷ್ಯ",
			"ಮಾಘ",
			"ಫಾಲ್ಗುಣ"
		]
	},
	malayalam: {
		name: "Malayalam Calendar 2027",
		nativeName: "മലയാള കലണ്ടർ 2027",
		language: "ml",
		eraName: "Kollam Era (Kollavarsham 1202–1203)",
		year2027: "കൊല്ലവർഷം 1202 - 1203",
		startingMonth: "Chingam (ചിങ്ങം)",
		system: "Solar",
		description: "Traditional Kollavarsham solar calendar highlighting Nakshtram, Vishu, Onam, Mandala Pooja, and Sabarimala Makaravilakku.",
		monthNames: [
			"ചിങ്ങം",
			"കന്നി",
			"തുലാം",
			"വൃശ്ചികം",
			"ധനു",
			"മകരം",
			"കുംഭം",
			"മീനം",
			"മേടം",
			"ഇടവം",
			"മിഥുനം",
			"കർക്കടകം"
		]
	},
	bengali: {
		name: "Bengali Calendar 2027",
		nativeName: "বাংলা ক্যালেন্ডার ১৪৩৩ - ১৪৩৪",
		language: "bn",
		eraName: "Bangabda 1433–1434",
		year2027: "বঙ্গাব্দ ১৪৩৩ - ১৪৩৪",
		startingMonth: "Boishakh (বৈশাখ)",
		system: "Solar",
		description: "Authentic Bengali Panjika showcasing Pohela Boishakh, Durga Puja Nirghonto, Kali Puja, Saraswati Puja, and Ekadashi dates.",
		monthNames: [
			"বৈশাখ",
			"জ্যৈষ্ঠ",
			"আষাঢ়",
			"শ্রাবণ",
			"ভাদ্র",
			"আশ্বিন",
			"কার্তিক",
			"অগ্রহায়ণ",
			"পৌষ",
			"মাঘ",
			"ফাল্গুন",
			"চৈত্র"
		]
	},
	odia: {
		name: "Odia Calendar 2027",
		nativeName: "ଓଡ଼ିଆ କ୍ୟାଲେଣ୍ଡର ୨୦୨୭",
		language: "or",
		eraName: "Utkala Samvat / Odia Panji",
		year2027: "ଉତ୍କଳ ସମ୍ବତ",
		startingMonth: "Baisakha (ବୈଶାଖ)",
		system: "Amavasyant",
		description: "Detailed Odia Kohinoor and Asali Panjika featuring Ratha Yatra, Pana Sankranti, Raja Parba, and Kumar Purnima.",
		monthNames: [
			"ବୈଶାଖ",
			"ଜ୍ୟେଷ୍ଠ",
			"ଆଷାଢ଼",
			"ଶ୍ରାବଣ",
			"ଭାଦ୍ରବ",
			"ଆଶ୍ୱିନ",
			"କାର୍ତ୍ତିକ",
			"ମାର୍ଗଶିର",
			"ପୌଷ",
			"ମାଘ",
			"ଫାଲ୍ଗୁନ",
			"ଚୈତ୍ର"
		]
	},
	hindi: {
		name: "Hindi Calendar 2027",
		nativeName: "हिन्दी कैलेंडर २०२७",
		language: "hi",
		eraName: "Vikram Samvat 2083–2084 (Purnimant)",
		year2027: "विक्रम संवत २०८३ - २०८४",
		startingMonth: "Chaitra (चैत्र)",
		system: "Purnimant",
		description: "Comprehensive North Indian Hindi Panchang adhering to the Purnimant system, covering major vrat, festivals, and Abujha muhurats.",
		monthNames: [
			"चैत्र",
			"वैशाख",
			"ज्येष्ठ",
			"आषाढ़",
			"श्रावण",
			"भाद्रपद",
			"अश्विन",
			"कार्तिक",
			"मार्गशीर्ष",
			"पौष",
			"माघ",
			"फाल्गुन"
		]
	},
	punjabi: {
		name: "Punjabi Calendar 2027",
		nativeName: "ਪੰਜਾਬੀ ਕੈਲੰਡਰ ੨੦੨੭",
		language: "pa",
		eraName: "Nanakshahi / Bikrami Samvat",
		year2027: "ਬਿਕ੍ਰਮੀ ਸੰਮਤ",
		startingMonth: "Chet (ਚੇਤ)",
		system: "Solar",
		description: "Punjabi calendar documenting Baisakhi, Lohri, Gurpurab of the Ten Sikh Gurus, and Sangrand dates.",
		monthNames: [
			"ਚੇਤ",
			"ਵੈਸਾਖ",
			"ਜੇਠ",
			"ਹਾੜ੍ਹ",
			"ਸਾਵਣ",
			"ਭਾਦੋਂ",
			"ਅੱਸੂ",
			"ਕੱਤਕ",
			"ਮੱਘਰ",
			"ਪੋਹ",
			"ਮਾਘ",
			"ਫੱਗਣ"
		]
	},
	assamese: {
		name: "Assamese Calendar 2027",
		nativeName: "অসমীয়া কেলেণ্ডাৰ ২০২৭",
		language: "as",
		eraName: "Bhaskarabda / Sakabda",
		year2027: "ভাস্কৰাব্দ",
		startingMonth: "Bohag (ব'হাগ)",
		system: "Solar",
		description: "Assamese Panjika highlighting Rongali Bihu (Bohag Bihu), Kati Bihu, Magh Bihu, and Ambubachi Mela at Kamakhya Temple.",
		monthNames: [
			"ব'হাগ",
			"জেঠ",
			"আহাৰ",
			"শাওণ",
			"ভাদ",
			"আহিন",
			"কাতি",
			"আঘোণ",
			"পুহ",
			"মাঘ",
			"ফাগুন",
			"চ'ত"
		]
	}
};
var UI_TRANSLATIONS = {
	en: {
		brand: "NewsDarshan",
		tagline: "Hindu Calendar, Panchang & Vedic Astronomy",
		hinduCalendar: "Hindu Calendar 2027",
		panchang: "Panchang",
		festivals: "Festivals",
		vrat: "Vrat & Upvas",
		muhurat: "Shubh Muhurat",
		rashifal: "Rashifal (Horoscope)",
		holidays: "Holidays",
		bankHolidays: "Bank Holidays",
		babyNames: "Baby Names",
		tools: "Vedic Tools",
		todayPanchang: "Today's Panchang",
		todayChoghadiya: "Today's Choghadiya",
		todayHoroscope: "Today's Horoscope",
		regionalCalendars: "Regional Calendars",
		nextShubhMuhurat: "Next Shubh Muhurat",
		nextEkadashi: "Next Ekadashi",
		nextPurnima: "Next Purnima",
		nextAmavasya: "Next Amavasya",
		myRashi: "My Rashifal",
		notifications: "Notifications",
		selectCity: "Select City",
		searchPlaceholder: "Search festivals, dates, tithis, rashis...",
		readMore: "Read Full Guide",
		viewAll: "View All",
		calendar2027: "Hindu Calendar 2027",
		sunrise: "Sunrise",
		sunset: "Sunset",
		moonrise: "Moonrise",
		moonset: "Moonset",
		tithi: "Tithi",
		nakshatra: "Nakshatra",
		yoga: "Yoga",
		karana: "Karana",
		paksha: "Paksha",
		rahuKaal: "Rahu Kaal",
		yamaganda: "Yamaganda",
		gulika: "Gulika Kaal",
		abhijit: "Abhijit Muhurat",
		brahmaMuhurat: "Brahma Muhurat",
		amritKaal: "Amrit Kaal",
		choghadiya: "Choghadiya",
		samvat: "Vikram Samvat",
		shaka: "Shaka Samvat",
		cityCalculation: "Panchang calculations for",
		changeCity: "Change City",
		authorityBadge: "Vedic Ephemeris · Drigganita Surya Siddhanta Approved",
		heroTitle: "Hindu Calendar 2027 & Daily Panchang",
		heroDesc: "Complete Hindu Calendar 2027, Daily Panchang, Choghadiya, Regional Calendars (Marathi, Gujarati, Telugu, Tamil, Bengali), Festivals, Vrat, Shubh Muhurat, and Personalized Rashifal.",
		allTwelveRashis: "Today's Daily Horoscope (All 12 Signs)",
		selectYourRashi: "Select Your Zodiac Sign",
		saveRashi: "Set as My Rashi",
		savedRashi: "My Saved Sign",
		viewFullHoroscope: "View Full Horoscope",
		luckyColor: "Lucky Color",
		luckyNumber: "Lucky Number",
		auspiciousTime: "Auspicious Time",
		rulingPlanet: "Ruling Planet",
		element: "Element",
		careerFinance: "Career & Wealth",
		loveFamily: "Love & Family",
		healthEnergy: "Health & Energy",
		dayChoghadiya: "Day Choghadiya",
		nightChoghadiya: "Night Choghadiya",
		liveIst: "Indian Standard Time (IST)",
		festivalsAndVrats: "Upcoming Festivals & Vrats",
		temples: "Famous Temples & Timings",
		templesDesc: "Darshan timings, Aarti schedule, opening & closing hours of India’s most sacred shrines",
		astrologyTools: "Astrology Tools & Calculators",
		kundliMilan: "Kundli Milan (36 Gunas)",
		sadeSati: "Shani Sade Sati Checker",
		mangalDosha: "Manglik Dosha Calculator",
		nakshatraFinder: "Janma Nakshatra Finder",
		tithiCalculator: "Date to Tithi Converter",
		templeOpenClose: "Opening & Closing Hours",
		morningDarshan: "Morning Darshan",
		eveningDarshan: "Evening Darshan",
		aartiSchedule: "Aarti Schedule",
		dressCode: "Dress Code Guidelines",
		viewAllTemples: "View All Holy Temples →",
		viewAllTools: "Explore All Astrology Calculators →",
		choghadiyaTitle: "Day & Night Choghadiya (चौघड़िया मुहूर्त)",
		choghadiyaTagline: "Planetary Auspicious Hours · Chau-Ghati System",
		choghadiyaDesc: "Real-time Choghadiya calculator dynamically partitioned into 8 daytime and 8 nighttime intervals based on sunrise and sunset.",
		choghadiyaHowToUse: "How to Use Choghadiya Muhurat",
		choghadiyaGuideText1: "Choghadiya is a classical timekeeping division in Indian astrology, widely consulted before embarking on travels, purchasing vehicles, signing contracts, or conducting auspicious rituals. Because daytime and nighttime lengths change daily throughout the seasons, static tables are inaccurate. NewsDarshan calculates the precise duration of each partition by dividing the actual local day length by eight.",
		choghadiyaGuideText2: "For commercial contracts, property purchases, and business inauguration, prefer Labh or Amrit Choghadiya. For weddings, educational admissions, and puja ceremonies, Shubh Choghadiya is ideal. When initiating travel, Chal or Amrit are recommended.",
		today: "Today",
		tomorrow: "Tomorrow",
		yesterday: "Yesterday",
		previousDay: "Previous Day",
		nextDay: "Next Day",
		home: "Home",
		ruler: "Ruler",
		nature: "Nature",
		auspicious: "Auspicious",
		inauspicious: "Inauspicious",
		neutral: "Neutral",
		sunsetToSunrise: "Sunset to Next Sunrise",
		fiveLimbs: "The Five Vedic Limbs (Panchang Detailed)",
		auspiciousPeriods: "Auspicious & Inauspicious Muhurats",
		varaDay: "Vara / Day (वार)",
		hinduMonthAmavasyantLabel: "Hindu Month (Amavasyant)",
		hinduMonthPurnimantLabel: "Hindu Month (Purnimant)",
		samvatEras: "Samvat & Eras",
		rituAyana: "Ritu & Ayana",
		all24Ekadashis: "All 24 Ekadashis",
		fullMoonPurnima: "Purnima (Full Moon)",
		newMoonAmavasya: "Amavasya (New Moon)",
		paranaTiming: "Parana Timing",
		significance: "Significance",
		fastingSchedules: "Sacred Hindu Vrats 2027 (व्रत एवं उपवास)",
		datesSchedule: "Auspicious Dates Schedule (2027)",
		verifiedDates: "Verified Dates",
		gregorianDate: "Gregorian Date",
		weekday: "Weekday",
		auspiciousWindow: "Auspicious Time Window",
		auspiciousScore: "Auspicious Score",
		deity: "Deity",
		timing: "Timings",
		darshan: "Darshan",
		allTemples: "All Temples",
		allRegions: "All Regions",
		northIndia: "North India",
		southIndia: "South India",
		westIndia: "West India",
		eastIndia: "East India",
		centralIndia: "Central India",
		boy: "Boy",
		girl: "Girl",
		meaning: "Meaning",
		rashi: "Rashi",
		syllables: "Syllables",
		numerology: "Numerology",
		filterAll: "All",
		filterMajor: "Major",
		filterDeity: "Deity",
		filterVrat: "Vrat",
		filterSankranti: "Sankranti"
	},
	hi: {
		brand: "न्यूज़ दर्शन",
		tagline: "हिन्दू कैलेंडर, पंचांग एवं वैदिक ज्योतिष",
		hinduCalendar: "हिन्दू कैलेंडर २०२७",
		panchang: "दैनिक पंचांग",
		festivals: "त्यौहार एवं पर्व",
		vrat: "व्रत एवं एकादशी",
		muhurat: "शुभ मुहूर्त",
		rashifal: "दैनिक राशिफल",
		holidays: "अवकाश (छुट्टियां)",
		bankHolidays: "बैंक अवकाश",
		babyNames: "शिशु नाम",
		tools: "वैदिक ज्योतिष टूल्स",
		todayPanchang: "आज का पंचांग",
		todayChoghadiya: "आज का चौघड़िया",
		todayHoroscope: "आज का राशिफल",
		regionalCalendars: "क्षेत्रीय पंचांग",
		nextShubhMuhurat: "अगला शुभ मुहूर्त",
		nextEkadashi: "अगली एकादशी",
		nextPurnima: "अगली पूर्णिमा",
		nextAmavasya: "अगली अमावस्या",
		myRashi: "मेरी राशि",
		notifications: "सूचनाएं (नोटिफिकेशन)",
		selectCity: "शहर चुनें",
		searchPlaceholder: "त्यौहार, तिथि, नक्षत्र, मुहूर्त खोजें...",
		readMore: "पूरा विवरण पढ़ें",
		viewAll: "सभी देखें",
		calendar2027: "हिन्दू कैलेंडर २०२७",
		sunrise: "सूर्योदय",
		sunset: "सूर्यास्त",
		moonrise: "चन्द्रोदय",
		moonset: "चन्द्रास्त",
		tithi: "तिथि",
		nakshatra: "नक्षत्र",
		yoga: "योग",
		karana: "करण",
		paksha: "पक्ष",
		rahuKaal: "राहु काल",
		yamaganda: "यमगण्ड",
		gulika: "गुलिक काल",
		abhijit: "अभिजीत मुहूर्त",
		brahmaMuhurat: "ब्रह्म मुहूर्त",
		amritKaal: "अमृत काल",
		choghadiya: "चौघड़िया",
		samvat: "विक्रम संवत",
		shaka: "शक संवत",
		cityCalculation: "पंचांग गणना स्थान",
		changeCity: "शहर बदलें",
		authorityBadge: "वैदिक खगोलीय गणना · दृक गणित सूर्य सिद्धान्त प्रमाणित",
		heroTitle: "हिन्दू कैलेंडर २०२७ एवं आज का पंचांग",
		heroDesc: "सम्पूर्ण हिन्दू कैलेंडर २०२७, दैनिक पंचांग, चौघड़िया, क्षेत्रीय पंचांग (मराठी, गुजराती, तेलुगु, तमिल, बंगाली), व्रत-त्यौहार, शुभ मुहूर्त एवं आज का विस्तृत राशिफल।",
		allTwelveRashis: "आज का विस्तृत राशिफल (सभी १२ राशियां)",
		selectYourRashi: "अपनी राशि चुनें",
		saveRashi: "मेरी राशि सेट करें",
		savedRashi: "मेरी चुनी हुई राशि",
		viewFullHoroscope: "विस्तृत राशिफल देखें",
		luckyColor: "शुभ रंग",
		luckyNumber: "शुभ अंक",
		auspiciousTime: "शुभ समय",
		rulingPlanet: "स्वामी ग्रह",
		element: "तत्व",
		careerFinance: "करियर एवं व्यापार",
		loveFamily: "प्रेम एवं परिवार",
		healthEnergy: "स्वास्थ्य एवं ऊर्जा",
		dayChoghadiya: "दिन का चौघड़िया",
		nightChoghadiya: "रात्रि का चौघड़िया",
		liveIst: "भारतीय मानक समय (IST)",
		festivalsAndVrats: "आगामी व्रत एवं त्यौहार",
		temples: "प्रसिद्ध मंदिर दर्शन व समय",
		templesDesc: "भारत के प्रमुख पावन मंदिरों के प्रातः व संध्या दर्शन समय, आरती सारणी एवं पोशाक नियम",
		astrologyTools: "वैदिक ज्योतिष एवं गणना टूल्स",
		kundliMilan: "कुंडली मिलान (३६ गुण)",
		sadeSati: "शनि साढ़े साती कैलकुलेटर",
		mangalDosha: "मांगलिक दोष कैलकुलेटर",
		nakshatraFinder: "जन्म नक्षत्र खोजें",
		tithiCalculator: "तिथि कैलकुलेटर",
		templeOpenClose: "खुलने व बंद होने का समय",
		morningDarshan: "प्रातः दर्शन",
		eveningDarshan: "संध्या दर्शन",
		aartiSchedule: "आरती समय सारणी",
		dressCode: "पोशाक नियम",
		viewAllTemples: "सभी प्रसिद्ध मंदिर देखें →",
		viewAllTools: "सभी ज्योतिष टूल्स देखें →",
		choghadiyaTitle: "दिन एवं रात्रि चौघड़िया (चौघड़िया मुहूर्त)",
		choghadiyaTagline: "ग्रह आधारित शुभ-अशुभ वेला · चौ-घटी गणना पद्धति",
		choghadiyaDesc: "स्थानीय सूर्योदय एवं सूर्यास्त के आधार पर दिन के ८ और रात्रि के ८ अंतरालों में विभाजित वास्तविक समय चौघड़िया मुहूर्त।",
		choghadiyaHowToUse: "चौघड़िया मुहूर्त का उपयोग कैसे करें?",
		choghadiyaGuideText1: "चौघड़िया वैदिक ज्योतिष की प्राचीन समय विभाजन प्रणाली है, जिसका उपयोग यात्रा, वाहन क्रय, अनुबंध हस्ताक्षर एवं शुभ कार्यों के आरंभ हेतु किया जाता है। स्थानीय दिनमान को आठ बराबर भागों में विभाजित कर प्रत्येक चौघड़िया की सटीक अवधि निकाली जाती है।",
		choghadiyaGuideText2: "व्यापार, संपत्ति क्रय एवं नए प्रतिष्ठान के उद्घाटन के लिए लाभ या अमृत चौघड़िया सर्वश्रेष्ठ है। विवाह, विद्यारंभ व पूजा-पाठ हेतु शुभ चौघड़िया उत्तम है। यात्रा आरंभ करने के लिए चल अथवा अमृत चौघड़िया में प्रस्थान करें।",
		today: "आज",
		tomorrow: "कल (आगामी)",
		yesterday: "कल (बीता हुआ)",
		previousDay: "पिछला दिन",
		nextDay: "अगला दिन",
		home: "होम",
		ruler: "स्वामी",
		nature: "प्रकृति",
		auspicious: "शुभ",
		inauspicious: "अशुभ",
		neutral: "मध्यम / चल",
		sunsetToSunrise: "सूर्यास्त से अगले सूर्योदय तक",
		fiveLimbs: "पंच-अंग विवरण (तिथि, वार, नक्षत्र, योग, करण)",
		auspiciousPeriods: "शुभ एवं अशुभ मुहूर्त (अभिजीत, ब्रह्म, राहु काल)",
		varaDay: "वार (दिन)",
		hinduMonthAmavasyantLabel: "हिन्दू माह (अमावस्यांत)",
		hinduMonthPurnimantLabel: "हिन्दू माह (पूर्णिमांत)",
		samvatEras: "संवत एवं कालगणना",
		rituAyana: "ऋतु एवं अयन",
		all24Ekadashis: "सभी २४ एकादशियां",
		fullMoonPurnima: "पूर्णिमा",
		newMoonAmavasya: "अमावस्या",
		paranaTiming: "पारण का समय",
		significance: "धार्मिक महत्व",
		fastingSchedules: "हिन्दू व्रत एवं उपवास २०२७",
		datesSchedule: "शुभ तिथियों की सूची (२०२७)",
		verifiedDates: "प्रमाणित तिथियां",
		gregorianDate: "अंग्रेजी दिनांक",
		weekday: "वार",
		auspiciousWindow: "शुभ मुहूर्त समय",
		auspiciousScore: "शुभता स्कोर",
		deity: "देवता",
		timing: "समय",
		darshan: "दर्शन",
		allTemples: "सभी मंदिर",
		allRegions: "सभी क्षेत्र",
		northIndia: "उत्तर भारत",
		southIndia: "दक्षिण भारत",
		westIndia: "पश्चिम भारत",
		eastIndia: "पूर्व भारत",
		centralIndia: "मध्य भारत",
		boy: "लड़का",
		girl: "लड़की",
		meaning: "अर्थ",
		rashi: "राशि",
		syllables: "नामाक्षर",
		numerology: "अंकशास्त्र",
		filterAll: "सभी",
		filterMajor: "प्रमुख",
		filterDeity: "देवता",
		filterVrat: "व्रत",
		filterSankranti: "संक्रांति"
	},
	mr: {
		brand: "न्यूज दर्शन",
		tagline: "हिंदू दिनदर्शिका, पंचांग आणि वैदिक खगोलशास्त्र",
		hinduCalendar: "हिंदू दिनदर्शिका २०२७",
		panchang: "दैनिक पंचांग",
		festivals: "सण व उत्सव",
		vrat: "व्रत व उपवास",
		muhurat: "शुभ मुहूर्त",
		rashifal: "आजचे राशीभविष्य",
		holidays: "सुट्ट्या",
		bankHolidays: "बँक सुट्ट्या",
		babyNames: "बाळांची नावे",
		tools: "वैदिक टूल्स",
		todayPanchang: "आजचे पंचांग",
		todayChoghadiya: "आजचे चौघडिया",
		todayHoroscope: "आजचे राशीभविष्य",
		regionalCalendars: "प्रादेशिक दिनदर्शिका",
		nextShubhMuhurat: "पुढील शुभ मुहूर्त",
		nextEkadashi: "पुढील एकादशी",
		nextPurnima: "पुढील पौर्णिमा",
		nextAmavasya: "पुढील अमावस्या",
		myRashi: "माझी राशी",
		notifications: "सूचना",
		selectCity: "शहर निवडा",
		searchPlaceholder: "सण, तिथी, नक्षत्र, मुहूर्त शोधा...",
		readMore: "सविस्तर वाचा",
		viewAll: "सर्व पहा",
		calendar2027: "मराठी दिनदर्शिका २०२७",
		sunrise: "सूर्योदय",
		sunset: "सूर्यास्त",
		moonrise: "चंद्रोदय",
		moonset: "चंद्रास्त",
		tithi: "तिथी",
		nakshatra: "नक्षत्र",
		yoga: "योग",
		karana: "करण",
		paksha: "पक्ष",
		rahuKaal: "राहु काळ",
		yamaganda: "यमगंड",
		gulika: "गुलिक काळ",
		abhijit: "अभिजीत मुहूर्त",
		brahmaMuhurat: "ब्रह्म मुहूर्त",
		amritKaal: "अमृत काळ",
		choghadiya: "चौघडिया",
		samvat: "विक्रम संवत",
		shaka: "शालिवाहन शके",
		cityCalculation: "पंचांग गणना स्थान",
		changeCity: "शहर बदला",
		authorityBadge: "वैदिक दृक गणित पंचांग प्रमाणित",
		heroTitle: "मराठी दिनदर्शिका २०२७ व आजचे पंचांग",
		heroDesc: "संपूर्ण मराठी दिनदर्शिका २०२७, आजचे पंचांग, चौघडिया, सण-उत्सव, एकादशी, शुभ मुहूर्त आणि दैनिक राशीभविष्य.",
		allTwelveRashis: "आजचे १२ राशींचे भविष्य",
		selectYourRashi: "आपली रास निवडा",
		saveRashi: "माझी रास ठेवा",
		savedRashi: "माझी रास",
		viewFullHoroscope: "पूर्ण राशीभविष्य पहा",
		luckyColor: "शुभ रंग",
		luckyNumber: "शुभ अंक",
		auspiciousTime: "शुभ वेळ",
		rulingPlanet: "स्वामी ग्रह",
		element: "तत्व",
		careerFinance: "नोकरी व व्यवसाय",
		loveFamily: "प्रेम व कुटुंब",
		healthEnergy: "आरोग्य",
		dayChoghadiya: "दिवसाचे चौघडिया",
		nightChoghadiya: "रात्रीचे चौघडिया",
		liveIst: "भारतीय प्रमाणवेळ (IST)",
		festivalsAndVrats: "आगामी सण व व्रते",
		temples: "प्रसिद्ध मंदिरे व दर्शन वेळ",
		templesDesc: "भारतातील प्रमुख पावन मंदिरांच्या सकाळ व संध्याकाळच्या दर्शनाची वेळ, आरती वेळापत्रक व पोशाख नियम",
		astrologyTools: "वैदिक ज्योतिष व कॅल्क्युलेटर",
		kundliMilan: "कुंडली मिलन (३६ गुण)",
		sadeSati: "शनि साडेसाती कॅल्क्युलेटर",
		mangalDosha: "मांगलिक दोष कॅल्क्युलेटर",
		nakshatraFinder: "जन्म नक्षत्र शोधा",
		tithiCalculator: "तिथी कॅल्क्युलेटर",
		templeOpenClose: "उघडणे व बंद होण्याची वेळ",
		morningDarshan: "सकाळचे दर्शन",
		eveningDarshan: "संध्याकाळचे दर्शन",
		aartiSchedule: "आरती वेळापत्रक",
		dressCode: "पोशाख नियम",
		viewAllTemples: "सर्व प्रसिद्ध मंदिरे पहा →",
		viewAllTools: "सर्व ज्योतिष साधने पहा →",
		choghadiyaTitle: "दिवस व रात्रीचे चौघडिया (चौघड़िया मुहूर्त)",
		choghadiyaTagline: "ग्रहाधारित शुभ-अशुभ मुहूर्त · चौ-घटी पद्धत",
		choghadiyaDesc: "स्थानिक सूर्योदय आणि सूर्यास्तावर आधारित दिवसाचे ८ व रात्रीचे ८ भागांत विभागलेले अचूक चौघडिया मुहूर्त.",
		choghadiyaHowToUse: "चौघडिया मुहूर्ताचा वापर कसा करावा?",
		choghadiyaGuideText1: "चौघडिया ही भारतीय ज्योतिषातील प्राचीन कालमापन पद्धत आहे. प्रवास सुरू करणे, नवीन वाहन खरेदी, करार करणे किंवा शुभ कामे सुरू करण्यासाठी चौघडिया पाहिले जाते. स्थानिक दिवस व रात्रीच्या कालावधीचे ८ समान भाग करून हे अचूक काढले जाते.",
		choghadiyaGuideText2: "व्यवसाय, मालमत्ता खरेदी व दुकानाचे उद्घाटनासाठी लाभ किंवा अमृत चौघडिया उत्तम मानले जाते. विवाह, शिक्षण व पूजेसाठी शुभ चौघडिया योग्य आहे. प्रवासाला निघताना चल किंवा अमृत चौघडिया वापरावे.",
		today: "आज",
		tomorrow: "उद्या",
		yesterday: "काल",
		previousDay: "मागील दिवस",
		nextDay: "पुढील दिवस",
		home: "मुख्यपृष्ठ",
		ruler: "स्वामी",
		nature: "प्रकृती",
		auspicious: "शुभ",
		inauspicious: "अशुभ",
		neutral: "मध्यम / चल",
		sunsetToSunrise: "सूर्यास्तापासून दुसऱ्या सूर्योदयापर्यंत",
		fiveLimbs: "पंचांगाचे ५ मुख्य घटक (तिथी, वार, नक्षत्र, योग, करण)",
		auspiciousPeriods: "शुभ व अशुभ मुहूर्त (अभिजीत, ब्रह्म, राहु काळ)",
		varaDay: "वार (दिवस)",
		hinduMonthAmavasyantLabel: "हिंदू महिना (अमावास्यांत)",
		hinduMonthPurnimantLabel: "हिंदू महिना (पूर्णिमांत)",
		samvatEras: "संवत आणि कालगणना",
		rituAyana: "ऋतू आणि अयन",
		all24Ekadashis: "सर्व २४ एकादशी",
		fullMoonPurnima: "पौर्णिमा",
		newMoonAmavasya: "अमावास्या",
		paranaTiming: "पारण वेळ",
		significance: "धार्मिक महत्त्व",
		fastingSchedules: "हिंदू व्रत व उपवास २०२७",
		datesSchedule: "शुभ तारखांचे वेळापत्रक (२०२७)",
		verifiedDates: "प्रमाणित तारखा",
		gregorianDate: "इंग्रजी दिनांक",
		weekday: "वार",
		auspiciousWindow: "शुभ वेळ",
		auspiciousScore: "शुभता गुण",
		deity: "देवता",
		timing: "वेळ",
		darshan: "दर्शन",
		allTemples: "सर्व मंदिरे",
		allRegions: "सर्व प्रदेश",
		northIndia: "उत्तर भारत",
		southIndia: "दक्षिण भारत",
		westIndia: "पश्चिम भारत",
		eastIndia: "पूर्व भारत",
		centralIndia: "मध्य भारत",
		boy: "मुलगा",
		girl: "मुलगी",
		meaning: "अर्थ",
		rashi: "रास",
		syllables: "नामाक्षर",
		numerology: "अंकशास्त्र",
		filterAll: "सर्व",
		filterMajor: "प्रमुख",
		filterDeity: "देवता",
		filterVrat: "व्रत",
		filterSankranti: "संक्रांती"
	},
	gu: {
		brand: "ન્યૂઝ દર્શન",
		tagline: "હિન્દુ કેલેન્ડર, પંચાંગ અને વૈદિક જ્યોતિષ",
		hinduCalendar: "ગુજરાતી કેલેન્ડર ૨૦૨૭",
		panchang: "આજનું પંચાંગ",
		festivals: "તહેવારો",
		vrat: "વ્રત અને એકાદશી",
		muhurat: "શુભ મુહૂર્ત",
		rashifal: "આજનું રાશિફળ",
		holidays: "રજાઓ",
		bankHolidays: "બેંક રજાઓ",
		babyNames: "બાળકોના નામ",
		tools: "વૈદિક ટૂલ્સ",
		todayPanchang: "આજનું પંચાંગ",
		todayChoghadiya: "આજનું ચોઘડિયું",
		todayHoroscope: "આજનું રાશિફળ",
		regionalCalendars: "પ્રાદેશિક કેલેન્ડર",
		nextShubhMuhurat: "આગામી શુભ મુહૂર્ત",
		nextEkadashi: "આગામી એકાદશી",
		nextPurnima: "આગામી પૂનમ",
		nextAmavasya: "આગામી અમાસ",
		myRashi: "મારી રાશિ",
		notifications: "સૂચનાઓ",
		selectCity: "શહેર પસંદ કરો",
		searchPlaceholder: "તહેવાર, તિથિ, મુહૂર્ત શોધો...",
		readMore: "વિગતવાર વાંચો",
		viewAll: "બધું જુઓ",
		calendar2027: "ગુજરાતી કેલેન્ડર ૨૦૨૭",
		sunrise: "સૂર્યોદય",
		sunset: "સૂર્યાસ્ત",
		moonrise: "ચંદ્રોદય",
		moonset: "ચંદ્રાસ્ત",
		tithi: "તિથિ",
		nakshatra: "નક્ષત્ર",
		yoga: "યોગ",
		karana: "કરણ",
		paksha: "પક્ષ",
		rahuKaal: "રાહુ કાળ",
		yamaganda: "યમગંડ",
		gulika: "ગુલિક કાળ",
		abhijit: "અભિજિત મુહૂર્ત",
		brahmaMuhurat: "બ્રહ્મ મુહૂર્ત",
		amritKaal: "અમૃત કાળ",
		choghadiya: "ચોઘડિયું",
		samvat: "વિક્રમ સંવત",
		shaka: "શક સંવત",
		cityCalculation: "પંચાંગ ગણતરી સ્થળ",
		changeCity: "શહેર બદલો",
		authorityBadge: "વૈદિક ખગોળીય ગણતરી · દ્રિક ગણિત પ્રમાણિત",
		heroTitle: "ગુજરાતી કેલેન્ડર ૨૦૨૭ અને આજનું પંચાંગ",
		heroDesc: "સંપૂર્ણ ગુજરાતી કેલેન્ડર ૨૦૨૭, દૈનિક પંચાંગ, ચોઘડિયા, તહેવારો, વ્રત, શુભ મુહૂર્ત અને આજનું રાશિફળ.",
		allTwelveRashis: "આજનું રાશિફળ (તમામ ૧૨ રાશિ)",
		selectYourRashi: "તમારી રાશિ પસંદ કરો",
		saveRashi: "મારી રાશિ સેટ કરો",
		savedRashi: "મારી રાશિ",
		viewFullHoroscope: "સંપૂર્ણ રાશિફળ જુઓ",
		luckyColor: "શુભ રંગ",
		luckyNumber: "શુભ અંક",
		auspiciousTime: "શુભ સમય",
		rulingPlanet: "સ્વામી ગ્રહ",
		element: "તત્વ",
		careerFinance: "નોકરી અને વેપાર",
		loveFamily: "પ્રેમ અને પરિવાર",
		healthEnergy: "આરોગ્ય",
		dayChoghadiya: "દિવસના ચોઘડિયા",
		nightChoghadiya: "રાત્રિના ચોઘડિયા",
		liveIst: "ભારતીય સમય (IST)",
		festivalsAndVrats: "આગામી તહેવારો અને વ્રત",
		temples: "પ્રસિદ્ધ મંદિરો અને દર્શન સમય",
		templesDesc: "ભારતના મુખ્ય પવિત્ર મંદિરોના સવાર-સાંજ દર્શન સમય, આરતી અને નિયમો",
		astrologyTools: "વૈદિક જ્યોતિષ અને કેલ્ક્યુલેટર",
		kundliMilan: "કુંડળી મિલન (૩૬ ગુણ)",
		sadeSati: "શનિ સાડાસાતી કેલ્ક્યુલેટર",
		mangalDosha: "માંગલિક દોષ કેલ્ક્યુલેટર",
		nakshatraFinder: "જન્મ નક્ષત્ર શોધો",
		tithiCalculator: "તિથિ કેલ્ક્યુલેટર",
		templeOpenClose: "ખુલવા અને બંધ થવાનો સમય",
		morningDarshan: "સવારના દર્શન",
		eveningDarshan: "સાંજના દર્શન",
		aartiSchedule: "આરતી સમયપત્રક",
		dressCode: "પોશાક નિયમ",
		viewAllTemples: "બધા મંદિરો જુઓ →",
		viewAllTools: "બધા જ્યોતિષ ટૂલ્સ જુઓ →",
		choghadiyaTitle: "દિવસ અને રાત્રિના ચોઘડિયા (ચોઘડિયું)",
		choghadiyaTagline: "ગ્રહ આધારિત શુભ-અશુભ સમય · ચૌ-ઘટી પદ્ધતિ",
		choghadiyaDesc: "સ્થાનિક સૂર્યોદય અને સૂર્યાસ્ત પર આધારિત દિવસના ૮ અને રાત્રિના ૮ ભાગમાં વહેંચાયેલા ચોઘડિયા મુહૂર્ત.",
		choghadiyaHowToUse: "ચોઘડિયા મુહૂર્તનો ઉપયોગ કેવી રીતે કરવો?",
		choghadiyaGuideText1: "ચોઘડિયા વૈદિક જ્યોતિષની પ્રાચીન સમય ગણતરી પદ્ધતિ છે, જેનો ઉપયોગ યાત્રા, ખરીદી, નવા વેપાર કે શુભ કાર્યો માટે થાય છે.",
		choghadiyaGuideText2: "વેપાર, મિલકત ખરીદી માટે લાભ કે અમૃત ચોઘડિયું શ્રેષ્ઠ છે. પૂજા અને વિવાહ માટે શુભ ચોઘડિયું ઉત્તમ છે. મુસાફરી માટે ચલ કે અમૃત પસંદ કરો.",
		today: "આજે",
		tomorrow: "આવતીકાલે",
		yesterday: "ગઈકાલે",
		previousDay: "પાછલો દિવસ",
		nextDay: "આગામી દિવસ",
		home: "મુખ્યપૃષ્ઠ",
		ruler: "સ્વામી",
		nature: "પ્રકૃતિ",
		auspicious: "શુભ",
		inauspicious: "અશુભ",
		neutral: "મધ્યમ / ચલ",
		sunsetToSunrise: "સૂર્યાસ્તથી આગામી સૂર્યોદય સુધી",
		fiveLimbs: "પંચાંગના ૫ મુખ્ય અંગ (તિથિ, વાર, નક્ષત્ર, યોગ, કરણ)",
		auspiciousPeriods: "શુભ અને અશુભ મુહૂર્ત",
		varaDay: "વાર",
		hinduMonthAmavasyantLabel: "હિન્દુ મહિનો (અમાવસ્યાંત)",
		hinduMonthPurnimantLabel: "હિન્દુ મહિનો (પૂર્ણિમાંત)",
		samvatEras: "સંવત અને કાળગણના",
		rituAyana: "ઋતુ અને અયન",
		all24Ekadashis: "તમામ ૨૪ એકાદશી",
		fullMoonPurnima: "પૂનમ",
		newMoonAmavasya: "અમાસ",
		paranaTiming: "પારણા સમય",
		significance: "ધાર્મિક મહત્વ",
		fastingSchedules: "હિન્દુ વ્રત અને ઉપવાસ ૨૦૨૭",
		datesSchedule: "શુભ તારીખોનું સમયપત્રક (૨૦૨૭)",
		verifiedDates: "પ્રમાણિત તારીખો",
		gregorianDate: "અંગ્રેજી તારીખ",
		weekday: "વાર",
		auspiciousWindow: "શુભ મુહૂર્ત સમય",
		auspiciousScore: "શુભતા સ્કોર",
		deity: "દેવતા",
		timing: "સમય",
		darshan: "દર્શન",
		allTemples: "બધા મંદિરો",
		allRegions: "તમામ પ્રદેશ",
		northIndia: "ઉત્તર ભારત",
		southIndia: "દક્ષિણ ભારત",
		westIndia: "પશ્ચિમ ભારત",
		eastIndia: "પૂર્વ ભારત",
		centralIndia: "મધ્ય ભારત",
		boy: "છોકરો",
		girl: "છોકરી",
		meaning: "અર્થ",
		rashi: "રાશિ",
		syllables: "નામાક્ષર",
		numerology: "અંકશાસ્ત્ર",
		filterAll: "બધું",
		filterMajor: "મુખ્ય",
		filterDeity: "દેવતા",
		filterVrat: "વ્રત",
		filterSankranti: "સંક્રાંતિ"
	},
	te: {
		brand: "న్యూస్ దర్శన్",
		tagline: "హిందూ క్యాలెండర్, పంచాంగం మరియు వేద జ్యోతిష్యం",
		hinduCalendar: "హిందూ క్యాలెండర్",
		panchang: "పంచాంగం",
		festivals: "పండుగలు",
		vrat: "వ్రతాలు",
		muhurat: "శుభ ముహూర్తాలు",
		rashifal: "రాశి ఫలాలు",
		holidays: "సెలవులు",
		bankHolidays: "బ్యాంకు సెలవులు",
		babyNames: "శిశువు పేర్లు",
		tools: "వేద సాధనాలు",
		todayPanchang: "నేటి పంచాంగం",
		todayChoghadiya: "నేటి చోఘడియా",
		regionalCalendars: "ప్రాంతీయ క్యాలెండర్లు",
		nextShubhMuhurat: "తదుపరి శుభ ముహూర్తం",
		nextEkadashi: "తదుపరి ఏకాదశి",
		nextPurnima: "తదుపరి పౌర్ణమి",
		nextAmavasya: "తదుపరి అమావాస్య",
		myRashi: "నా రాశి",
		notifications: "నోటిఫికేషన్లు",
		selectCity: "నగరాన్ని ఎంచుకోండి",
		searchPlaceholder: "పండుగలు, తిథులు, ముహూర్తాలు శోధించండి...",
		readMore: "పూర్తి వివరాలు చదవండి",
		viewAll: "అన్నీ చూడండి",
		calendar2027: "తెలుగు క్యాలెండర్ 2027"
	},
	ta: {
		brand: "நியூஸ் தர்ஷன்",
		tagline: "இந்து நாட்காட்டி, பஞ்சாங்கம் மற்றும் ஜோதிடம்",
		hinduCalendar: "இந்து நாட்காட்டி",
		panchang: "பஞ்சாங்கம்",
		festivals: "பண்டிகைகள்",
		vrat: "விரதங்கள்",
		muhurat: "சுப முகூர்த்தம்",
		rashifal: "ராசி பலன்",
		holidays: "விடுமுறை நாட்கள்",
		bankHolidays: "வங்கி விடுமுறைகள்",
		babyNames: "குழந்தை பெயர்கள்",
		tools: "வேத கருவிகள்",
		todayPanchang: "இன்றைய பஞ்சாங்கம்",
		todayChoghadiya: "இன்றைய சோகடியா",
		regionalCalendars: "பிராந்திய நாட்காட்டிகள்",
		nextShubhMuhurat: "அடுத்த சுப முகூர்த்தம்",
		nextEkadashi: "அடுத்த ஏகாதசி",
		nextPurnima: "அடுத்த பௌர்ணமி",
		nextAmavasya: "அடுத்த அமாவாசை",
		myRashi: "என் ராசி",
		notifications: "அறிவிப்புகள்",
		selectCity: "நகரத்தைத் தேர்ந்தெடுக்கவும்",
		searchPlaceholder: "பண்டிகை, திதி, முகூர்த்தம் தேடுக...",
		readMore: "முழு விவரம் படிக்க",
		viewAll: "அனைத்தையும் காண்க",
		calendar2027: "தமிழ் நாட்காட்டி 2027"
	},
	kn: {
		brand: "ನ್ಯೂಸ್ ದರ್ಶನ್",
		tagline: "ಹಿಂದೂ ಕ್ಯಾಲೆಂಡರ್ ಮತ್ತು ಪಂಚಾಂಗ",
		hinduCalendar: "ಹಿಂದೂ ಕ್ಯಾಲೆಂಡರ್",
		panchang: "ಪಂಚಾಂಗ",
		festivals: "ಹಬ್ಬಗಳು",
		vrat: "ವ್ರತಗಳು",
		muhurat: "ಶುಭ ಮುಹೂರ್ತ",
		rashifal: "ರಾಶಿ ಭವಿಷ್ಯ",
		holidays: "ರಜಾದಿನಗಳು",
		bankHolidays: "ಬ್ಯಾಂಕ್ ರಜೆಗಳು",
		babyNames: "ಮಗುವಿನ ಹೆಸರುಗಳು",
		tools: "ವೇದ ಪರಿಕರಗಳು",
		todayPanchang: "ಇಂದಿನ ಪಂಚಾಂಗ",
		todayChoghadiya: "ಇಂದಿನ ಚೋಘಡಿಯಾ",
		regionalCalendars: "ಪ್ರಾದೇಶಿಕ ಕ್ಯಾಲೆಂಡರ್‌ಗಳು",
		nextShubhMuhurat: "ಮುಂದಿನ ಶುಭ ಮುಹೂರ್ತ",
		nextEkadashi: "ಮುಂದಿನ ಏಕಾದಶಿ",
		nextPurnima: "ಮುಂದಿನ ಹುಣ್ಣಿಮೆ",
		nextAmavasya: "ಮುಂದಿನ ಅಮಾವಾಸ್ಯೆ",
		myRashi: "ನನ್ನ ರಾಶಿ",
		notifications: "ಅಧಿಸೂಚನೆಗಳು",
		selectCity: "ನಗರವನ್ನು ಆಯ್ಕೆಮಾಡಿ",
		searchPlaceholder: "ಹಬ್ಬ, ತಿಥಿ, ಮುಹೂರ್ತ ಹುಡುಕಿ...",
		readMore: "ಪೂರ್ಣ ಓದಿ",
		viewAll: "ಎಲ್ಲವನ್ನೂ ವೀಕ್ಷಿಸಿ",
		calendar2027: "ಕನ್ನಡ ಕ್ಯಾಲೆಂಡರ್ 2027"
	},
	ml: {
		brand: "ന്യൂസ് ദർശൻ",
		tagline: "ഹിന്ദു കലണ്ടറും പഞ്ചാംഗവും",
		hinduCalendar: "ഹിന്ദു കലണ്ടർ",
		panchang: "പഞ്ചാംഗം",
		festivals: "ഉത്സവങ്ങൾ",
		vrat: "വ്രതങ്ങൾ",
		muhurat: "ശുഭ മുഹൂർത്തം",
		rashifal: "രാശിഫലം",
		holidays: "അവധിദിനങ്ങൾ",
		bankHolidays: "ബാങ്ക് അവധികൾ",
		babyNames: "കുട്ടികളുടെ പേരുകൾ",
		tools: "ജ്യോതിഷ ടൂളുകൾ",
		todayPanchang: "ഇന്നത്തെ പഞ്ചാംഗം",
		todayChoghadiya: "ഇന്നത്തെ ചോഘഡിയ",
		regionalCalendars: "പ്രാദേശിക കലണ്ടറുകൾ",
		nextShubhMuhurat: "അടുത്ത ശുഭ മുഹൂർത്തം",
		nextEkadashi: "അടുത്ത ഏകാദശി",
		nextPurnima: "അടുത്ത പൗർണ്ണമി",
		nextAmavasya: "അടുത്ത അമാവാസി",
		myRashi: "എന്റെ രാശി",
		notifications: "അറിയിപ്പുകൾ",
		selectCity: "നഗരം തിരഞ്ഞെടുക്കുക",
		searchPlaceholder: "ഉത്സവം, തിഥി തിരയുക...",
		readMore: "പൂർണ്ണമായി വായിക്കുക",
		viewAll: "എല്ലാം കാണുക",
		calendar2027: "മലയാള കലണ്ടർ 2027"
	},
	bn: {
		brand: "নিউজ দর্শন",
		tagline: "হিন্দু পঞ্জিকা, পঞ্জিকা ও বৈদিক জ্যোতিষশাস্ত্র",
		hinduCalendar: "হিন্দু পঞ্জিকা",
		panchang: "পঞ্জিকা",
		festivals: "উৎসব ও পার্বণ",
		vrat: "ব্রত ও উপবাস",
		muhurat: "শুভ মুহূর্ত",
		rashifal: "রাশিফল",
		holidays: "ছুটির দিন",
		bankHolidays: "ব্যাংক ছুটি",
		babyNames: "শিশুর নাম",
		tools: "বৈদিক টুলস",
		todayPanchang: "আজকের পঞ্জিকা",
		todayChoghadiya: "আজকের চোঘড়িয়া",
		regionalCalendars: "আঞ্চলিক ক্যালেন্ডার",
		nextShubhMuhurat: "পরবর্তী শুভ মুহূর্ত",
		nextEkadashi: "পরবর্তী একাদশী",
		nextPurnima: "পরবর্তী পূর্ণিমা",
		nextAmavasya: "পরবর্তী অমাবস্যা",
		myRashi: "আমার রাশি",
		notifications: "বিজ্ঞপ্তি",
		selectCity: "শহর নির্বাচন করুন",
		searchPlaceholder: "উৎসব, তিথি, মুহূর্ত খুঁজুন...",
		readMore: "সম্পূর্ণ বিবরণ পড়ুন",
		viewAll: "সব দেখুন",
		calendar2027: "বাংলা ক্যালেন্ডার ১৪৩৩-১৪৩৪"
	},
	or: {
		brand: "ନ୍ୟୁଜ୍ ଦର୍ଶନ",
		tagline: "ହିନ୍ଦୁ କ୍ୟାଲେଣ୍ଡର ଓ ପଞ୍ଜିକା",
		hinduCalendar: "ହିନ୍ଦୁ କ୍ୟାଲେଣ୍ଡର",
		panchang: "ପଞ୍ଜିକା",
		festivals: "ପର୍ବପର୍ବାଣି",
		vrat: "ବ୍ରତ",
		muhurat: "ଶୁଭ ମୁହୂର୍ତ୍ତ",
		rashifal: "ରାଶିଫଳ",
		holidays: "ଛୁଟିଦିନ",
		bankHolidays: "ବ୍ୟାଙ୍କ ଛୁଟି",
		babyNames: "ଶିଶୁ ନାମ",
		tools: "ବୈଦିକ ଟୁଲ୍ସ",
		todayPanchang: "ଆଜିର ପଞ୍ଜିକା",
		todayChoghadiya: "ଆଜିର ଚୋଘଡ଼ିଆ",
		regionalCalendars: "ଆଞ୍ଚଳିକ କ୍ୟାଲେଣ୍ଡର",
		nextShubhMuhurat: "ପରବର୍ତ୍ତୀ ଶୁଭ ମୁହୂର୍ତ୍ତ",
		nextEkadashi: "ପରବର୍ତ୍ତୀ ଏକାଦଶୀ",
		nextPurnima: "ପରବର୍ତ୍ତୀ ପୂର୍ଣ୍ଣିମା",
		nextAmavasya: "ପରବର୍ତ୍ତୀ ଅମାବାସ୍ୟା",
		myRashi: "ମୋର ରାଶି",
		notifications: "ବିଜ୍ଞପ୍ତି",
		selectCity: "ସହର ବାଛନ୍ତୁ",
		searchPlaceholder: "ପର୍ବ, ତିଥି, ମୁହୂର୍ତ୍ତ ଖୋଜନ୍ତୁ...",
		readMore: "ସମ୍ପୂର୍ଣ୍ଣ ପଢ଼ନ୍ତୁ",
		viewAll: "ସମସ୍ତ ଦେଖନ୍ତୁ",
		calendar2027: "ଓଡ଼ିଆ କ୍ୟାଲେଣ୍ଡର ୨୦୨୭"
	},
	pa: {
		brand: "ਨਿਊਜ਼ ਦਰਸ਼ਨ",
		tagline: "ਹਿੰਦੂ ਕੈਲੰਡਰ ਅਤੇ ਪੰਚਾਂਗ",
		hinduCalendar: "ਹਿੰਦੂ ਕੈਲੰਡਰ",
		panchang: "ਪੰਚਾਂਗ",
		festivals: "ਤਿਉਹਾਰ",
		vrat: "ਵਰਤ",
		muhurat: "ਸ਼ੁਭ ਮਹੂਰਤ",
		rashifal: "ਰਾਸ਼ੀਫਲ",
		holidays: "ਛੁੱਟੀਆਂ",
		bankHolidays: "ਬੈਂਕ ਛੁੱਟੀਆਂ",
		babyNames: "ਬੱਚਿਆਂ ਦੇ ਨਾਮ",
		tools: "ਵੈਦਿਕ ਟੂਲ",
		todayPanchang: "ਅੱਜ ਦਾ ਪੰਚਾਂਗ",
		todayChoghadiya: "ਅੱਜ ਦਾ ਚੌਘੜੀਆ",
		regionalCalendars: "ਖੇਤਰੀ ਕੈਲੰਡਰ",
		nextShubhMuhurat: "ਅਗਲਾ ਸ਼ੁਭ ਮਹੂਰਤ",
		nextEkadashi: "ਅਗਲੀ ਇਕਾਦਸ਼ੀ",
		nextPurnima: "ਅਗਲੀ ਪੂਰਨਮਾਸ਼ੀ",
		nextAmavasya: "ਅਗਲੀ ਮੱਸਿਆ",
		myRashi: "ਮੇਰੀ ਰਾਸ਼ੀ",
		notifications: "ਸੂਚਨਾਵਾਂ",
		selectCity: "ਸ਼ਹਿਰ ਚੁਣੋ",
		searchPlaceholder: "ਤਿਉਹਾਰ, ਤਿਥੀ ਖੋਜੋ...",
		readMore: "ਪੂਰਾ ਪੜ੍ਹੋ",
		viewAll: "ਸਭ ਦੇਖੋ",
		calendar2027: "ਪੰਜਾਬੀ ਕੈਲੰਡਰ ੨੦੨੭"
	},
	as: {
		brand: "নিউজ দৰ্শন",
		tagline: "হিন্দু কেলেণ্ডাৰ আৰু পঞ্চাংগ",
		hinduCalendar: "হিন্দু কেলেণ্ডাৰ",
		panchang: "পঞ্চাংগ",
		festivals: "উৎসৱসমূহ",
		vrat: "ব্ৰত",
		muhurat: "শুভ মুহূৰ্ত",
		rashifal: "ৰাশিফল",
		holidays: "বন্ধৰ দিন",
		bankHolidays: "বেংক বন্ধ",
		babyNames: "শিশুৰ নাম",
		tools: "বৈদিক সঁজুলি",
		todayPanchang: "আজিৰ পঞ্চাংগ",
		todayChoghadiya: "আজিৰ চোগড়ীয়া",
		regionalCalendars: "আঞ্চলিক কেলেণ্ডাৰ",
		nextShubhMuhurat: "পৰৱৰ্তী শুভ মুহূৰ্ত",
		nextEkadashi: "পৰৱৰ্তী একাদশী",
		nextPurnima: "পৰৱৰ্তী পূৰ্ণিমা",
		nextAmavasya: "পৰৱৰ্তী অমাৱস্যা",
		myRashi: "মোৰ ৰাশি",
		notifications: "বিজ্ঞপ্তি",
		selectCity: "চহৰ বাছক",
		searchPlaceholder: "উৎসৱ, তিথি সন্ধান কৰক...",
		readMore: "সম্পূৰ্ণ পঢ়ক",
		viewAll: "সকলো চাওক",
		calendar2027: "অসমীয়া কেলেণ্ডাৰ ২০২৭"
	}
};
/**
* Universal safe translation getter with English fallback
*/
function getUIText(lang, key, fallback) {
	const dict = UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.en;
	if (dict && dict[key]) return dict[key];
	const enDict = UI_TRANSLATIONS.en;
	if (enDict && enDict[key]) return enDict[key];
	return fallback || key;
}
var LOCALIZED_RASHI_NAMES = {
	mesha: {
		hi: "मेष",
		sa: "मेष",
		en: "Aries",
		icon: "♈"
	},
	vrishabha: {
		hi: "वृषभ",
		sa: "वृषभ",
		en: "Taurus",
		icon: "♉"
	},
	mithuna: {
		hi: "मिथुन",
		sa: "मिथुन",
		en: "Gemini",
		icon: "♊"
	},
	karka: {
		hi: "कर्क",
		sa: "कर्क",
		en: "Cancer",
		icon: "♋"
	},
	simha: {
		hi: "सिंह",
		sa: "सिंह",
		en: "Leo",
		icon: "♌"
	},
	kanya: {
		hi: "कन्या",
		sa: "कन्या",
		en: "Virgo",
		icon: "♍"
	},
	tula: {
		hi: "तुला",
		sa: "तुला",
		en: "Libra",
		icon: "♎"
	},
	vrishchika: {
		hi: "वृश्चिक",
		sa: "वृश्चिक",
		en: "Scorpio",
		icon: "♏"
	},
	dhanu: {
		hi: "धनु",
		sa: "धनु",
		en: "Sagittarius",
		icon: "♐"
	},
	makara: {
		hi: "मकर",
		sa: "मकर",
		en: "Capricorn",
		icon: "♑"
	},
	kumbha: {
		hi: "कुम्भ",
		sa: "कुम्भ",
		en: "Aquarius",
		icon: "♒"
	},
	meena: {
		hi: "मीन",
		sa: "मीन",
		en: "Pisces",
		icon: "♓"
	}
};
var CHOGHADIYA_LOCALIZED = {
	Amrit: {
		name: {
			en: "Amrit (अमृत)",
			hi: "अमृत",
			mr: "अमृत",
			gu: "અમૃત",
			te: "అమృతం",
			ta: "அமிர்தம்",
			kn: "ಅಮೃತ",
			ml: "അമൃതം",
			bn: "অমৃত",
			or: "ଅମୃତ",
			pa: "ਅੰਮ੍ਰਿਤ",
			as: "অমৃত"
		},
		ruler: {
			en: "Moon",
			hi: "चन्द्र",
			mr: "चंद्र",
			gu: "ચંદ્ર",
			te: "చంద్రుడు",
			ta: "சந்திரன்",
			kn: "ಚಂದ್ರ",
			ml: "ചന്ദ്രൻ",
			bn: "চন্দ্র",
			or: "ଚନ୍ଦ୍ର",
			pa: "ਚੰਦਰਮਾ",
			as: "চন্দ্র"
		},
		nature: {
			en: "Auspicious",
			hi: "अति शुभ",
			mr: "अति शुभ",
			gu: "અતિ શુભ",
			te: "శుభము",
			ta: "சுபம்",
			kn: "ಶುಭ",
			ml: "ശുഭം",
			bn: "শুভ",
			or: "ଶୁଭ",
			pa: "ਸ਼ੁਭ",
			as: "শুভ"
		},
		desc: {
			en: "Moon · Best for all work & auspicious milestones",
			hi: "चंद्रमा · सभी शुभ व मांगलिक कार्यों हेतु सर्वोत्तम",
			mr: "चंद्र · सर्व शुभ व महत्त्वाच्या कामांसाठी सर्वोत्तम",
			gu: "ચંદ્ર · તમામ શુભ કાર્યો માટે ઉત્તમ",
			te: "చంద్రుడు · అన్ని పనులకు శ్రేష్ఠమైనది",
			ta: "சந்திரன் · அனைத்து சுப காரியங்களுக்கும் சிறந்தது",
			kn: "ಚಂದ್ರ · ಎಲ್ಲಾ ಕಾರ್ಯಗಳಿಗೂ ಶ್ರೇಷ್ಠ",
			ml: "ചന്ദ്രൻ · സർവ്വ കാര്യങ്ങൾക്കും ഉത്തമം",
			bn: "চন্দ্র · সমস্ত কাজের জন্য শুভ",
			or: "ଚନ୍ଦ୍ର · ସମସ୍ତ କାର୍ଯ୍ୟ ପାଇଁ ଶୁଭ",
			pa: "ਚੰਦਰਮਾ · ਸਾਰੇ ਕੰਮਾਂ ਲਈ ਸ਼ੁਭ",
			as: "চন্দ্র · সকলো শুভ কাৰ্যৰ বাবে"
		}
	},
	Shubh: {
		name: {
			en: "Shubh (शुभ)",
			hi: "शुभ",
			mr: "शुभ",
			gu: "શુભ",
			te: "శుభము",
			ta: "சுபம்",
			kn: "ಶುಭ",
			ml: "ശുഭം",
			bn: "শুভ",
			or: "ଶୁଭ",
			pa: "ਸ਼ੁਭ",
			as: "শুভ"
		},
		ruler: {
			en: "Jupiter",
			hi: "बृहस्पति (गुरु)",
			mr: "गुरू",
			gu: "ગુરુ",
			te: "గురువు",
			ta: "குரு",
			kn: "ಗುರು",
			ml: "ഗുരു",
			bn: "বৃহস্পতি",
			or: "ବୃହସ୍ପତି",
			pa: "ਗੁਰੂ",
			as: "বৃহস্পতি"
		},
		nature: {
			en: "Auspicious",
			hi: "शुभ",
			mr: "शुभ",
			gu: "શુભ",
			te: "శుభము",
			ta: "சுபம்",
			kn: "ಶುಭ",
			ml: "ശുഭം",
			bn: "শুভ",
			or: "ଶୁଭ",
			pa: "ਸ਼ੁਭ",
			as: "শুভ"
		},
		desc: {
			en: "Jupiter · Ceremonies, marriage & education",
			hi: "बृहस्पति · विवाह, विद्यारंभ व धार्मिक संस्कार",
			mr: "गुरू · विवाह, धार्मिक विधी व अध्ययन",
			gu: "ગુરુ · લગ્ન, પૂજન અને શિક્ષણ માટે શ્રેષ્ઠ",
			te: "గురువు · వివాహం, పూజలకు అనుకూలం",
			ta: "குரு · திருமணம், பூஜைகளுக்கு உகந்தது",
			kn: "ಗುರು · ಮದುವೆ, ಪೂಜೆಗಳಿಗೆ ಶ್ರೇಷ್ಠ",
			ml: "ഗുരു · വിവാഹം, പൂജകൾക്ക് ഉത്തമം",
			bn: "বৃহস্পতি · বিবাহ ও পূজার জন্য উত্তম",
			or: "ବୃହସ୍ପତି · ବିବାହ ଓ ପୂଜା ପାଇଁ ଉତ୍ତମ",
			pa: "ਗੁਰੂ · ਵਿਆਹ ਅਤੇ ਪੂਜਾ ਲਈ ਸ਼ੁਭ",
			as: "বৃহস্পতি · শুভ কাম আৰু পূজাৰ বাবে"
		}
	},
	Labh: {
		name: {
			en: "Labh (लाभ)",
			hi: "लाभ",
			mr: "लाभ",
			gu: "લાભ",
			te: "లాభము",
			ta: "லாபம்",
			kn: "ಲಾಭ",
			ml: "ലാഭം",
			bn: "লাভ",
			or: "ଲାଭ",
			pa: "ਲਾਭ",
			as: "লাভ"
		},
		ruler: {
			en: "Mercury",
			hi: "बुध",
			mr: "बुध",
			gu: "બુધ",
			te: "బుధుడు",
			ta: "புதன்",
			kn: "ಬುಧ",
			ml: "ബുധൻ",
			bn: "বুধ",
			or: "ବୁଧ",
			pa: "ਬੁੱਧ",
			as: "বুধ"
		},
		nature: {
			en: "Auspicious",
			hi: "शुभ / लाभप्रद",
			mr: "शुभ / लाभप्रद",
			gu: "શુભ / લાભકારી",
			te: "శుభము",
			ta: "சுபம்",
			kn: "ಶುಭ",
			ml: "ശുഭം",
			bn: "শুভ",
			or: "ଶୁଭ",
			pa: "ਸ਼ੁਭ",
			as: "শুভ"
		},
		desc: {
			en: "Mercury · Business, commerce & wealth creation",
			hi: "बुध · व्यापार, आर्थिक लाभ एवं नया खाता खोलना",
			mr: "बुध · व्यवसाय, गुंतवणूक व नवीन कामे सुरू करणे",
			gu: "બુધ · વેપાર, નવો વ્યવસાય અને ધનલાભ",
			te: "బుధుడు · వ్యాపారం, పెట్టుబడులకు శ్రేష్ఠం",
			ta: "புதன் · வியாபாரம், புதிய தொடக்கங்களுக்கு நல்லது",
			kn: "ಬುಧ · ವ್ಯಾಪಾರ, ಹಣಕಾಸಿನ ಕಾರ್ಯಗಳಿಗೆ ಉತ್ತಮ",
			ml: "ബുധൻ · ബിസിനസ്സ്, സാമ്പത്തിക കാര്യങ്ങൾക്ക് ഉത്തമം",
			bn: "বুধ · ব্যবসা ও আর্থিক বৃদ্ধির জন্য শ্রেষ্ঠ",
			or: "ବୁଧ · ବ୍ୟବସାୟ ଓ ଧନଲାଭ ପାଇଁ ଉତ୍ତମ",
			pa: "ਬੁੱਧ · ਵਪਾਰ ਅਤੇ ਨਵੇਂ ਕੰਮਾਂ ਲਈ ਸ਼ੁਭ",
			as: "বুধ · বাণিজ্য আৰু ধনলাভৰ বাবে"
		}
	},
	Chal: {
		name: {
			en: "Chal (चल)",
			hi: "चल",
			mr: "चल",
			gu: "ચલ",
			te: "చలము",
			ta: "சலம்",
			kn: "ಚಲ",
			ml: "ചലം",
			bn: "চল",
			or: "ଚଳ",
			pa: "ਚਲ",
			as: "চল"
		},
		ruler: {
			en: "Venus",
			hi: "शुक्र",
			mr: "शुक्र",
			gu: "શુક્ર",
			te: "శుక్రుడు",
			ta: "சுக்கிரன்",
			kn: "ಶುಕ್ರ",
			ml: "ശുക്രൻ",
			bn: "শুক্র",
			or: "ଶୁକ୍ର",
			pa: "ਸ਼ੁੱਕਰ",
			as: "শুক্ৰ"
		},
		nature: {
			en: "Neutral",
			hi: "मध्यम / सामान्य",
			mr: "मध्यम / सामान्य",
			gu: "મધ્યમ / સામાન્ય",
			te: "మధ్యమము",
			ta: "மத்திமம்",
			kn: "ಮಧ್ಯಮ",
			ml: "മധ്യമം",
			bn: "মধ্যম",
			or: "ମଧ୍ୟମ",
			pa: "ਸਾਧਾਰਣ",
			as: "মধ্যম"
		},
		desc: {
			en: "Venus · Travel, movement & vehicle transit",
			hi: "शुक्र · यात्रा, वाहन गमन एवं स्थानांतरण",
			mr: "शुक्र · प्रवास, हालचाल व वाहन चालवणे",
			gu: "શુક્ર · મુસાફરી, યાત્રા અને વાહન ભ્રમણ",
			te: "శుక్రుడు · ప్రయాణాలు, వాహనాలకు సాధారణం",
			ta: "சுக்கிரன் · பயணம், வாகனம் ஓட்ட ஏற்றது",
			kn: "ಶುಕ್ರ · ಪ್ರಯಾಣ ಮತ್ತು ವಾಹನ ಚಲನೆಗೆ ಸರಿ",
			ml: "ശുക്രൻ · യാത്രകൾക്ക് അനുയോജ്യം",
			bn: "শুক্র · ভ্রমণ ও চলাচলের জন্য মধ্যম",
			or: "ଶୁକ୍ର · ଯାତ୍ରା ଓ ପରିବହନ ପାଇଁ ସାଧାରଣ",
			pa: "ਸ਼ੁੱਕਰ · ਯਾਤਰਾ ਅਤੇ ਆਵਾਜਾਈ ਲਈ",
			as: "শুক্ৰ · ভ্ৰমণ আৰু গতিশীলতাৰ বাবে"
		}
	},
	Rog: {
		name: {
			en: "Rog (रोग)",
			hi: "रोग",
			mr: "रोग",
			gu: "રોગ",
			te: "రోగము",
			ta: "ரோகம்",
			kn: "ರೋಗ",
			ml: "രോഗം",
			bn: "রোগ",
			or: "ରୋଗ",
			pa: "ਰੋਗ",
			as: "ৰোগ"
		},
		ruler: {
			en: "Mars",
			hi: "मंगल",
			mr: "मंगळ",
			gu: "મંગળ",
			te: "కుజుడు",
			ta: "செவ்வாய்",
			kn: "ಮಂಗಳ",
			ml: "ചൊവ്വ",
			bn: "মঙ্গল",
			or: "ମଙ୍ଗଳ",
			pa: "ਮੰਗਲ",
			as: "মঙল"
		},
		nature: {
			en: "Inauspicious",
			hi: "अशुभ / त्याज्य",
			mr: "अशुभ / त्याज्य",
			gu: "અશુભ / ત્યાજ્ય",
			te: "అశుభము",
			ta: "அசுபம்",
			kn: "ಅಶುಭ",
			ml: "അശുഭം",
			bn: "অশুভ",
			or: "ଅଶୁଭ",
			pa: "ਅਸ਼ੁਭ",
			as: "অশুভ"
		},
		desc: {
			en: "Mars · Friction, dispute & health risk",
			hi: "मंगल · विवाद, व्याधि एवं बाधा उत्पन्न करने वाला",
			mr: "मंगळ · कलह, वादविवाद व आजारपण टाळावे",
			gu: "મંગળ · કલેશ, વિવાદ અને સ્વાસ્થ્ય હાનિ",
			te: "కుజుడు · వివాదాలు, అనారోగ్య భయం",
			ta: "செவ்வாய் · தகராறுகள், சச்சரவுகள் தவிர்க்கவும்",
			kn: "ಮಂಗಳ · ಜಗಳ, ಅಡೆತಡೆಗಳು ಉಂಟಾಗಬಹುದು",
			ml: "ചൊവ്വ · തർക്കങ്ങളും ആരോഗ്യ പ്രശ്നങ്ങളും ഒഴിവാക്കുക",
			bn: "মঙ্গল · বিবাদ ও অসুস্থতার ঝুঁকি",
			or: "ମଙ୍ଗଳ · ବିବାଦ ଓ ଅଶୁଭ ଫଳ",
			pa: "ਮੰਗਲ · ਝਗੜਾ ਅਤੇ ਰੋਗ ਦੀ ਸੰਭਾਵਨਾ",
			as: "মঙল · বিবাদ আৰু বাধাৰ আশংকা"
		}
	},
	Kaal: {
		name: {
			en: "Kaal (काल)",
			hi: "काल",
			mr: "काल",
			gu: "કાળ",
			te: "కాలము",
			ta: "காலம்",
			kn: "ಕಾಲ",
			ml: "കാലം",
			bn: "কাল",
			or: "କାଳ",
			pa: "ਕਾਲ",
			as: "কাল"
		},
		ruler: {
			en: "Saturn",
			hi: "शनि",
			mr: "शनी",
			gu: "શનિ",
			te: "శని",
			ta: "சனி",
			kn: "ಶನಿ",
			ml: "ശനി",
			bn: "শনি",
			or: "ଶନି",
			pa: "ਸ਼ਨੀ",
			as: "শনি"
		},
		nature: {
			en: "Inauspicious",
			hi: "अशुभ / त्याज्य",
			mr: "अशुभ / त्याज्य",
			gu: "અશુભ / ત્યાજ્ય",
			te: "అశుభము",
			ta: "அசுபம்",
			kn: "ಅಶುಭ",
			ml: "அശുഭം",
			bn: "অশুভ",
			or: "ଅଶୁଭ",
			pa: "ਅਸ਼ੁਭ",
			as: "অশুভ"
		},
		desc: {
			en: "Saturn · Inauspicious delay & loss",
			hi: "शनि · विलंब, हानि एवं विफलता का सूचक",
			mr: "शनी · नुकसान, संकट व विलंबाची वेळ",
			gu: "શનિ · વિલંબ, નુકસાન અને અશુભ સમય",
			te: "శని · ఆలస్యం, నష్టాలకు అవకాశం",
			ta: "சனி · தாமதம், நஷ்டம் உண்டாகும் நேரம்",
			kn: "ಶನಿ · ವಿಳಂಬ ಮತ್ತು ಹಾನಿಯ ಸಂಭವ",
			ml: "ശനി · കാലതാമസവും നഷ്ടവും ഒഴിവാക്കുക",
			bn: "শনি · বিলম্ব ও ক্ষতির কারণ",
			or: "ଶନି · ବିଳମ୍ବ ଓ କ୍ଷତିର ସମୟ",
			pa: "ਸ਼ਨੀ · ਦੇਰੀ ਅਤੇ ਨੁਕਸਾਨ ਦਾ ਸਮਾਂ",
			as: "শনি · পলম আৰু ক্ষতিৰ সূচনা"
		}
	},
	Udveg: {
		name: {
			en: "Udveg (उद्वेग)",
			hi: "उद्वेग",
			mr: "उद्वेग",
			gu: "ઉદ્વેગ",
			te: "ఉద్వేగం",
			ta: "உத்வேகம்",
			kn: "ಉದ್ವೇಗ",
			ml: "ഉദ്വേഗം",
			bn: "উদ্বেগ",
			or: "ଉଦ୍ବେଗ",
			pa: "ਉਦਵੇਗ",
			as: "উদ্বেগ"
		},
		ruler: {
			en: "Sun",
			hi: "सूर्य",
			mr: "सूर्य",
			gu: "સૂર્ય",
			te: "సూర్యుడు",
			ta: "சூரியன்",
			kn: "ಸೂರ್ಯ",
			ml: "സൂര്യൻ",
			bn: "সূর্য",
			or: "ସୂର୍ଯ୍ୟ",
			pa: "ਸੂਰਜ",
			as: "সূৰ্য"
		},
		nature: {
			en: "Inauspicious",
			hi: "अशुभ / चिंताजनक",
			mr: "अशुभ / चिंताजनक",
			gu: "અશુભ / ચિંતાજનક",
			te: "అశుభము",
			ta: "அசுபம்",
			kn: "ಅಶುಭ",
			ml: "அശുഭം",
			bn: "অশুভ",
			or: "ଅଶୁଭ",
			pa: "ਅਸ਼ੁਭ",
			as: "অশুভ"
		},
		desc: {
			en: "Sun · Anxiety, worry & friction",
			hi: "सूर्य · मानसिक अशांति, चिंता एवं तनाव",
			mr: "सूर्य · चिंता, अशांतता व कामात अडथळा",
			gu: "સૂર્ય · ચિંતા, ઉદ્વેગ અને સરકારી કામમાં અડચણ",
			te: "సూర్యుడు · ఆందోళన, మానసిక ఒత్తిడి",
			ta: "சூரியன் · கவலை, மன அமைதியின்மை தரும்",
			kn: "ಸೂರ್ಯ · ಚಿಂತೆ ಮತ್ತು ಮಾನಸಿಕ ಉದ್ವೇಗ",
			ml: "സൂര്യൻ · മാനസിക പിരിമുറുക്കവും ഉത്കണ്ഠയും",
			bn: "সূর্য · মানসিক দুশ্চিন্তা ও উদ্বেগ",
			or: "ସୂର୍ଯ୍ୟ · ଚିନ୍ତା ଓ ଅଶାନ୍ତିକର ସମୟ",
			pa: "ਸੂਰਜ · ਚਿੰਤਾ ਅਤੇ ਪ੍ਰੇਸ਼ਾਨੀ ਦਾ ਸਮਾਂ",
			as: "সূৰ্য · উদ্বেগ আৰু মানসিক অশান্তি"
		}
	}
};
var LOCALIZED_WEEKDAYS = {
	Sunday: {
		en: "Sunday",
		hi: "रविवार",
		mr: "रविवार",
		gu: "રવિવાર",
		te: "ఆదివారం",
		ta: "ஞாயிறு",
		kn: "ಭಾನುವಾರ",
		ml: "ഞായർ",
		bn: "রবিবার"
	},
	Monday: {
		en: "Monday",
		hi: "सोमवार",
		mr: "सोमवार",
		gu: "સોમવાર",
		te: "సోమవారం",
		ta: "திங்கள்",
		kn: "ಸೋಮವಾರ",
		ml: "തിങ്കൾ",
		bn: "সোমবার"
	},
	Tuesday: {
		en: "Tuesday",
		hi: "मंगलवार",
		mr: "मंगळवार",
		gu: "મંગળવાર",
		te: "మంగళవారం",
		ta: "செவ்வாய்",
		kn: "ಮಂಗಳವಾರ",
		ml: "ചൊവ്വ",
		bn: "মঙ্গলবার"
	},
	Wednesday: {
		en: "Wednesday",
		hi: "बुधवार",
		mr: "बुधवार",
		gu: "બુધવાર",
		te: "బుధవారం",
		ta: "புதன்",
		kn: "ಬುಧವಾರ",
		ml: "ബുധൻ",
		bn: "বুধবার"
	},
	Thursday: {
		en: "Thursday",
		hi: "गुरुवार",
		mr: "गुरुवार",
		gu: "ગુરુવાર",
		te: "గురువారం",
		ta: "வியாழன்",
		kn: "ಗುರುವಾರ",
		ml: "വ്യാഴം",
		bn: "বৃহস্পতিবার"
	},
	Friday: {
		en: "Friday",
		hi: "शुक्रवार",
		mr: "शुक्रवार",
		gu: "શુક્રવાર",
		te: "శుక్రవారం",
		ta: "வெள்ளி",
		kn: "ಶುಕ್ರವಾರ",
		ml: "വെള്ളി",
		bn: "শুক্রবার"
	},
	Saturday: {
		en: "Saturday",
		hi: "शनिवार",
		mr: "शनिवार",
		gu: "શનિવાર",
		te: "శనివారం",
		ta: "சனி",
		kn: "ಶನಿವಾರ",
		ml: "ശനി",
		bn: "શનિવાર"
	}
};
var LOCALIZED_PAKSHA = {
	Shukla: {
		en: "Shukla (Waxing)",
		hi: "शुक्ल पक्ष",
		mr: "शुक्ल पक्ष",
		gu: "શુક્લ પક્ષ",
		te: "శుక్ల పక్షం",
		ta: "சுக்ல பக்ஷம்",
		kn: "ಶುಕ್ಲ ಪಕ್ಷ",
		ml: "ശുക്ല പക്ഷം",
		bn: "শুক্ল পক্ষ"
	},
	Krishna: {
		en: "Krishna (Waning)",
		hi: "कृष्ण पक्ष",
		mr: "कृष्ण पक्ष",
		gu: "કૃષ્ણ પક્ષ",
		te: "కృష్ణ పక్షం",
		ta: "கிருஷ்ண பக்ஷம்",
		kn: "ಕೃಷ್ಣ ಪಕ್ಷ",
		ml: "കൃഷ്ണ പക്ഷം",
		bn: "কৃষ্ণ পক্ষ"
	}
};
function getChoghadiyaSlotName(name, lang) {
	const item = CHOGHADIYA_LOCALIZED[name];
	if (!item) return name;
	return item.name[lang] || item.name.hi || name;
}
function getChoghadiyaSlotRuler(name, lang) {
	const item = CHOGHADIYA_LOCALIZED[name];
	if (!item) return "";
	return item.ruler[lang] || item.ruler.hi || item.ruler.en;
}
function getChoghadiyaSlotNature(name, lang) {
	const item = CHOGHADIYA_LOCALIZED[name];
	if (!item) return "";
	return item.nature[lang] || item.nature.hi || item.nature.en;
}
function getChoghadiyaSlotDesc(name, lang) {
	const item = CHOGHADIYA_LOCALIZED[name];
	if (!item) return "";
	return item.desc[lang] || item.desc.hi || item.desc.en;
}
function getWeekdayLocalized(dayString, lang) {
	for (const [key, map] of Object.entries(LOCALIZED_WEEKDAYS)) if (dayString.toLowerCase().includes(key.toLowerCase())) return map[lang] || map.hi || dayString;
	return dayString;
}
function getPakshaLocalized(paksha, lang) {
	const match = LOCALIZED_PAKSHA[paksha];
	if (match && match[lang]) return match[lang];
	if (lang === "hi" || lang === "mr") return `${paksha} पक्ष`;
	return `${paksha} Paksha`;
}
function getLocaleCode(lang) {
	return {
		en: "en-IN",
		hi: "hi-IN",
		mr: "mr-IN",
		gu: "gu-IN",
		te: "te-IN",
		ta: "ta-IN",
		kn: "kn-IN",
		ml: "ml-IN",
		bn: "bn-IN",
		or: "or-IN",
		pa: "pa-IN",
		as: "as-IN"
	}[lang] || "en-IN";
}
function getCityLocalizedName(city, lang) {
	if ((lang === "hi" || lang === "mr") && city.nameHi) return city.nameHi;
	return city.name;
}
// src/data/templesData.ts
var FAMOUS_TEMPLES = [
	{
		id: "kashi-vishwanath",
		name: "Kashi Vishwanath Temple",
		nameHi: "श्री काशी विश्वनाथ मंदिर",
		deity: "Lord Shiva (Vishveshwara / Vishwanatha)",
		deityHi: "भगवान शिव (विश्वनाथ ज्योतिर्लिंग)",
		category: "jyotirlinga",
		city: "Varanasi",
		state: "Uttar Pradesh",
		region: "north",
		morningOpen: "03:00 AM",
		morningClose: "11:00 AM",
		eveningOpen: "12:00 PM",
		eveningClose: "11:00 PM",
		aartis: [
			{
				name: "Mangala Aarti",
				nameHi: "मंगला आरती",
				time: "03:00 AM – 04:00 AM",
				description: "Most sacred early morning awakening ritual (ticket required)."
			},
			{
				name: "Bhog Aarti (Midday)",
				nameHi: "भोग आरती",
				time: "11:15 AM – 12:20 PM",
				description: "Afternoon offering of sacred Annakoot and fruits."
			},
			{
				name: "Sandhya Aarti",
				nameHi: "संध्या आरती",
				time: "07:00 PM – 08:15 PM",
				description: "Grand evening lamp worship with reverberating damru and conch."
			},
			{
				name: "Shayan Aarti",
				nameHi: "शयन आरती",
				time: "10:30 PM – 11:00 PM",
				description: "Night bedtime ritual with sacred shlokas before temple sanctum closes."
			}
		],
		dressCode: "Dhoti/Kurta for Men and Saree/Salwar for Women for Sparsh Darshan in Garbhagriha.",
		dressCodeHi: "गर्भगृह स्पर्श दर्शन हेतु पुरुषों के लिए धोती-कुर्ता एवं महिलाओं हेतु साड़ी/सूट अनिवार्य।",
		bestTimeToVisit: "October to March; Early morning (04:00 AM to 06:00 AM) for shorter queues.",
		prasadam: "Peda, Belpatra, Vibhuti and sacred Gangajal.",
		significance: "One of the twelve sacred Jyotirlingas situated on the holy banks of Ganga in Kashi. Liberation (Moksha) is believed to be attained here.",
		significanceHi: "द्वादश ज्योतिर्लिंगों में प्रमुख। मान्यता है कि काशी में देहत्याग करने वाले को भगवान शिव स्वयं तारक मंत्र देकर मोक्ष प्रदान करते हैं।",
		liveDarshanAvailable: true
	},
	{
		id: "ram-mandir-ayodhya",
		name: "Shri Ram Janmabhoomi Mandir",
		nameHi: "श्री राम जन्मभूमि मंदिर, अयोध्या",
		deity: "Bhagwan Shri Ram Lalla Virajman",
		deityHi: "भगवान श्री रामलला सरकार",
		category: "vishnu",
		city: "Ayodhya",
		state: "Uttar Pradesh",
		region: "north",
		morningOpen: "06:30 AM",
		morningClose: "12:00 PM",
		eveningOpen: "02:00 PM",
		eveningClose: "10:00 PM",
		aartis: [
			{
				name: "Mangala Aarti",
				nameHi: "मंगला आरती",
				time: "04:30 AM – 05:00 AM",
				description: "Divine morning awakening of infant Lord Rama."
			},
			{
				name: "Shringar Aarti",
				nameHi: "श्रृंगार आरती",
				time: "06:30 AM – 07:00 AM",
				description: "Adorning Ram Lalla with traditional royal crowns, jewels, and Pitambari."
			},
			{
				name: "Bhog Aarti",
				nameHi: "भोग आरती",
				time: "12:00 PM – 12:30 PM",
				description: "Royal midday offering of 56 Bhog to Ram Lalla."
			},
			{
				name: "Sandhya Aarti",
				nameHi: "संध्या आरती",
				time: "07:30 PM – 08:00 PM",
				description: "Auspicious sunset lamp worship with chanting of Stutis."
			},
			{
				name: "Shayan Aarti",
				nameHi: "शयन आरती",
				time: "10:00 PM – 10:15 PM",
				description: "Lullaby recitation and sanctum closure for the night."
			}
		],
		dressCode: "Modest traditional Indian attire recommended. Electronic devices/bags deposited at pilgrim center.",
		dressCodeHi: "पारंपरिक शालीन वस्त्र। मोबाइल, बैग व जूते तीर्थ सुविधा केंद्र (PFC) पर जमा होते हैं।",
		bestTimeToVisit: "November to February; Ram Navami and Diwali witness grand Deepotsav celebrations.",
		prasadam: "Ilaichi Dana, Besan Ladoos, and Tulsi leaves.",
		significance: "The historic and revered birthplace of Maryada Purushottam Bhagwan Shri Ram on the banks of holy Sarayu river.",
		significanceHi: "मर्यादा पुरुषोत्तम भगवान श्री राम का परम पवित्र प्राकट्य स्थल। नागर शैली में निर्मित भव्य पाषाण मंदिर।",
		liveDarshanAvailable: true
	},
	{
		id: "mahakaleshwar-ujjain",
		name: "Mahakaleshwar Jyotirlinga",
		nameHi: "श्री महाकालेश्वर ज्योतिर्लिंग, उज्जैन",
		deity: "Lord Shiva (Dakshinabhimukhi Mahakal)",
		deityHi: "भगवान शिव (दक्षिणमुखी महाकाल)",
		category: "jyotirlinga",
		city: "Ujjain",
		state: "Madhya Pradesh",
		region: "central",
		morningOpen: "04:00 AM",
		morningClose: "01:00 PM",
		eveningOpen: "02:00 PM",
		eveningClose: "11:00 PM",
		aartis: [
			{
				name: "Bhasma Aarti",
				nameHi: "भस्म आरती (विशेष)",
				time: "04:00 AM – 06:00 AM",
				description: "World-famous sacred cremation ash worship (Advance registration mandatory)."
			},
			{
				name: "Dadyodak Aarti",
				nameHi: "दद्योदक आरती",
				time: "07:30 AM – 08:15 AM",
				description: "Morning milk and curd abhishekam."
			},
			{
				name: "Bhog Aarti",
				nameHi: "भोग आरती",
				time: "10:30 AM – 11:15 AM",
				description: "Midday royal offering."
			},
			{
				name: "Sandhya Aarti",
				nameHi: "संध्या आरती",
				time: "05:00 PM – 05:45 PM",
				description: "Evening sunset lamp worship."
			},
			{
				name: "Shayan Aarti",
				nameHi: "शयन आरती",
				time: "10:30 PM – 11:00 PM",
				description: "Final bedtime camphor aarti and sanctum closing."
			}
		],
		dressCode: "Bhasma Aarti: Unstitched Dhoti and Shol for Men; Saree for Women. General: Modest clothing.",
		dressCodeHi: "भस्म आरती में गर्भगृह हेतु पुरुषों को सोला/धोती एवं महिलाओं को साड़ी पहनना अनिवार्य है।",
		bestTimeToVisit: "July-August (Sawan month) for Sawari processions; October to March for comfortable weather.",
		prasadam: "Ujjaini Laddu, Bhasma (sacred vibhuti), and Panchamrit.",
		significance: "The only south-facing (Dakshinabhimukhi) Jyotirlinga, Master of Time and Death, situated in the ancient meridian city of Avantika.",
		significanceHi: "काल के भी काल महाकाल। एकमात्र दक्षिणमुखी ज्योतिर्लिंग जहां प्रतिदिन प्रातः चिता भस्म से भगवान का श्रृंगार होता है।",
		liveDarshanAvailable: true
	},
	{
		id: "tirupati-balaji",
		name: "Tirupati Venkateswara Temple",
		nameHi: "श्री तिरुपति वेंकटेश्वर मंदिर (बालाजी)",
		deity: "Lord Venkateswara (Govinda / Srinivasa)",
		deityHi: "भगवान वेंकटेश्वर (श्रीनिवासन / बालाजी)",
		category: "vishnu",
		city: "Tirumala, Tirupati",
		state: "Andhra Pradesh",
		region: "south",
		morningOpen: "03:00 AM",
		morningClose: "12:30 PM",
		eveningOpen: "01:30 PM",
		eveningClose: "11:30 PM",
		aartis: [
			{
				name: "Suprabhatam",
				nameHi: "सुप्रभातम् सेवा",
				time: "03:00 AM – 03:30 AM",
				description: "Early morning musical awakening of Lord Srinivasa."
			},
			{
				name: "Tomala Seva",
				nameHi: "तोमाल सेवा",
				time: "03:30 AM – 04:00 AM",
				description: "Adorning deity with vibrant garlands woven by holy priests."
			},
			{
				name: "Sahasranama Archana",
				nameHi: "सहस्रनामावली अर्चना",
				time: "04:00 AM – 04:30 AM",
				description: "Chanting of 1008 divine names of Lord Vishnu."
			},
			{
				name: "Sarva Darshan (Public)",
				nameHi: "सर्व दर्शन",
				time: "07:30 AM – 11:00 PM",
				description: "Free and special entry darshan for pilgrims throughout the day."
			},
			{
				name: "Ekantha Seva",
				nameHi: "एकांत सेवा (शयन आरती)",
				time: "11:00 PM – 11:30 PM",
				description: "Bedtime lullaby rendered by descendants of Saint Annamacharya."
			}
		],
		dressCode: "Strict Traditional: Dhoti/Kurta or White Pyjama for Men; Saree, Half-saree, or Churidar with Dupatta for Women.",
		dressCodeHi: "सख्त पारंपरिक परिधान: पुरुषों हेतु धोती-कुर्ता; महिलाओं हेतु साड़ी या दुपट्टे सहित सलवार सूट। जींस/टी-शर्ट वर्जित।",
		bestTimeToVisit: "September-October during annual Brahmotsavam; weekdays usually have shorter queue times.",
		prasadam: "World-renowned GI-tagged Tirupati Laddu Prasadam, Vada, and Pulihora (Tamarind Rice).",
		significance: "Kaliyuga Vaikuntha on the sacred Seven Hills of Seshachalam. The wealthiest and most visited temple in the world.",
		significanceHi: "कलियुग के प्रत्यक्ष भगवान श्री बालाजी का धाम। मान्यता है कि यहां मांगी गई हर मनोकामना पूर्ण होती है।",
		liveDarshanAvailable: true
	},
	{
		id: "jagannath-puri",
		name: "Shree Jagannath Temple",
		nameHi: "श्री जगन्नाथ मंदिर, पुरी",
		deity: "Lord Jagannath, Balabhadra, and Subhadra",
		deityHi: "भगवान जगन्नाथ, बलभद्र एवं देवी सुभद्रा",
		category: "vishnu",
		city: "Puri",
		state: "Odisha",
		region: "east",
		morningOpen: "05:00 AM",
		morningClose: "01:00 PM",
		eveningOpen: "04:00 PM",
		eveningClose: "11:00 PM",
		aartis: [
			{
				name: "Mangala Alati",
				nameHi: "मंगला आरती",
				time: "05:00 AM – 05:30 AM",
				description: "First dawn darshan of the divine siblings on the Ratnavedi."
			},
			{
				name: "Mailam & Abakash",
				nameHi: "मैलाम एवं अवकाश",
				time: "06:00 AM – 07:00 AM",
				description: "Changing of sacred vestments and morning cleansing."
			},
			{
				name: "Gopal Ballav Bhog",
				nameHi: "गोपाल वल्लभ भोग",
				time: "08:30 AM – 09:30 AM",
				description: "Morning sweets, sweet popcorn, and fruit breakfast offering."
			},
			{
				name: "Madhyanha Dhupa",
				nameHi: "मध्याह्न धूप (महाप्रसाद)",
				time: "12:30 PM – 01:30 PM",
				description: "Midday cooked offerings in the world's largest kitchen."
			},
			{
				name: "Sandhya Alati",
				nameHi: "संध्या आरती",
				time: "07:00 PM – 07:30 PM",
				description: "Grand sunset lamp and camphor celebration."
			},
			{
				name: "Badasinghara Bhoga & Pahuda",
				nameHi: "बड़श्रृंगार भोग व शयन",
				time: "10:30 PM – 11:30 PM",
				description: "Floral attire adornment with Gita Govinda verses sung before closing."
			}
		],
		dressCode: "Decent traditional Indian clothing. Only practicing Hindus are permitted inside the core sanctum by tradition.",
		dressCodeHi: "पारंपरिक भारतीय पोशाक। मंदिर के 56 भोग विश्व के सबसे बड़े मिट्टी के बर्तनों वाले रसोईघर में बनते हैं।",
		bestTimeToVisit: "June-July during the world-famous Ratha Yatra (Chariot Festival); November to February.",
		prasadam: "Chappan Bhog Mahaprasad (cooked in clay pots on top of each other), Khaja sweets, Dalma, and Kanika.",
		significance: "One of the Char Dham pilgrimage sites. The miraculous Neelachala Kshetra where Lord Krishna resides in loving wooden form.",
		significanceHi: "चार धामों में से एक। यहां का महाप्रसाद मां विमला देवी को अर्पित होने के बाद अमृत तुल्य हो जाता है।",
		liveDarshanAvailable: false
	},
	{
		id: "somnath-temple",
		name: "Shree Somnath Jyotirlinga",
		nameHi: "श्री सोमनाथ ज्योतिर्लिंग, गुजरात",
		deity: "Lord Shiva (Someshwara / Somnath)",
		deityHi: "भगवान शिव (सोमनाथ महादेव)",
		category: "jyotirlinga",
		city: "Prabhas Patan, Veraval",
		state: "Gujarat",
		region: "west",
		morningOpen: "06:00 AM",
		morningClose: "11:30 AM",
		eveningOpen: "12:30 PM",
		eveningClose: "10:00 PM",
		aartis: [
			{
				name: "Pratah Aarti",
				nameHi: "प्रातः आरती",
				time: "07:00 AM – 07:30 AM",
				description: "Morning conch resonance with ocean waves crashing against temple walls."
			},
			{
				name: "Madhyanha Aarti",
				nameHi: "मध्याह्न आरती",
				time: "12:00 PM – 12:30 PM",
				description: "Noon worship of the ancient Shiva lingam."
			},
			{
				name: "Sandhya Aarti",
				nameHi: "संध्या आरती",
				time: "07:00 PM – 07:45 PM",
				description: "Grand evening aarti accompanied by coastal breeze and conches."
			},
			{
				name: "Light & Sound Show",
				nameHi: "ध्वनि एवं प्रकाश शो (Jay Somnath)",
				time: "08:00 PM – 09:00 PM",
				description: "Spectacular history show on the temple facade narrated by Amitabh Bachchan."
			}
		],
		dressCode: "Modest Indian attire. Shorts, mini skirts, and sleeveless shirts strictly not allowed inside temple premises.",
		dressCodeHi: "शालीन वस्त्र। शॉर्ट्स, हाफ पैंट और बिना आस्तीन के कपड़े मंदिर प्रांगण में पूर्णतः वर्जित हैं।",
		bestTimeToVisit: "November to February; Shivratri and Kartik Purnima are celebrated with great pomp.",
		prasadam: "Besan Ladoo, Chikki, and sacred Bilva Patra.",
		significance: "The First of all 12 Jyotirlingas in India, situated where river Hiran, Kapila, and Saraswati meet the Arabian Sea.",
		significanceHi: "प्रथम ज्योतिर्लिंग। चंद्रदेव ने श्राप मुक्ति हेतु यहां तपस्या की थी। बाणस्तंभ से दक्षिण ध्रुव तक कोई भूभाग नहीं है।",
		liveDarshanAvailable: true
	},
	{
		id: "kedarnath-temple",
		name: "Kedarnath Dham",
		nameHi: "श्री केदारनाथ धाम ज्योतिर्लिंग",
		deity: "Lord Shiva (Sadashiva in Hump form)",
		deityHi: "भगवान शिव (केदारनाथ)",
		category: "jyotirlinga",
		city: "Rudraprayag",
		state: "Uttarakhand",
		region: "north",
		morningOpen: "04:00 AM",
		morningClose: "03:00 PM",
		eveningOpen: "05:00 PM",
		eveningClose: "09:00 PM",
		aartis: [
			{
				name: "Maha Abhishek (Rawal Puja)",
				nameHi: "महाभिषेक (रावल पूजा)",
				time: "04:00 AM – 07:00 AM",
				description: "Sacred pre-dawn milk, ghee, and honey abhishekam by the Rawal priest."
			},
			{
				name: "General Public Darshan",
				nameHi: "सार्वजनिक दर्शन",
				time: "07:00 AM – 03:00 PM",
				description: "Free darshan for trekking and helicopter pilgrims."
			},
			{
				name: "Evening Shringar Aarti",
				nameHi: "संध्या श्रृंगार आरती",
				time: "06:00 PM – 07:30 PM",
				description: "Breathtaking evening aarti in sub-zero Himalayan twilight."
			},
			{
				name: "Shayan Aarti",
				nameHi: "शयन आरती",
				time: "08:30 PM – 09:00 PM",
				description: "Final prayer before sanctum doors are locked."
			}
		],
		dressCode: "Warm woolen clothing essential due to cold Himalayan climate. Leather shoes/belts removed outside.",
		dressCodeHi: "अत्यधिक ठंड के कारण गर्म ऊनी वस्त्र आवश्यक। चमड़े की वस्तुएं मंदिर से बाहर निकालनी होती हैं।",
		bestTimeToVisit: "May to June and September to October. Temple closes in winter (November to April) and shifts to Ukhimath.",
		prasadam: "Panchamrit, Dry fruits, and Himalayan flower prasad.",
		significance: "Highest of the 12 Jyotirlingas (3584 meters altitude), established by the Pandavas seeking absolution after the Kurukshetra war.",
		significanceHi: "हिमालय की गोद में स्थित द्वादश ज्योतिर्लिंगों में सबसे ऊंचा तीर्थ। आदि शंकराचार्य की समाधि स्थली।",
		liveDarshanAvailable: false
	},
	{
		id: "badrinath-temple",
		name: "Badrinath Dham",
		nameHi: "श्री बद्रीनाथ धाम मंदिर",
		deity: "Lord Badri Vishal (Meditating Vishnu)",
		deityHi: "भगवान बद्रीनारायण (विष्णु जी)",
		category: "vishnu",
		city: "Chamoli",
		state: "Uttarakhand",
		region: "north",
		morningOpen: "04:30 AM",
		morningClose: "01:00 PM",
		eveningOpen: "04:00 PM",
		eveningClose: "09:00 PM",
		aartis: [
			{
				name: "Maha Abhishek",
				nameHi: "महाभिषेक पूजा",
				time: "04:30 AM – 06:30 AM",
				description: "Sacred bath with natural Tapt Kund thermal water and saffron."
			},
			{
				name: "Geeta Path & Bhog",
				nameHi: "गीता पाठ एवं भोग",
				time: "11:45 AM – 12:30 PM",
				description: "Recitation of Srimad Bhagavad Gita and grain offering."
			},
			{
				name: "Sandhya Aarti",
				nameHi: "संध्या आरती",
				time: "06:00 PM – 07:00 PM",
				description: "Mesmerizing evening prayer facing Neelkanth peak."
			},
			{
				name: "Shayan Aarti",
				nameHi: "शयन आरती",
				time: "08:30 PM – 09:00 PM",
				description: "Lullaby sung by priests before closing doors for the night."
			}
		],
		dressCode: "Modest warm clothing. Pilgrims traditionally take holy dip in the natural hot sulphur spring (Tapt Kund) first.",
		dressCodeHi: "गरम कपड़े। दर्शन से पूर्व तप्त कुण्ड के गर्म प्राकृतिक जल में स्नान की परंपरा है।",
		bestTimeToVisit: "May to October (Temple closed during heavy winter snowfall from November to April; shifts to Joshimath).",
		prasadam: "Chana Daal, Kheer, Dry Fruits, and Tulsi leaves.",
		significance: "Foremost among Char Dham and Chota Char Dham. Where Lord Vishnu meditated while Goddess Lakshmi protected Him as a Badri (Ber) tree.",
		significanceHi: "भारत के प्रमुख चार धामों में सर्वश्रेष्ठ। अलकनंदा नदी के तट पर नर-नारायण पर्वतों के मध्य स्थित।",
		liveDarshanAvailable: false
	},
	{
		id: "meenakshi-amman",
		name: "Meenakshi Amman Temple",
		nameHi: "श्री मीनाक्षी सुंदरेश्वर मंदिर, मदुरै",
		deity: "Goddess Meenakshi (Parvati) and Sundareswarar (Shiva)",
		deityHi: "देवी मीनाक्षी एवं सुंदरेश्वर महादेव",
		category: "shaktipeeth",
		city: "Madurai",
		state: "Tamil Nadu",
		region: "south",
		morningOpen: "05:00 AM",
		morningClose: "12:30 PM",
		eveningOpen: "04:00 PM",
		eveningClose: "10:00 PM",
		aartis: [
			{
				name: "Thiruvanandal Puja",
				nameHi: "तिरुवनन्दल पूजा",
				time: "05:00 AM – 06:00 AM",
				description: "Carrying the footprints of Lord Shiva back to His sanctum."
			},
			{
				name: "Uchikalam (Noon Puja)",
				nameHi: "उचिकलम दोपहर पूजा",
				time: "11:30 AM – 12:00 PM",
				description: "Offering cooked rice and payasam."
			},
			{
				name: "Sayaratchai (Sunset Puja)",
				nameHi: "सायारत्चई पूजा",
				time: "06:30 PM – 07:15 PM",
				description: "Deeparadhana with temple brass lamps and nadaswaram music."
			},
			{
				name: "Palliyarai Puja (Bedtime Ceremony)",
				nameHi: "पल्लियराई पूजा (शयनोत्सव)",
				time: "09:30 PM – 10:00 PM",
				description: "Ceremonial silver palanquin procession carrying Lord Sundareswarar to Goddess Meenakshi's chamber."
			}
		],
		dressCode: "Strict Hindu temple dress code: Dhoti/Kurta for Men; Saree/Churidar for Women. Jeans, lungis, caps, and shorts strictly banned.",
		dressCodeHi: "सख्त पारंपरिक वस्त्र अनिवार्य। जींस, शॉर्ट्स, बरमूडा और टी-शर्ट प्रतिबंधित। मोबाइल फोन मंदिर में ले जाना वर्जित है।",
		bestTimeToVisit: "October to March; Chithirai Festival (April/May) celebrating the celestial wedding of Meenakshi and Sundareswarar.",
		prasadam: "Laddus, Puliyodharai (Tamarind Rice), Sweet Pongal, and fragrant Kumkum.",
		significance: "Historic architectural marvel with 14 towering sculpted Gopurams and the famous Hall of Thousand Pillars (Aayiram Kaal Mandapam).",
		significanceHi: "द्रविड़ स्थापत्य कला का अनुपम शिखर। १,००० खंभों का मंडप एवं मां मीनाक्षी की मत्स्य नयनों वाली दिव्य प्रतिमा।",
		liveDarshanAvailable: false
	},
	{
		id: "rameswaram-ramanathaswamy",
		name: "Ramanathaswamy Temple",
		nameHi: "श्री रामनाथस्वामी मंदिर, रामेश्वरम",
		deity: "Lord Shiva (Ramalingam & Vishwalingam)",
		deityHi: "भगवान रामनाथस्वामी ज्योतिर्लिंग",
		category: "jyotirlinga",
		city: "Rameswaram Island",
		state: "Tamil Nadu",
		region: "south",
		morningOpen: "05:00 AM",
		morningClose: "01:00 PM",
		eveningOpen: "03:00 PM",
		eveningClose: "09:00 PM",
		aartis: [
			{
				name: "Spadika Linga Darshan",
				nameHi: "स्फटिक लिंग दर्शन (अति शुभ)",
				time: "05:00 AM – 06:00 AM",
				description: "Rare early morning darshan of the crystal lingam gifted by Adi Shankaracharya."
			},
			{
				name: "Kalasandhi Puja",
				nameHi: "कालसंधि पूजा",
				time: "07:00 AM – 08:00 AM",
				description: "Morning milk abhishekam and mantra japa."
			},
			{
				name: "Uchikala Puja",
				nameHi: "उचिकाला दोपहर पूजा",
				time: "12:00 PM – 12:30 PM",
				description: "Midday food offering."
			},
			{
				name: "Sayaratchai Puja",
				nameHi: "सायारत्चई संध्या पूजा",
				time: "06:00 PM – 07:00 PM",
				description: "Sunset lamp celebration."
			},
			{
				name: "Arthajama Puja (Shayan)",
				nameHi: "अर्थजामा पूजा",
				time: "08:30 PM – 09:00 PM",
				description: "Bedtime rituals before temple doors shut."
			}
		],
		dressCode: "Traditional Indian clothing. Pilgrims bathe in the 22 holy freshwater Teerthams (Kundas) inside the temple in wet clothes before changing into dry traditional attire.",
		dressCodeHi: "२२ पवित्र तीर्थ कुण्डों में स्नान के उपरांत सूखे पारंपरिक वस्त्र पहनकर ही मुख्य गर्भगृह में दर्शन होते हैं।",
		bestTimeToVisit: "October to April; Maha Shivratri and Rama Navami witness huge pilgrim gatherings.",
		prasadam: "Panchamrit, Laddus, and holy sand (Sethu Madhavan Mrittika).",
		significance: "Southernmost of the 12 Jyotirlingas and one of the Char Dham. Built on the spot where Lord Rama worshipped Shiva before crossing to Lanka.",
		significanceHi: "भगवान श्री राम द्वारा स्थापित ज्योतिर्लिंग। संसार का सबसे लंबा स्तंभयुक्त मंदिर गलियारा (१२१२ मीटर) यहीं स्थित है।",
		liveDarshanAvailable: false
	},
	{
		id: "banke-bihari-vrindavan",
		name: "Shri Banke Bihari Mandir",
		nameHi: "श्री बांके बिहारी मंदिर, वृन्दावन",
		deity: "Lord Krishna in Tribhanga Stance",
		deityHi: "भगवान श्री कृष्ण (बांके बिहारी जी)",
		category: "vishnu",
		city: "Vrindavan, Mathura",
		state: "Uttar Pradesh",
		region: "north",
		morningOpen: "07:45 AM (Summer) / 08:45 AM (Winter)",
		morningClose: "12:00 PM (Summer) / 01:00 PM (Winter)",
		eveningOpen: "05:30 PM (Summer) / 04:30 PM (Winter)",
		eveningClose: "09:30 PM (Summer) / 08:30 PM (Winter)",
		aartis: [
			{
				name: "Shringar Aarti",
				nameHi: "श्रृंगार आरती",
				time: "08:00 AM – 08:30 AM",
				description: "Morning adornment; no bell is rung in this temple as Bihariji is treated as a beloved child."
			},
			{
				name: "Rajbhog Aarti",
				nameHi: "राजभोग आरती",
				time: "11:55 AM – 12:15 PM",
				description: "Midday grand meal offering before curtain closes for divine afternoon siesta."
			},
			{
				name: "Sandhya Aarti",
				nameHi: "संध्या आरती",
				time: "06:00 PM – 06:30 PM",
				description: "Evening resumption of darshan with intermittent curtain pulls so Lord's charm doesn't hypnotize devotees."
			},
			{
				name: "Shayan Aarti",
				nameHi: "शयन आरती",
				time: "09:15 PM – 09:30 PM",
				description: "Night bedtime offering and parting blessings."
			}
		],
		dressCode: "Modest Indian attire. Beware of monkeys in temple alleyways; spectacles/wallets should be kept safe.",
		dressCodeHi: "शालीन वस्त्र। वृन्दावन की गलियों में चश्मे और मोबाइल फोन बंदरों से सुरक्षित रखें।",
		bestTimeToVisit: "Holi festival (Phoolon ki Holi & Lathmar Holi in March) and Janmashtami (August/September).",
		prasadam: "Mathura Peda, Makhan Mishri, Khoya sweets, and Rabdi.",
		significance: "Discovered by great saint-musician Swami Haridas in Nidhivan. The idol's gaze is so captivating that curtains are drawn every few minutes.",
		significanceHi: "स्वामी हरिदास जी की साधना से प्रकट छवि। यहां घंटी या शंख नहीं बजाया जाता ताकि बाल स्वरूप बिहारी जी को असुविधा न हो।",
		liveDarshanAvailable: false
	},
	{
		id: "siddhivinayak-mumbai",
		name: "Shree Siddhivinayak Temple",
		nameHi: "श्री सिद्धिविनायक मंदिर, मुंबई",
		deity: "Lord Ganesha (Navasacha Ganapati)",
		deityHi: "श्री सिद्धिविनायक गणपति महाराज",
		category: "ganesha",
		city: "Prabhadevi, Mumbai",
		state: "Maharashtra",
		region: "west",
		morningOpen: "05:30 AM",
		morningClose: "12:00 PM",
		eveningOpen: "12:30 PM",
		eveningClose: "10:00 PM",
		aartis: [
			{
				name: "Kakad Aarti",
				nameHi: "काकड आरती",
				time: "05:30 AM – 06:00 AM",
				description: "Morning dawn prayer and sanctum opening."
			},
			{
				name: "Shree Darshan",
				nameHi: "श्री दर्शन",
				time: "06:00 AM – 12:15 PM",
				description: "Public darshan and coconut offerings."
			},
			{
				name: "Maha Naivedya",
				nameHi: "महा नैवेद्य भोग",
				time: "12:15 PM – 12:30 PM",
				description: "Midday Modak and festive sweet lunch offering."
			},
			{
				name: "Sandhya Aarti",
				nameHi: "संध्या आरती",
				time: "07:30 PM – 08:00 PM",
				description: "Auspicious sunset aarti."
			},
			{
				name: "Shej Aarti",
				nameHi: "शेज आरती",
				time: "09:50 PM – 10:00 PM",
				description: "Night bedtime prayer before temple gates close."
			}
		],
		dressCode: "Decent formal or traditional attire. Tuesday witnesses long queues exceeding 3-4 hours.",
		dressCodeHi: "सभ्य परिधान। मंगलवार एवं अंगारकी चतुर्थी के दिन विशेष लंबी कतारें लगती हैं।",
		bestTimeToVisit: "Ganeshotsav (August/September) and Angarika Sankashti Chaturthi.",
		prasadam: "Modak, Ladoo, Coconut, and Durva grass.",
		significance: "Iconic right-trunk (Navasacha) Ganesha that grants all wishes, sculpted from a single black stone with Goddess Riddhi and Siddhi.",
		significanceHi: "दाहिनी सूंड वाले सिद्धिविनायक। मान्यता है कि सच्चे मन से मांगी गई हर मनोकामना यहां पूर्ण होती है।",
		liveDarshanAvailable: true
	},
	{
		id: "vaishno-devi-katra",
		name: "Shri Mata Vaishno Devi Shrine",
		nameHi: "श्री माता वैष्णो देवी धाम, कटरा",
		deity: "Maha Kali, Maha Lakshmi, and Maha Saraswati Pindis",
		deityHi: "मां महाकाली, महालक्ष्मी व महासरस्वती पिंडी",
		category: "shaktipeeth",
		city: "Katra, Trikuta Hills",
		state: "Jammu & Kashmir",
		region: "north",
		morningOpen: "05:00 AM",
		morningClose: "12:00 PM",
		eveningOpen: "04:00 PM",
		eveningClose: "10:00 PM",
		aartis: [{
			name: "Morning Maha Aarti (Dawn)",
			nameHi: "प्रातःकालीन महाआरती",
			time: "06:00 AM – 08:00 AM",
			description: "Sensational 2-hour Vedic chanting, abhishekam, and shringar inside holy natural cave."
		}, {
			name: "Evening Maha Aarti (Dusk)",
			nameHi: "संध्या महाआरती",
			time: "06:30 PM – 08:30 PM",
			description: "Sunset cave prayer chanted with Stotras and bhajans."
		}],
		dressCode: "Comfortable trekking clothes for the 12 km walk; traditional modest clothing for Bhawan sanctum.",
		dressCodeHi: "१२ किमी की यात्रा हेतु आरामदायक जूते व गर्म वस्त्र। भवन में शालीन परिधान। यात्रा पर्ची (RFID) अनिवार्य।",
		bestTimeToVisit: "March to October; Chaitra and Sharad Navratri feature magnificent flower decorations from all over the world.",
		prasadam: "Mishri, Dry Fruits, Silver coin, Chunri, and holy amrit water.",
		significance: "Sacred natural cave located in the Trikuta mountains at 5200 ft where Goddess Vaishnavi meditated and vanquished Bhairon Nath.",
		significanceHi: "त्रिकुटा पर्वत पर स्थित परम जागृत सिद्धपीठ। पिंडी रूप में तीनों देवियां साक्षात विराजमान हैं।",
		liveDarshanAvailable: true
	},
	{
		id: "kamakhya-temple",
		name: "Maa Kamakhya Devi Temple",
		nameHi: "मां कामाख्या देवी शक्तिपीठ, गुवाहाटी",
		deity: "Goddess Kamakhya (Yoni Mudra)",
		deityHi: "मां कामाख्या देवी (महाशक्तिपीठ)",
		category: "shaktipeeth",
		city: "Guwahati, Nilachal Hills",
		state: "Assam",
		region: "east",
		morningOpen: "05:30 AM",
		morningClose: "01:00 PM",
		eveningOpen: "02:30 PM",
		eveningClose: "06:00 PM",
		aartis: [
			{
				name: "Snana & Pratah Nitya Puja",
				nameHi: "प्रातः स्नान एवं नित्य पूजा",
				time: "05:30 AM – 07:00 AM",
				description: "Sacred spring cleansing ritual before doors open to public."
			},
			{
				name: "Sarva Sadharan Darshan",
				nameHi: "सर्व साधारण दर्शन",
				time: "08:00 AM – 01:00 PM",
				description: "Pilgrim darshan inside the natural subterranean rock cave."
			},
			{
				name: "Bhog Aarti (Sanctum Closed)",
				nameHi: "भोग आरती",
				time: "01:00 PM – 02:30 PM",
				description: "Private midday ritual offerings."
			},
			{
				name: "Sandhya Aarti",
				nameHi: "संध्या आरती",
				time: "05:30 PM – 06:00 PM",
				description: "Dusk lamp offering before sanctum closure."
			}
		],
		dressCode: "Traditional Indian attire. Leather goods, belts, and cameras prohibited inside cave.",
		dressCodeHi: "पारंपरिक वस्त्र। गुफा में चमड़े के बेल्ट, जूते और कैमरा पूर्णतः प्रतिबंधित हैं।",
		bestTimeToVisit: "June during the famous Ambubachi Mela (annual fertility festival); October to March.",
		prasadam: "Raktavastra (sacred red cloth blessed on the sanctum stone) and Sindoor.",
		significance: "The premier Tantric Shaktipeeth where the Yoni (generative organ) of Sati fell as Lord Shiva performed the cosmic Tandava.",
		significanceHi: "५१ शक्तिपीठों में सर्वोच्च तांत्रिक महापीठ। नीलाचल पर्वत पर स्थित जहां मां भगवती का कोई विग्रह नहीं, अपितु प्राकृतिक जलस्रोत है।",
		liveDarshanAvailable: false
	},
	{
		id: "shirdi-sai-temple",
		name: "Shirdi Sai Baba Sansthan",
		nameHi: "श्री साईं बाबा संस्थान, शिर्डी",
		deity: "Shri Sai Baba of Shirdi",
		deityHi: "श्री साईं बाबा समाधि मंदिर",
		category: "other",
		city: "Shirdi, Ahmednagar",
		state: "Maharashtra",
		region: "west",
		morningOpen: "04:00 AM",
		morningClose: "11:15 AM",
		eveningOpen: "12:00 PM",
		eveningClose: "11:15 PM",
		aartis: [
			{
				name: "Kakad Aarti",
				nameHi: "काकड आरती (प्रातः)",
				time: "04:30 AM – 05:00 AM",
				description: "Sacred dawn awakening prayer with Marathi abhangas."
			},
			{
				name: "Madhyan Aarti",
				nameHi: "मध्याह्न आरती (दोपहर)",
				time: "12:00 PM – 12:30 PM",
				description: "Noon meal offering and prayer."
			},
			{
				name: "Dhoop Aarti",
				nameHi: "धूप आरती (सायंकाल)",
				time: "Sunset (approx. 06:15 PM – 06:45 PM)",
				description: "Sunset incense offering with holy chants."
			},
			{
				name: "Shej Aarti",
				nameHi: "शेज आरती (रात्रि)",
				time: "10:30 PM – 10:50 PM",
				description: "Night lullaby and mosquito net placement over Samadhi."
			}
		],
		dressCode: "Decent, respectful clothing. Both traditional Indian and modest western wear acceptable.",
		dressCodeHi: "सभ्य और शालीन वस्त्र। गुरुवार को विशेष दर्शनार्थी भीड़ होती है।",
		bestTimeToVisit: "July during Guru Purnima; Dussehra (Punyatithi); October to March for pleasant climate.",
		prasadam: "Udi (holy ash from the eternal Dhuni lit by Baba), Ladoo packet, and Prasadalaya lunch.",
		significance: "Samadhi temple of Saint Sai Baba preaching universal harmony: \"Sabka Malik Ek\" (God is One) and \"Shraddha-Saburi\" (Faith and Patience).",
		significanceHi: "सबका मालिक एक और श्रद्धा-सबूरी का संदेश देने वाले परम पूज्य साईं बाबा की पावन समाधि स्थली।",
		liveDarshanAvailable: true
	},
	{
		id: "dwarkadhish-temple",
		name: "Dwarkadhish Temple (Jagat Mandir)",
		nameHi: "श्री द्वारकाधीश मंदिर (जगत मंदिर)",
		deity: "Lord Krishna as King of Dwarka",
		deityHi: "भगवान श्री कृष्ण (द्वारकाधीश राजाधिराज)",
		category: "vishnu",
		city: "Dwarka",
		state: "Gujarat",
		region: "west",
		morningOpen: "06:30 AM",
		morningClose: "01:00 PM",
		eveningOpen: "05:00 PM",
		eveningClose: "09:30 PM",
		aartis: [
			{
				name: "Mangala Aarti",
				nameHi: "मंगला आरती",
				time: "06:30 AM – 07:00 AM",
				description: "First morning darshan with conch blowing."
			},
			{
				name: "Shringar Aarti",
				nameHi: "श्रृंगार आरती",
				time: "10:30 AM – 11:00 AM",
				description: "Royal adornment with pearl necklaces and crown."
			},
			{
				name: "Bhog Aarti",
				nameHi: "भोग आरती",
				time: "12:00 PM – 12:30 PM",
				description: "Royal banquet offering."
			},
			{
				name: "Sandhya Aarti",
				nameHi: "संध्या आरती",
				time: "07:30 PM – 08:00 PM",
				description: "Evening lamp lighting ceremony."
			},
			{
				name: "Shayan Aarti",
				nameHi: "शयन आरती",
				time: "08:30 PM – 09:00 PM",
				description: "Night bedtime prayer before temple flag is lowered."
			}
		],
		dressCode: "Modest Indian attire. 52-yard sacred flag (Dhwaja) atop the 78-meter spire is changed 5 times daily.",
		dressCodeHi: "पारंपरिक वस्त्र। मंदिर के शिखर पर लहराने वाली ५२ गज की पवित्र ध्वजा प्रतिदिन ५ बार बदली जाती है।",
		bestTimeToVisit: "August/September for Janmashtami; November to February for coastal weather.",
		prasadam: "Makhan, Mishri, Ladoo, and sacred Gomti water.",
		significance: "One of the primary Char Dham sites and Sapta Puri. Originally built by Vajranabha, great-grandson of Lord Krishna.",
		significanceHi: "चार धामों एवं मोक्षदायिनी सप्तपुरियों में से एक। जहां द्वारकाधीश ने अपनी सुवर्ण नगरी बसाई थी।",
		liveDarshanAvailable: true
	},
	{
		id: "trimbakeshwar-nashik",
		name: "Trimbakeshwar Jyotirlinga",
		nameHi: "श्री त्र्यंबकेश्वर ज्योतिर्लिंग, नासिक",
		deity: "Lord Shiva, Brahma & Vishnu (Three-faced Lingam)",
		deityHi: "भगवान त्र्यंबकेश्वर (ब्रह्मा-विष्णु-महेश त्रिमुखी शिवलिंग)",
		category: "jyotirlinga",
		city: "Trimbak, Nashik",
		state: "Maharashtra",
		region: "west",
		morningOpen: "05:30 AM",
		morningClose: "01:00 PM",
		eveningOpen: "01:30 PM",
		eveningClose: "09:00 PM",
		aartis: [
			{
				name: "Kushavarta Snana & Kakad Aarti",
				nameHi: "काकड आरती",
				time: "05:30 AM – 06:00 AM",
				description: "Early morning sacred holy bath and awakening prayer."
			},
			{
				name: "Madhyan Pooja & Golden Crown Darshan",
				nameHi: "मध्याह्न पूजा व मुकुट दर्शन",
				time: "01:00 PM – 01:30 PM",
				description: "Special darshan of the bejeweled Golden Crown gifted by the Peshwas (on Mondays)."
			},
			{
				name: "Sandhya Aarti",
				nameHi: "संध्या आरती",
				time: "07:00 PM – 07:30 PM",
				description: "Evening sunset lamp worship."
			},
			{
				name: "Shej Aarti",
				nameHi: "शेज आरती",
				time: "08:30 PM – 09:00 PM",
				description: "Bedtime lullaby and night sanctum closure."
			}
		],
		dressCode: "Dhoti/Kurta for Men and Saree for Women for special Abhishek and Kalsarp Shanti pujas.",
		dressCodeHi: "विशेष पूजा व कालसर्प शांति हेतु सोला/धोती एवं महिलाओं हेतु पारंपरिक साड़ी अनिवार्य।",
		bestTimeToVisit: "Monsoon (July to September) when Brahmagiri hills flow with waterfalls; October to March.",
		prasadam: "Peda, Belpatra, and sacred Godavari Ganga jal from Kushavarta.",
		significance: "Unique Jyotirlinga embodying the Hindu Trinity (Brahma, Vishnu, Maheshwar) and origin of the sacred Godavari River.",
		significanceHi: "द्वादश ज्योतिर्लिंगों में अद्वितीय, जहां ब्रह्मा, विष्णु और शिव तीनों एक साथ विराजमान हैं। पवित्र गोदावरी नदी का उद्गम स्थल।",
		liveDarshanAvailable: true
	},
	{
		id: "bhimashankar-pune",
		name: "Bhimashankar Jyotirlinga",
		nameHi: "श्री भीमाशंकर ज्योतिर्लिंग, पुणे",
		deity: "Lord Shiva (Bhimashankar)",
		deityHi: "भगवान भीमाशंकर ज्योतिर्लिंग",
		category: "jyotirlinga",
		city: "Khed, Pune (Sahyadri Range)",
		state: "Maharashtra",
		region: "west",
		morningOpen: "04:30 AM",
		morningClose: "12:00 PM",
		eveningOpen: "12:30 PM",
		eveningClose: "09:30 PM",
		aartis: [
			{
				name: "Kakad Aarti",
				nameHi: "काकड आरती",
				time: "04:30 AM – 05:00 AM",
				description: "Morning awakening prayer amidst lush misty Sahyadri hills."
			},
			{
				name: "Nijrup Darshan & Jalabhishek",
				nameHi: "निजरूप दर्शन व जलाभिषेक",
				time: "05:00 AM – 11:30 AM",
				description: "Devotees offer sacred water directly on the Swayambhu Lingam."
			},
			{
				name: "Maha Bhog Aarti",
				nameHi: "महाभोग आरती",
				time: "12:00 PM – 12:30 PM",
				description: "Midday food offering."
			},
			{
				name: "Sandhya Aarti",
				nameHi: "संध्या आरती",
				time: "07:30 PM – 08:00 PM",
				description: "Sunset oil lamp worship."
			}
		],
		dressCode: "Modest traditional Indian clothing.",
		dressCodeHi: "शालीन पारंपरिक परिधान। वर्षाकाल में ट्रेकिंग के अनुकूल जूते पहनें।",
		bestTimeToVisit: "August to February; Maha Shivratri and Shravan Mondays witness grand fairs.",
		prasadam: "Peda, Khoya sweets, and sacred Bilva leaves.",
		significance: "Origin of River Bhima. Where Lord Shiva destroyed the demon Tripurasura and Bhima, son of Kumbhakarna.",
		significanceHi: "भीमा नदी का उद्गम स्थल। नागर स्थापत्य शैली में निर्मित प्राचीन मंदिर, जहां भगवान शिव ने असुर भीम का संहार किया था।",
		liveDarshanAvailable: false
	},
	{
		id: "grishneshwar-ellora",
		name: "Grishneshwar Jyotirlinga",
		nameHi: "श्री घृष्णेश्वर ज्योतिर्लिंग, वेरूळ",
		deity: "Lord Shiva (Ghushmeshwar / Grishneshwar)",
		deityHi: "भगवान घृष्णेश्वर महादेव",
		category: "jyotirlinga",
		city: "Ellora, Chh. Sambhajinagar",
		state: "Maharashtra",
		region: "west",
		morningOpen: "05:30 AM",
		morningClose: "01:00 PM",
		eveningOpen: "01:30 PM",
		eveningClose: "09:30 PM",
		aartis: [
			{
				name: "Mangala Aarti",
				nameHi: "मंगला आरती",
				time: "05:30 AM – 06:00 AM",
				description: "Dawn awakening and conch worship."
			},
			{
				name: "Bhog Aarti",
				nameHi: "भोग आरती",
				time: "12:00 PM – 12:30 PM",
				description: "Midday naivedyam."
			},
			{
				name: "Sandhya Shringar Aarti",
				nameHi: "संध्या आरती",
				time: "07:30 PM – 08:00 PM",
				description: "Evening lamp illumination."
			},
			{
				name: "Shayan Aarti",
				nameHi: "शयन आरती",
				time: "09:00 PM – 09:30 PM",
				description: "Night bedtime prayer."
			}
		],
		dressCode: "Men must remove shirts/upper garments when entering core Garbhagriha for Abhishek. Traditional Indian dress for women.",
		dressCodeHi: "गर्भगृह में स्पर्श दर्शन व अभिषेक हेतु पुरुषों को ऊपरी वस्त्र उतारने होते हैं।",
		bestTimeToVisit: "October to March; Ellora Caves UNESCO World Heritage site is adjacent.",
		prasadam: "Peda, Panchamrit, and Vibhuti.",
		significance: "The 12th and final Jyotirlinga, renovated by the revered Queen Ahilyabai Holkar with red basalt stone carvings.",
		significanceHi: "द्वादश ज्योतिर्लिंगों में १२वां व अंतिम तीर्थ। माता घुष्मा की अनन्य शिव भक्ति से प्रसन्न होकर भगवान यहां प्रकट हुए थे।",
		liveDarshanAvailable: false
	},
	{
		id: "omkareshwar-mp",
		name: "Omkareshwar Jyotirlinga",
		nameHi: "श्री ओंकारेश्वर ज्योतिर्लिंग, मध्य प्रदेश",
		deity: "Lord Shiva (Omkarmandhata & Mamleshwar)",
		deityHi: "भगवान ओंकारेश्वर एवं ममलेश्वर महादेव",
		category: "jyotirlinga",
		city: "Mandhata Island, Khandwa",
		state: "Madhya Pradesh",
		region: "central",
		morningOpen: "05:00 AM",
		morningClose: "12:30 PM",
		eveningOpen: "01:30 PM",
		eveningClose: "09:30 PM",
		aartis: [
			{
				name: "Mangala Aarti",
				nameHi: "मंगला आरती",
				time: "05:00 AM – 05:30 AM",
				description: "First dawn worship of the sacred island Jyotirlinga."
			},
			{
				name: "Madhyan Bhog Aarti",
				nameHi: "मध्याह्न भोग आरती",
				time: "12:00 PM – 12:30 PM",
				description: "Midday meal offering."
			},
			{
				name: "Sandhya Aarti",
				nameHi: "संध्या आरती",
				time: "07:00 PM – 07:30 PM",
				description: "Sunset aarti overlooking holy Narmada river."
			},
			{
				name: "Shayan Aarti & Chaupad Board Game",
				nameHi: "शयन आरती व चौपड़ पासा",
				time: "08:30 PM – 09:30 PM",
				description: "Priests arrange a sacred Chaupad game for Lord Shiva and Goddess Parvati before closing sanctum."
			}
		],
		dressCode: "Modest Indian attire. Boat ride across river Narmada or pedestrian suspension bridge (Jhula Pul) to reach the island.",
		dressCodeHi: "पारंपरिक शालीन वस्त्र। नर्मदा नदी के पवित्र द्वीप पर स्थित।",
		bestTimeToVisit: "October to March; Kartik Purnima and Mahashivratri.",
		prasadam: "Laddus, Narmada Kankar Shivling, and Panchamrit.",
		significance: "Sacred island in the Narmada River shaped naturally like the holy Hindu syllable ॐ (AUM).",
		significanceHi: "नर्मदा नदी में प्राकृतिक रूप से ॐ आकार के मांधाता द्वीप पर स्थित ज्योतिर्लिंग।",
		liveDarshanAvailable: false
	},
	{
		id: "mallikarjuna-srisailam",
		name: "Mallikarjuna Swamy Jyotirlinga",
		nameHi: "श्री मल्लिकार्जुन ज्योतिर्लिंग, श्रीशैलम",
		deity: "Lord Shiva (Mallikarjuna) & Goddess Bhramaramba",
		deityHi: "भगवान मल्लिकार्जुन स्वामी एवं भ्रमराम्बा देवी",
		category: "jyotirlinga",
		city: "Srisailam, Nallamala Hills",
		state: "Andhra Pradesh",
		region: "south",
		morningOpen: "04:30 AM",
		morningClose: "01:00 PM",
		eveningOpen: "03:30 PM",
		eveningClose: "10:00 PM",
		aartis: [
			{
				name: "Suprabhatam & Mangala Vadyam",
				nameHi: "सुप्रभातम्",
				time: "04:30 AM – 05:00 AM",
				description: "Dawn awakening prayer."
			},
			{
				name: "Sarva Darshanam & Sparsha Darshan",
				nameHi: "स्पर्श दर्शन",
				time: "06:00 AM – 01:00 PM",
				description: "Devotees are permitted to touch the sacred Jyotirlinga with forehead."
			},
			{
				name: "Sayaraktika Aarti",
				nameHi: "संध्या आरती",
				time: "06:30 PM – 07:30 PM",
				description: "Evening lamp celebration."
			},
			{
				name: "Ekantha Seva",
				nameHi: "एकांत सेवा (शयन आरती)",
				time: "09:30 PM – 10:00 PM",
				description: "Bedtime rituals."
			}
		],
		dressCode: "Traditional: Dhoti/Kurta for Men; Saree or Punjabi suit with Dupatta for Women.",
		dressCodeHi: "पारंपरिक परिधान अनिवार्य। स्पर्श दर्शन हेतु धोती-कुर्ता पहनना आवश्यक है।",
		bestTimeToVisit: "September to March; Maha Shivratri and Ugadi.",
		prasadam: "Laddus, Pulihora (Tamarind Rice), and Vibhuti.",
		significance: "Unique pilgrimage where a sacred Jyotirlinga (Lord Shiva) and a Maha Shaktipeeth (Goddess Bhramaramba) co-exist in the same holy complex.",
		significanceHi: "ज्योतिर्लिंग एवं महाशक्तिपीठ का दुर्लभ पावन संगम स्थल। नल्लामलाई पर्वत पर कृष्णा नदी के तट पर स्थित।",
		liveDarshanAvailable: true
	},
	{
		id: "baidyanath-deoghar",
		name: "Baba Baidyanath Dham",
		nameHi: "बाबा बैद्यनाथ ज्योतिर्लिंग, देवघर",
		deity: "Lord Shiva (Vaidyanatha / Kamna Linga)",
		deityHi: "बाबा बैद्यनाथ (कामना लिंग)",
		category: "jyotirlinga",
		city: "Deoghar, Santhal Parganas",
		state: "Jharkhand",
		region: "east",
		morningOpen: "04:00 AM",
		morningClose: "03:30 PM",
		eveningOpen: "06:00 PM",
		eveningClose: "09:00 PM",
		aartis: [
			{
				name: "Kacha Jal Puja & Pratah Aarti",
				nameHi: "कांचा जल पूजा व आरती",
				time: "04:00 AM – 05:30 AM",
				description: "Early morning holy water abhishekam by chief temple priests."
			},
			{
				name: "General Kanwariya Darshan",
				nameHi: "कांवरिया दर्शन",
				time: "06:00 AM – 03:30 PM",
				description: "Pilgrims pouring Sultanganj Ganga water on the Kamna Lingam."
			},
			{
				name: "Shringar Aarti",
				nameHi: "संध्या श्रृंगार आरती",
				time: "07:00 PM – 08:30 PM",
				description: "Grand floral and sandalwood adornment."
			}
		],
		dressCode: "Saffron attire (Gerua) for Kanwar Yatris; traditional modest Indian wear for all pilgrims.",
		dressCodeHi: "श्रावण मास में भगवा वस्त्र। सामान्य दिनों में पारंपरिक शालीन वस्त्र।",
		bestTimeToVisit: "July-August during the world-famous Shravani Mela (Kanwar Yatra); October to March.",
		prasadam: "Deoghar Peda (Khowa Peda), Belpatra, and holy water.",
		significance: "Where the demon king Ravana performed severe penance, offering his 10 heads to Lord Shiva. Also a revered Shaktipeeth (Heart of Sati).",
		significanceHi: "कामना लिंग। जहां रावण ने शिवजी को प्रसन्न करने हेतु अपने सिरों की आहुति दी थी। विश्व प्रसिद्ध श्रावणी मेला यहीं लगता है।",
		liveDarshanAvailable: false
	},
	{
		id: "mahalakshmi-kolhapur",
		name: "Shri Ambabai Mahalakshmi Temple",
		nameHi: "श्री करवीर निवासिनी महालक्ष्मी (अंबाबाई) मंदिर, कोल्हापूर",
		deity: "Goddess Mahalakshmi (Ambabai)",
		deityHi: "श्री अंबाबाई महालक्ष्मी माता",
		category: "shaktipeeth",
		city: "Kolhapur",
		state: "Maharashtra",
		region: "west",
		morningOpen: "05:00 AM",
		morningClose: "12:00 PM",
		eveningOpen: "12:30 PM",
		eveningClose: "10:00 PM",
		aartis: [
			{
				name: "Kakad Aarti",
				nameHi: "काकड आरती",
				time: "05:00 AM – 05:30 AM",
				description: "Morning awakening prayer with shehnai."
			},
			{
				name: "Abhishek & Panchamrit Snan",
				nameHi: "पंचामृत अभिषेक",
				time: "08:30 AM – 09:30 AM",
				description: "Sacred milk bath of the gemstone deity."
			},
			{
				name: "Maha Naivedya & Bhog",
				nameHi: "महा नैवेद्य",
				time: "12:00 PM – 12:30 PM",
				description: "Midday feast offering."
			},
			{
				name: "Dhoop Aarti",
				nameHi: "धूप आरती",
				time: "07:30 PM – 08:00 PM",
				description: "Sunset incense celebration."
			},
			{
				name: "Shej Aarti",
				nameHi: "शेज आरती",
				time: "09:45 PM – 10:00 PM",
				description: "Night lullaby."
			}
		],
		dressCode: "Traditional Indian clothing. Saree or Salwar for women; Kurta/Dhoti for men.",
		dressCodeHi: "पारंपरिक वस्त्र। किरणोत्सव के समय सूर्य की किरणें सीधे देवी के विग्रह पर पड़ती हैं।",
		bestTimeToVisit: "Kiranotsav (Sun Rays Festival in Nov & Jan); Navratri in October.",
		prasadam: "Laddus, Tamarind Rice, fragrant Kumkum, and dry fruits.",
		significance: "Foremost of the 18 Maha Shakti Peethas (Karveer Kshetra) where Goddess Lakshmi resides permanently.",
		significanceHi: "दक्षिण काशी। १८ महाशक्तिपीठों में प्रमुख। जहां भगवान सूर्य स्वयं वर्ष में दो बार अस्ताचल की किरणों से मां के चरणों को स्पर्श करते हैं।",
		liveDarshanAvailable: true
	},
	{
		id: "padmanabhaswamy-kerala",
		name: "Sree Padmanabhaswamy Temple",
		nameHi: "श्री पद्मनाभस्वामी मंदिर, तिरुवनंतपुरम",
		deity: "Lord Vishnu in Anantha Shayana Posture (Cosmic Slumber)",
		deityHi: "भगवान पद्मनाभस्वामी (अनंत शयन)",
		category: "vishnu",
		city: "Thiruvananthapuram",
		state: "Kerala",
		region: "south",
		morningOpen: "03:15 AM",
		morningClose: "12:00 PM",
		eveningOpen: "05:00 PM",
		eveningClose: "08:30 PM",
		aartis: [
			{
				name: "Nirmalya Darshanam",
				nameHi: "निर्मल्य दर्शनम्",
				time: "03:15 AM – 04:15 AM",
				description: "Most auspicious dawn darshan."
			},
			{
				name: "Usha Pooja",
				nameHi: "उषा पूजा",
				time: "06:30 AM – 07:00 AM",
				description: "Morning sunrise rituals."
			},
			{
				name: "Ucha Pooja (Noon)",
				nameHi: "उचा पूजा",
				time: "11:45 AM – 12:00 PM",
				description: "Noon offerings."
			},
			{
				name: "Deeparadhana (Dusk)",
				nameHi: "दीपाराधना",
				time: "06:30 PM – 07:00 PM",
				description: "Grand brass lamp lighting."
			}
		],
		dressCode: "Strict Kerala Temple Code: Men must wear bare chest with clean Mundu/Dhoti (no pants/shirts); Women must wear Saree or Dhavani.",
		dressCodeHi: "सख्त पारंपरिक परिधान: पुरुषों को मुंडू/धोती पहननी होती है (कमीज वर्जित); महिलाओं हेतु साड़ी अनिवार्य।",
		bestTimeToVisit: "October to March; Alpashy and Painkuni festivals.",
		prasadam: "Aravana Payasam, Unniyappam, and Sandalwood paste.",
		significance: "Historic Travancore royal shrine where Lord Vishnu reclines on the 5-hooded serpent Anantha, viewed through 3 distinct doors.",
		significanceHi: "भगवान विष्णु का १८ फीट लंबा अनंत शयन विग्रह, जिसके दर्शन तीन अलग-अलग द्वारों से किए जाते हैं। विश्व का सबसे समृद्ध मंदिर।",
		liveDarshanAvailable: false
	},
	{
		id: "angkor-wat-cambodia",
		name: "Angkor Wat (Paramavishnuloka)",
		nameHi: "अंकोरवाट महामंदिर (परमविष्णुलोक)",
		deity: "Lord Vishnu (Bhagwan Maha Vishnu)",
		deityHi: "भगवान श्री महाविष्णु",
		category: "vishnu",
		city: "Siem Reap",
		state: "Siem Reap Province",
		country: "Cambodia",
		region: "international",
		morningOpen: "05:00 AM",
		morningClose: "12:00 PM",
		eveningOpen: "01:00 PM",
		eveningClose: "05:30 PM",
		aartis: [
			{
				name: "Sunrise Darshan & Chanting",
				nameHi: "सूर्योदय दर्शन एवं वैदिक स्तवन",
				time: "05:00 AM – 06:30 AM",
				description: "World-famous sunrise illumination over the lotus-topped central Meru towers."
			},
			{
				name: "Vishnu Sahasranama & Offerings",
				nameHi: "विष्णु सहस्त्रनाम पाठ",
				time: "08:00 AM – 09:30 AM",
				description: "Devotional prayers amidst the Samudra Manthan (Churning of the Ocean of Milk) stone bas-relief gallery."
			},
			{
				name: "Sunset Parikrama (Bakan Sanctuary)",
				nameHi: "संध्या परिक्रमा (बाकन शिखर)",
				time: "04:30 PM – 05:30 PM",
				description: "Ascent to the highest central sanctum representing sacred Mount Meru."
			}
		],
		dressCode: "Strict Angkor Temple Authority Code: Shoulders and knees must be covered; hats removed in upper Bakan sanctuary.",
		dressCodeHi: "कंधे व घुटने ढंके होना अनिवार्य। ऊपरी बाकन गर्भगृह में टोपी व धूप का चश्मा हटाना आवश्यक।",
		bestTimeToVisit: "November to February (dry and pleasant season); Sunrise at 05:30 AM is iconic.",
		prasadam: "Tropical sacred fruit offerings, holy lotus flowers, and incense.",
		significance: "The largest religious monument in the world, spanning over 400 acres. Built in the 12th century by Khmer King Suryavarman II as the earthly representation of Mount Meru and abode of Lord Vishnu.",
		significanceHi: "विश्व का सबसे विशाल धार्मिक स्मारक एवं हिंदू मंदिर परिसर (४०० एकड़)। १२वीं शताब्दी में खमेर सम्राट सूर्यवर्मन द्वितीय द्वारा भगवान विष्णु के धाम के रूप में निर्मित। यहाँ समुद्र मंथन की अनुपम पाषाण नक्काशी स्थित है।",
		liveDarshanAvailable: false
	},
	{
		id: "pashupatinath-nepal",
		name: "Shri Pashupatinath Temple",
		nameHi: "श्री पशुपतिनाथ मंदिर, काठमांडू",
		deity: "Lord Shiva (Pashupatinath – Five-faced Lingam)",
		deityHi: "भगवान शिव (पंचमुखी पशुपतिनाथ ज्योति स्वरूप)",
		category: "shiva",
		city: "Kathmandu",
		state: "Bagmati Province",
		country: "Nepal",
		region: "international",
		morningOpen: "04:00 AM",
		morningClose: "12:00 PM",
		eveningOpen: "05:00 PM",
		eveningClose: "09:00 PM",
		aartis: [
			{
				name: "Brahma Muhurat Awakening",
				nameHi: "ब्रह्म मुहूर्त कपाट उद्घाटन",
				time: "04:00 AM – 04:30 AM",
				description: "Opening of the four silver doors of the pagoda sanctum."
			},
			{
				name: "Special Panchamrit Abhishek",
				nameHi: "पंचामृत महाभिषेक",
				time: "09:30 AM – 11:30 AM",
				description: "Ritual ablution performed by Bhatt priests on the five faces of the Mukhalinga."
			},
			{
				name: "Maha Bagmati Sandhya Ganga Aarti",
				nameHi: "महा बागमती संध्या गंगा आरती",
				time: "06:00 PM – 07:30 PM",
				description: "Spectacular multi-tiered brass lamp aarti on the holy Bagmati river ghat with classical tandav music."
			},
			{
				name: "Shayan Aarti",
				nameHi: "शयन आरती",
				time: "08:30 PM – 09:00 PM",
				description: "Night lullaby and closing of sanctum doors."
			}
		],
		dressCode: "Only traditional Hindu attire allowed in main inner courtyard. Leather belts, bags, and shoes strictly forbidden.",
		dressCodeHi: "मुख्य प्रांगण में केवल हिंदू श्रद्धालुओं का प्रवेश। चमड़े के बेल्ट, बैग, जूते पूरी तरह वर्जित।",
		bestTimeToVisit: "September to November and February to April; Maha Shivaratri witnesses over 1 million devotees.",
		prasadam: "Rudraksha beads, holy Bagmati jal, Panchamrit, and Peda.",
		significance: "Foremost Shiva shrine on the banks of Bagmati River and UNESCO World Heritage site. Believed to be the head of Kedarnath (where the hump of Nandi appeared in Kedar, and the head in Pashupatinath).",
		significanceHi: "नेपाल का सर्वोच्च राष्ट्रीय देवस्थान। मान्यता है कि केदारनाथ में शिवजी के पृष्ठ भाग (कूबड़) के दर्शन होते हैं और काठमांडू में उनके पावन मुखारविंद (सिर) के दर्शन होते हैं।",
		liveDarshanAvailable: true
	},
	{
		id: "baps-akshardham-usa",
		name: "BAPS Swaminarayan Akshardham (Robbinsville)",
		nameHi: "बीएपीएस श्री स्वामीनारायण अक्षरधाम, न्यू जर्सी",
		deity: "Bhagwan Swaminarayan, Radha-Krishna, Sita-Ram, Shiva-Parvati",
		deityHi: "भगवान स्वामीनारायण, श्री राधा-कृष्ण, सीता-राम, शिव-पार्वती",
		category: "international",
		city: "Robbinsville",
		state: "New Jersey",
		country: "United States",
		region: "international",
		morningOpen: "09:00 AM",
		morningClose: "12:00 PM",
		eveningOpen: "12:00 PM",
		eveningClose: "07:30 PM",
		aartis: [
			{
				name: "Mangala Aarti",
				nameHi: "मंगला आरती",
				time: "09:00 AM – 09:15 AM",
				description: "Morning awakening prayer with devotion."
			},
			{
				name: "Rajbhog Aarti",
				nameHi: "राजभोग आरती",
				time: "11:15 AM – 11:45 AM",
				description: "Noon thal offering and devotional kirtans."
			},
			{
				name: "Sandhya Aarti",
				nameHi: "संध्या आरती",
				time: "07:00 PM – 07:20 PM",
				description: "Evening lighting ceremony accompanied by classical bells and conch."
			}
		],
		dressCode: "Strict Modest Dress Code: Tops must cover shoulders, chest, and upper arms; bottoms must fall below knees.",
		dressCodeHi: "शालीन पोशाक अनिवार्य: कंधे, छाती और घुटने ढंके होने चाहिए। शॉर्ट्स या स्लीवलेस परिधान वर्जित।",
		bestTimeToVisit: "April to October; weekdays for peaceful darshan without long security queues.",
		prasadam: "Shayona pure vegetarian delicacies, fresh Mohan Thal, Kaju Katli, and sweet Bundi.",
		significance: "The second largest Hindu temple in the world and the largest in the Western Hemisphere, spanning 183 acres, hand-carved from Carrara Italian marble, Greek marble, and pink sandstone by thousands of artisans and volunteers.",
		significanceHi: "पश्चिमी गोलार्ध (अमेरिका) का सबसे विशाल हिंदू मंदिर एवं विश्व का दूसरा सबसे बड़ा मंदिर परिसर (१८३ एकड़)। इटैलियन मार्बल व राजस्थान के बलुआ पत्थर से भारतीय शिल्पशास्त्र अनुसार निर्मित।",
		liveDarshanAvailable: true
	},
	{
		id: "baps-hindu-mandir-abu-dhabi",
		name: "BAPS Hindu Mandir, Abu Dhabi",
		nameHi: "बीएपीएस हिंदू मंदिर, अबू धाबी",
		deity: "Akshar-Purushottam, Shiva-Parvati, Sita-Ram, Radha-Krishna, Tirupati Balaji, Ayyappa, Jagannath",
		deityHi: "अक्षर-पुरुषोत्तम, शिव-पार्वती, सीताराम, राधाकृष्ण, तिरुपति बालाजी, अय्यप्पा, जगन्नाथ",
		category: "international",
		city: "Abu Dhabi",
		state: "Abu Mureikha",
		country: "United Arab Emirates",
		region: "international",
		morningOpen: "09:00 AM",
		morningClose: "01:00 PM",
		eveningOpen: "05:00 PM",
		eveningClose: "08:00 PM",
		aartis: [
			{
				name: "Morning Shringar Aarti",
				nameHi: "प्रातः श्रृंगार आरती",
				time: "09:30 AM – 10:00 AM",
				description: "Morning worship in the pink sandstone sanctum."
			},
			{
				name: "Rajbhog Aarti",
				nameHi: "राजभोग आरती",
				time: "12:00 PM – 12:20 PM",
				description: "Midday food offering ritual."
			},
			{
				name: "Sandhya Aarti",
				nameHi: "संध्या महाआरती",
				time: "07:30 PM – 08:00 PM",
				description: "Illuminated evening aarti uniting all seven shikhars symbolizing the 7 Emirates."
			}
		],
		dressCode: "Pre-registration online required. Modest attire covering shoulders and knees; offensive graphics prohibited.",
		dressCodeHi: "वेबसाइट से पूर्व-पंजीकरण आवश्यक। कंधे और घुटने ढंके होना अनिवार्य।",
		bestTimeToVisit: "November to March (cooler desert weather); Advance booking pass recommended.",
		prasadam: "Shayona Indian sweets, dry fruit prasad, and sanctified charnamrit.",
		significance: "Historic first traditional stone Hindu temple in the Middle East, inaugurated in 2024. Features seven ornate shikhars representing the seven Emirates of UAE, crafted from 40,000 cubic meters of marble and 180,000 cubic meters of sandstone.",
		significanceHi: "मध्य पूर्व (खाड़ी देश) का प्रथम पारंपरिक पाषाण हिंदू मंदिर। सात अमीरातों के प्रतीक सात शिखरों से सुसज्जित। भारत-अरब मैत्री व सनातन संस्कृति का वैश्विक प्रतीक।",
		liveDarshanAvailable: true
	},
	{
		id: "batu-caves-malaysia",
		name: "Batu Caves Sri Subramaniar Swamy Temple",
		nameHi: "बाटु गुफाएं श्री सुब्रह्मण्यम स्वामी मंदिर",
		deity: "Lord Murugan (Kartikeya / Subramaniar)",
		deityHi: "भगवान मुरुगन (कार्तिकेय / सुब्रह्मण्य स्वामी)",
		category: "international",
		city: "Gombak",
		state: "Selangor",
		country: "Malaysia",
		region: "international",
		morningOpen: "06:00 AM",
		morningClose: "01:00 PM",
		eveningOpen: "04:00 PM",
		eveningClose: "09:00 PM",
		aartis: [
			{
				name: "Usha Pooja & Vel Darshan",
				nameHi: "उषा पूजा एवं वेल दर्शन",
				time: "06:30 AM – 07:15 AM",
				description: "Early morning prayers to Lord Murugan’s divine spear (Vel)."
			},
			{
				name: "Uchikala Pooja (Noon)",
				nameHi: "उचिकाल पूजा",
				time: "12:00 PM – 12:45 PM",
				description: "Midday grand milk and rosewater abhishek inside Cathedral Cave."
			},
			{
				name: "Sayaratchai Deepam (Evening)",
				nameHi: "सायारत्चई दीपम आरती",
				time: "07:00 PM – 07:45 PM",
				description: "Evening lamp offerings with resounding nagaswaram music."
			}
		],
		dressCode: "Strict temple attire: Knees and shoulders must be covered to climb the 272 steps. Sarongs available for rent.",
		dressCodeHi: "२७२ सीढ़ियाँ चढ़ने हेतु घुटने और कंधे ढंके होना अनिवार्य। सारोंग किराए पर उपलब्ध।",
		bestTimeToVisit: "Thaipusam Festival (January–February); early morning to beat the tropical heat.",
		prasadam: "Vibhuti (sacred ash), Panchamirtham, sweet pongal, and holy coconuts.",
		significance: "World-famous 140-foot colossal golden statue of Lord Murugan (tallest in Malaysia) guarding 272 rainbow-colored steps leading into 400-million-year-old limestone cavern temples. Global epicentre of the Thaipusam kavadi festival.",
		significanceHi: "४० करोड़ वर्ष प्राचीन प्राकृतिक चूना पत्थर की गुफाएं। तलहटी में भगवान मुरुगन की १४० फीट ऊंची स्वर्ण प्रतिमा स्थापित है। विश्व के सबसे विशाल थाईपुसम उत्सव का केंद्र।",
		liveDarshanAvailable: true
	},
	{
		id: "prambanan-temple-indonesia",
		name: "Candi Prambanan (Trimurti Temple Compound)",
		nameHi: "प्रम्बानन त्रिमूर्ति महामंदिर, जावा",
		deity: "Trimurti: Lord Shiva (Mahadeva), Lord Brahma, Lord Vishnu",
		deityHi: "त्रिमूर्ति: देवाधिदेव शिव, भगवान ब्रह्मा, भगवान विष्णु",
		category: "shiva",
		city: "Yogyakarta",
		state: "Central Java",
		country: "Indonesia",
		region: "international",
		morningOpen: "06:30 AM",
		morningClose: "12:00 PM",
		eveningOpen: "01:00 PM",
		eveningClose: "05:00 PM",
		aartis: [{
			name: "Morning Surya Namaskar & Pradakshina",
			nameHi: "प्रातः प्रदक्षिणा एवं स्तवन",
			time: "06:30 AM – 08:00 AM",
			description: "Morning circumambulation of the 47-meter high central Shiva temple."
		}, {
			name: "Ramayana Ballet Darshan (Trimurti Open-Air)",
			nameHi: "रामायण बैले प्रस्तुति",
			time: "07:30 PM – 09:30 PM",
			description: "World-renowned traditional Javanese Ramayana dance performance against the illuminated temple spires."
		}],
		dressCode: "Batik sarong (provided at entrance) must be worn around the waist while entering inner temple chambers.",
		dressCodeHi: "मंदिर परिसर में प्रवेश करते समय कमर पर पारंपरिक बाटिक सारोंग बांधना अनिवार्य।",
		bestTimeToVisit: "May to October (dry season); Sunset hours offer golden hues across the volcanic stone temples.",
		prasadam: "Sacred water blessings, jasmine floral offerings, and local fruits.",
		significance: "Largest Hindu temple site in Indonesia and 9th-century UNESCO World Heritage marvel. Soaring 47-meter Shiva Mahadeva tower surrounded by hundreds of shrines depicting the complete stone relief narrative of the Ramayana.",
		significanceHi: "इंडोनेशिया का सबसे विशाल हिंदू मंदिर और यूनेस्को विश्व धरोहर। ९वीं सदी में निर्मित इस मंदिर में ४७ मीटर ऊंचा शिव मंदिर है, जिसकी दीवारों पर संपूर्ण रामायण पाषाण में उत्कीर्ण है।",
		liveDarshanAvailable: false
	},
	{
		id: "pura-besakih-bali",
		name: "Pura Besakih (The Mother Temple of Bali)",
		nameHi: "पुरा बेसाकिह (बाली का मातृ मंदिर)",
		deity: "Acintya (Sang Hyang Widhi Wasa), Shiva, Vishnu, Brahma",
		deityHi: "परमब्रह्म अचिंत्य, देवाधिदेव शिव, विष्णु एवं ब्रह्मा",
		category: "international",
		city: "Karangasem",
		state: "Bali",
		country: "Indonesia",
		region: "international",
		morningOpen: "08:00 AM",
		morningClose: "12:00 PM",
		eveningOpen: "01:00 PM",
		eveningClose: "06:00 PM",
		aartis: [
			{
				name: "Tri Sandhya Dawn Prayers",
				nameHi: "त्रि संध्या प्रार्थना",
				time: "08:00 AM – 09:00 AM",
				description: "Balinese Hindu Sanskrit mantra chanting with incense and holy water (Tirtha)."
			},
			{
				name: "Piodalan Anniversary Rituals",
				nameHi: "पियोदालन महापूजा",
				time: "11:00 AM – 01:00 PM",
				description: "Traditional multi-tiered Meru shrine offerings with gamelan orchestra."
			},
			{
				name: "Sunset Deepa Puja",
				nameHi: "संध्या दीप पूजा",
				time: "05:00 PM – 06:00 PM",
				description: "Twilight prayers facing the majestic Mount Agung volcano peak."
			}
		],
		dressCode: "Traditional Balinese Sarong and sash (Kain & Selendang) mandatory for all visitors. Modest covering required.",
		dressCodeHi: "पारंपरिक बालीनी सारोंग और कमरबंद (सेलेनडांग) पहनना अनिवार्य।",
		bestTimeToVisit: "April to October; during the annual Odalan festivals or Galungan celebrations.",
		prasadam: "Tirtha (sacred blessed mountain water), Bija (holy consecrated rice on forehead), and Canang sari flowers.",
		significance: "Revered as the \"Mother Temple\" of Balinese Hinduism, perched dramatically 1,000 meters high on the volcanic slopes of Mount Agung. A breathtaking complex of 23 interconnected temples with multi-tiered thatched Meru pagoda roofs.",
		significanceHi: "बाली का सबसे पवित्र \"मातृ मंदिर\"। पवित्र अगुंग ज्वालामुखी की ढलान पर १,००० मीटर की ऊंचाई पर स्थित २३ मंदिरों का अद्भुत समूह।",
		liveDarshanAvailable: false
	},
	{
		id: "neasden-temple-london",
		name: "BAPS Shri Swaminarayan Mandir (Neasden Temple)",
		nameHi: "बीएपीएस श्री स्वामीनारायण मंदिर (नीसडन मंदिर), लंदन",
		deity: "Bhagwan Swaminarayan, Akshar-Purushottam Maharaj, Radha-Krishna",
		deityHi: "भगवान स्वामीनारायण, अक्षर-पुरुषोत्तम, श्रीराधा-कृष्ण",
		category: "international",
		city: "London",
		state: "Greater London",
		country: "United Kingdom",
		region: "international",
		morningOpen: "09:00 AM",
		morningClose: "12:15 PM",
		eveningOpen: "04:00 PM",
		eveningClose: "06:30 PM",
		aartis: [
			{
				name: "Shanghar Aarti",
				nameHi: "शणगार आरती",
				time: "09:00 AM – 09:15 AM",
				description: "Morning adoration of deities adorned in rich silk garments."
			},
			{
				name: "Rajbhog Aarti",
				nameHi: "राजभोग आरती",
				time: "11:45 AM – 12:15 PM",
				description: "Grand midday aarti accompanied by singing of devotional thals."
			},
			{
				name: "Sandhya Aarti",
				nameHi: "संध्या आरती",
				time: "07:00 PM – 07:20 PM",
				description: "Evening prayer with traditional brass lamps."
			}
		],
		dressCode: "Modest respectful dress code required: shoulders and knees must be covered. Footwear deposited in cloakroom.",
		dressCodeHi: "शालीन परिधान अनिवार्य: कंधे और घुटने ढंके होने चाहिए। जूते क्लोकरूम में जमा होते हैं।",
		bestTimeToVisit: "Year-round; Diwali & Annakut festival draws over 50,000 devotees across Europe.",
		prasadam: "Shayona Indian pure vegetarian sweets, dry fruit packets, and Panchamrit.",
		significance: "Europe’s first authentic traditional Hindu stone temple, listed in Guinness World Records. Carved from 2,828 tonnes of Bulgarian limestone and 2,000 tonnes of Italian Carrara marble hand-sculpted in India before being assembled in London.",
		significanceHi: "यूरोप का पहला पारंपरिक पाषाण हिंदू मंदिर। इटैलियन मार्बल व बुल्गारियाई चूना पत्थर से निर्मित। गिनीज वर्ल्ड रिकॉर्ड्स में दर्ज वास्तुकला का अनुपम चमत्कार।",
		liveDarshanAvailable: true
	},
	{
		id: "balaji-temple-birmingham-uk",
		name: "Shri Venkateswara (Balaji) Temple of the UK",
		nameHi: "श्री वेंकटेश्वर (बालाजी) मंदिर, बर्मिंघम",
		deity: "Lord Venkateswara (Balaji / Srinivasa), Padmavati, Andal",
		deityHi: "भगवान वेंकटेश्वर (तिरुपति बालाजी), पद्मावती अम्मावारु",
		category: "vishnu",
		city: "Tividale",
		state: "West Midlands",
		country: "United Kingdom",
		region: "international",
		morningOpen: "08:30 AM",
		morningClose: "01:00 PM",
		eveningOpen: "04:00 PM",
		eveningClose: "08:30 PM",
		aartis: [
			{
				name: "Suprabhatam & Tomala Seva",
				nameHi: "सुप्रभातम् एवं तोमाला सेवा",
				time: "08:30 AM – 09:30 AM",
				description: "Dawn awakening shlokas and fresh floral garland offerings."
			},
			{
				name: "Kalyanotsavam (Daily Divine Wedding)",
				nameHi: "नित्य कल्याणोत्सवम्",
				time: "11:00 AM – 12:30 PM",
				description: "Celestial marriage ceremony of Lord Balaji and Goddess Padmavati."
			},
			{
				name: "Ekantha Seva (Night)",
				nameHi: "एकांत सेवा (शयन आरती)",
				time: "08:15 PM – 08:30 PM",
				description: "Night lullaby recitation before sanctum closure."
			}
		],
		dressCode: "Traditional Indian clothing preferred. Conservative Western clothing covering shoulders and knees permitted.",
		dressCodeHi: "पारंपरिक भारतीय वस्त्र अथवा शालीन परिधान।",
		bestTimeToVisit: "Brahmotsavam in August; Vaikunta Ekadashi and Diwali.",
		prasadam: "Authentic Tirupati-style Besan Laddus, Puliyodarai (Tamarind Rice), and Curd Rice.",
		significance: "The largest functioning Hindu temple dedicated to Lord Venkateswara in Europe, built on a sprawling 30-acre site replicating the sacred architecture of Tirumala Tirupati.",
		significanceHi: "यूरोप में भगवान वेंकटेश्वर का सबसे बड़ा मंदिर परिसर (३० एकड़)। तिरुपति तिरुमला देवस्थानम् के वास्तु नियमों के अनुरूप निर्मित।",
		liveDarshanAvailable: true
	},
	{
		id: "sri-mariamman-singapore",
		name: "Sri Mariamman Temple, Singapore",
		nameHi: "श्री मरिअम्मन मंदिर, सिंगापुर",
		deity: "Goddess Mariamman (Manifestation of Kali / Parvati)",
		deityHi: "मां मरिअम्मन (शीतला / महाकाली स्वरूप)",
		category: "shaktipeeth",
		city: "Chinatown",
		state: "Central Region",
		country: "Singapore",
		region: "international",
		morningOpen: "06:00 AM",
		morningClose: "12:00 PM",
		eveningOpen: "06:00 PM",
		eveningClose: "09:00 PM",
		aartis: [
			{
				name: "Usha Kaala Pooja",
				nameHi: "उषा काल पूजा",
				time: "06:30 AM – 07:15 AM",
				description: "Morning awakening with conch and bell chimes."
			},
			{
				name: "Uchikala Abhishekam",
				nameHi: "उचिकल अभिषेक",
				time: "11:30 AM – 12:00 PM",
				description: "Midday milk, curd, and turmeric bath of the deity."
			},
			{
				name: "Sayaratchai Pooja",
				nameHi: "सायारत्चई महाआरती",
				time: "07:00 PM – 08:00 PM",
				description: "Evening lamp adoration with dholak and nadaswaram."
			}
		],
		dressCode: "Modest attire covering shoulders and knees. Shoes removed at entrance; hand-washing station available.",
		dressCodeHi: "शालीन वस्त्र अनिवार्य। प्रवेश द्वार पर जूते उतारकर चरण प्रक्षालन की सुविधा।",
		bestTimeToVisit: "October–November for the historic Thimithi (Fire-walking festival); Navratri celebrations.",
		prasadam: "Panchamrit, holy kumkum, turmeric prasadam, and sweet pongal.",
		significance: "Singapore’s oldest Hindu temple, founded in 1827 and gazetted as an official National Monument. Famous for its magnificent 6-tiered grand Gopuram covered with colorful sculptures of Hindu deities.",
		significanceHi: "सिंगापुर का सबसे प्राचीन हिंदू मंदिर (१८२७ में स्थापित) एवं राष्ट्रीय स्मारक। ६-मंजिला भव्य गोपुरम और विश्व प्रसिद्ध थिमीथी (अंगारों पर चलने का उत्सव) हेतु ख्यात।",
		liveDarshanAvailable: false
	},
	{
		id: "muktinath-nepal",
		name: "Shri Muktinath Temple (Chumig Gyatsa)",
		nameHi: "श्री मुक्तिनाथ धाम, नेपाल",
		deity: "Lord Sri Murthi (Maha Vishnu) & Saligram Shila",
		deityHi: "भगवान श्री मुक्तिनारायण (शालिग्राम स्वरूप)",
		category: "vishnu",
		city: "Mustang",
		state: "Gandaki Province",
		country: "Nepal",
		region: "international",
		morningOpen: "06:00 AM",
		morningClose: "12:30 PM",
		eveningOpen: "02:00 PM",
		eveningClose: "07:00 PM",
		aartis: [
			{
				name: "Brahma Kund Snan & Dawn Darshan",
				nameHi: "ब्रह्म कुंड स्नान एवं प्रातः दर्शन",
				time: "06:00 AM – 07:30 AM",
				description: "Holy bath under the 108 sacred bull-faced water spouts (Mukti Dhara)."
			},
			{
				name: "Maha Vishnu Shringar & Bhog",
				nameHi: "विष्णु श्रृंगार एवं भोग",
				time: "11:00 AM – 12:00 PM",
				description: "Offerings of sacred Gandaki river Shaligrams and tulsi."
			},
			{
				name: "Sandhya Jwala Mai Deepam",
				nameHi: "ज्वाला माई संध्या दीप पूजा",
				time: "06:00 PM – 06:45 PM",
				description: "Evening prayers near the natural eternal blue flame fueled by natural gas."
			}
		],
		dressCode: "Warm woolen clothing essential due to high altitude (3,800m). Traditional clothes for holy bath under spouts.",
		dressCodeHi: "३,८०० मीटर की ऊंचाई के कारण गर्म ऊनी वस्त्र आवश्यक। १०८ जलधाराओं में स्नान हेतु पारंपरिक परिधान।",
		bestTimeToVisit: "March to May and September to November (clear Himalayan mountain views).",
		prasadam: "Sacred Gandaki river Shaligram stones, dry fruits, and holy Himalayan herbal water.",
		significance: "One of the 108 sacred Divya Desams (106th) and a revered pilgrimage site for both Hindus and Buddhists at 3,800 meters altitude. Taking a holy bath under the 108 bull-headed fountains is believed to grant instant Moksha (liberation).",
		significanceHi: "१०८ दिव्य देशमों में १०६वां पावन धाम। ३,८०० मीटर की ऊंचाई पर स्थित जहां १०८ गोमुख जलधाराएं प्रवाहित होती हैं। यहां स्नान से मोक्ष की प्राप्ति मानी जाती है।",
		liveDarshanAvailable: false
	},
	{
		id: "hinglaj-mata-pakistan",
		name: "Shri Hinglaj Mata Temple (Hinglaj Teerth)",
		nameHi: "श्री हिंगलाज माता मंदिर (नानी मंदिर), बलूचिस्तान",
		deity: "Goddess Hinglaj (Kottari Shakti / Mahishasuramardini)",
		deityHi: "मां हिंगलाज भवानी (कोट्टरी शक्तिपीठ)",
		category: "shaktipeeth",
		city: "Lasbela",
		state: "Balochistan",
		country: "Pakistan",
		region: "international",
		morningOpen: "06:00 AM",
		morningClose: "01:00 PM",
		eveningOpen: "03:00 PM",
		eveningClose: "08:00 PM",
		aartis: [
			{
				name: "Pratah Mangala Aarti",
				nameHi: "प्रातः मंगला आरती",
				time: "06:00 AM – 07:00 AM",
				description: "Early morning vermilion adoration inside the natural mountain cave."
			},
			{
				name: "Chandra Gup Mud Volcano Offering",
				nameHi: "चंद्रगूप ज्वालामुखी पूजा",
				time: "10:00 AM – 11:30 AM",
				description: "Traditional offering of coconuts and confession of sins at the mud volcano on the pilgrimage route."
			},
			{
				name: "Sandhya Maha Aarti",
				nameHi: "संध्या महाआरती",
				time: "07:00 PM – 08:00 PM",
				description: "Evening lamp lighting inside the sacred Hingol cavern."
			}
		],
		dressCode: "Modest traditional pilgrimage clothing. Sturdy walking shoes required for mountain terrain.",
		dressCodeHi: "पारंपरिक शालीन वस्त्र। पहाड़ी दुर्गम रास्ते हेतु मजबूत जूते आवश्यक।",
		bestTimeToVisit: "April during the four-day Hinglaj Yatra; Winter months (November to February).",
		prasadam: "Sacred red Chunri, sindoor (vermilion), coconuts, and misri (rock sugar).",
		significance: "Foremost of the 51 Shaktipeethas where the Brahmarandhra (crown of the head) of Goddess Sati fell. Located inside a cavern on the banks of Hingol River, revered by millions across the subcontinent.",
		significanceHi: "५१ महाशक्तिपीठों में सर्वोच्च। जहां देवी सती का ब्रह्मरंध्र (सिर का ऊपरी भाग) गिरा था। हिंगोल राष्ट्रीय उद्यान की प्राकृतिक गुफा में स्थित परम पावन तीर्थ।",
		liveDarshanAvailable: false
	},
	{
		id: "koneswaram-temple-sri-lanka",
		name: "Koneswaram Temple (Dakshina Kailasam)",
		nameHi: "श्री कोनेस्वरम मंदिर (दक्षिण कैलाश), त्रिंकोमाली",
		deity: "Lord Shiva (Kona-Eiswara / Konesar) & Mathumai Ambal",
		deityHi: "भगवान शिव (कोनेश्वरम / दक्षिण कैलासनाथ)",
		category: "shiva",
		city: "Trincomalee",
		state: "Eastern Province",
		country: "Sri Lanka",
		region: "international",
		morningOpen: "06:00 AM",
		morningClose: "01:00 PM",
		eveningOpen: "04:00 PM",
		eveningClose: "07:30 PM",
		aartis: [
			{
				name: "Kala Santhi Pooja",
				nameHi: "काल शान्ति पूजा",
				time: "06:30 AM – 07:15 AM",
				description: "Morning sea-breeze prayers overlooking the Indian Ocean."
			},
			{
				name: "Uchikala Pooja",
				nameHi: "उचिकल पूजा",
				time: "12:00 PM – 12:45 PM",
				description: "Midday abhishek with holy water and milk."
			},
			{
				name: "Sayaratchai Pooja & Sunset Aarti",
				nameHi: "सायारत्चई सूर्यास्त आरती",
				time: "06:30 PM – 07:15 PM",
				description: "Evening twilight worship from Swami Rock with ringing bells echoing over the ocean."
			}
		],
		dressCode: "Men must remove shirts to enter the sanctum; women must wear sarees or conservative dresses.",
		dressCodeHi: "पुरुषों को गर्भगृह में ऊपरी वस्त्र (शर्ट) उतारना अनिवार्य; महिलाओं हेतु साड़ी या शालीन परिधान।",
		bestTimeToVisit: "February to April; Maha Shivaratri celebrations and Ther Thiruvizha (chariot festival).",
		prasadam: "Vibhuti (sacred holy ash), Panchamrit, and coconut water.",
		significance: "Celebrated as \"Dakshina Kailasam\" (Mount Kailash of the South), one of the five ancient Pancha Ishwarams of Sri Lanka situated on Swami Rock cliff overlooking Trincomalee harbor. Mentioned in the Ramayana where Ravana worshipped Lord Shiva.",
		significanceHi: "दक्षिण कैलाश के नाम से विख्यात। श्रीलंका के पांच पवित्र ईश्वरालयों में प्रमुख। स्वामी रॉक चट्टान पर समुद्र के ऊपर स्थित, जहां लंकापति रावण ने भगवान शिव की तपस्या की थी।",
		liveDarshanAvailable: false
	},
	{
		id: "shiva-vishnu-temple-melbourne",
		name: "Shri Shiva Vishnu Temple, Victoria",
		nameHi: "श्री शिव विष्णु मंदिर, मेलबर्न",
		deity: "Lord Shiva & Lord Venkateswara (Vishnu)",
		deityHi: "देवाधिदेव शिव एवं भगवान वेंकटेश्वर (विष्णु)",
		category: "international",
		city: "Carrum Downs",
		state: "Victoria",
		country: "Australia",
		region: "international",
		morningOpen: "07:30 AM",
		morningClose: "12:00 PM",
		eveningOpen: "04:00 PM",
		eveningClose: "08:30 PM",
		aartis: [
			{
				name: "Morning Suprabhatam & Rudrabhishekam",
				nameHi: "सुप्रभातम् एवं रुद्राभिषेक",
				time: "08:00 AM – 09:30 AM",
				description: "Vedic morning chanting and abhishekam for both Shiva and Vishnu sanctums."
			},
			{
				name: "Maha Deeparadhana (Noon)",
				nameHi: "महा दीपाराधना",
				time: "11:45 AM – 12:00 PM",
				description: "Midday lamp offering in Dravidian architectural halls."
			},
			{
				name: "Sandhya Aarti & Sayana Seva",
				nameHi: "संध्या आरती एवं शयन सेवा",
				time: "07:30 PM – 08:30 PM",
				description: "Evening community prayer and bedtime lullaby."
			}
		],
		dressCode: "Modest traditional Indian or Western clothing. Footwear deposited at dedicated shoe pavilion.",
		dressCodeHi: "पारंपरिक अथवा शालीन परिधान। जूते मंडप में उतारना अनिवार्य।",
		bestTimeToVisit: "Year-round; Diwali, Maha Shivaratri, and Navratri attract large crowds from across Australia.",
		prasadam: "Laddu, Tamarind rice, Pongal, and panchamrit.",
		significance: "The premier and largest Hindu temple complex in Victoria, Australia. Built in classical Dravidian temple architecture with majestic Rajagopurams, uniquely harmonizing Shaivite and Vaishnavite traditions under one sanctuary.",
		significanceHi: "ऑस्ट्रेलिया (विक्टोरिया) का सबसे प्रमुख हिंदू मंदिर परिसर। द्रविड़ वास्तुशिल्प में निर्मित भव्य राजगोपुरम के साथ शिव एवं वैष्णव परंपरा का अद्भुत संगम।",
		liveDarshanAvailable: true
	}
];
// src/data/horoscopeLocalized.ts
var RASHI_LOCALIZED_PREDICTIONS = {
	mesha: {
		en: {
			general: "Surya Dev shines favorably on your ascendant. Dynamic energy drives successful project completions. Avoid hasty speech during afternoon financial discussions.",
			career: "Promotions, executive recognitions, and entrepreneurial expansions are well-aspected. A lucrative proposal from an old colleague could arrive.",
			love: "Harmony and shared joy with spouse. Unmarried natives might receive auspicious matrimonial overtures.",
			health: "Vigorous vitality; maintain hydration and balanced meals. Avoid late-night screen time.",
			weekly: "Strategic investments yield substantial gains. Mid-week brings favorable travel for professional growth.",
			luckyColor: "Crimson Red & Saffron Gold",
			luckyNumber: "9",
			luckyTime: "08:30 AM to 10:15 AM"
		},
		hi: {
			general: "सूर्य देव की शुभ दृष्टि से आज आपका आत्मविश्वास चरम पर रहेगा। रुके हुए राजकीय कार्य गति पकड़ेंगे। दोपहर में वाणी पर संयम रखें।",
			career: "कार्यक्षेत्र में पदोन्नति एवं अधिकारियों से प्रशंसा के प्रबल योग हैं। व्यापार में नए लाभदायक अनुबंध प्राप्त हो सकते हैं।",
			love: "दांपत्य जीवन में मधुरता रहेगी। जीवनसाथी का पूर्ण सहयोग मिलेगा। अविवाहितों के लिए विवाह के शुभ प्रस्ताव आ सकते हैं।",
			health: "ऊर्जा एवं स्फूर्ति बनी रहेगी। अत्यधिक तैलीय भोजन से बचें और सुबह ताजी हवा में टहलें।",
			weekly: "सप्ताह के मध्य में आर्थिक लाभ के योग हैं। पैतृक संपत्ति से जुड़े विवाद सुलझेंगे।",
			luckyColor: "लाल एवं केसरिया",
			luckyNumber: "९",
			luckyTime: "प्रातः ०८:३० से १०:१५"
		},
		mr: {
			general: "आजचा दिवस अत्यंत फलदायी राहील. आत्मविश्वासाने घेतलेले निर्णय यशस्वी ठरतील. आर्थिक व्यवहारात सावधगिरी बाळगा.",
			career: "नोकरीत बढती व व्यवसायात चांगला नफा मिळण्याचे योग आहेत. नवीन व्यावसायिक भागीदारी फायदेशीर ठरेल.",
			love: "कुटुंबात आनंदाचे वातावरण राहील. जोडीदारासोबत धार्मिक स्थळाला भेट देण्याचे योग आहेत.",
			health: "आरोग्य उत्तम राहील. नियमित व्यायाम आणि प्राणायाम चालू ठेवा.",
			weekly: "आर्थिक बाजू भक्कम होईल. आठवड्याच्या शेवटी प्रवास घडेल.",
			luckyColor: "लाल आणि केशरी",
			luckyNumber: "९",
			luckyTime: "सकाळी ०८:३० ते १०:१५"
		},
		gu: {
			general: "સૂર્યદેવની કૃપાથી આત્મવિશ્વાસ વધશે. અટકેલા કામો પૂરા થશે. નાણાકીય નિર્ણયો સમજી-વિચારીને લેવા.",
			career: "વેપારમાં સારો નફો થશે. નોકરીમાં પ્રમોશન અને ઉચ્ચ અધિકારીઓનો સાથ મળશે.",
			love: "દાંપત્ય જીવનમાં સુખ-શાંતિ રહેશે. પરિવાર સાથે ઉત્તમ સમય વિતાવશો.",
			health: "સ્વાસ્થ્ય સારું રહેશે. પૂરતો આરામ અને હળવો આહાર લેવો.",
			weekly: "આર્થિક દ્રષ્ટિએ આ સપ્તાહ ખૂબ લાભદાયી રહેશે.",
			luckyColor: "લાલ અને કેસરી",
			luckyNumber: "૯",
			luckyTime: "સવારે ૦૮:૩૦ થી ૧૦:૧૫"
		}
	},
	vrishabha: {
		en: {
			general: "Artistic pursuits and diplomatic negotiations proceed smoothly. Shukra Dev fosters domestic luxury and social goodwill.",
			career: "Creative presentations receive executive commendation. High-end retail and design professions see lucrative customer influx.",
			love: "A romantic evening strengthens marital bonding. A small affectionate gift brings delight.",
			health: "Mindful throat care recommended. Prefer warm fluids over chilled refreshments.",
			weekly: "Budgetary reallocation brings peace of mind. Auspicious family gathering brings relatives together.",
			luckyColor: "Pearl White & Emerald Green",
			luckyNumber: "6",
			luckyTime: "02:00 PM to 04:00 PM"
		},
		hi: {
			general: "शुक्र देव के प्रभाव से भौतिक सुख-साधनों में वृद्धि होगी। रचनात्मक कार्यों में सफलता मिलेगी। कला व संगीत की ओर रुझान रहेगा।",
			career: "कार्यक्षेत्र में आपकी कार्यकुशलता की सराहना होगी। रियल एस्टेट और आभूषण व्यापार से जुड़े जातकों को विशेष लाभ होगा।",
			love: "प्रेम संबंधों में प्रगाढ़ता आएगी। जीवनसाथी के साथ सामंजस्य बेहतरीन रहेगा। सायंकाल सुखद बीतेगा।",
			health: "गले और मौसम से होने वाले संक्रमण से सावधान रहें। गुनगुने जल का सेवन लाभकारी रहेगा।",
			weekly: "पारिवारिक मांगलिक कार्यों की रूपरेखा बनेगी। धन का आगमन निरंतर बना रहेगा।",
			luckyColor: "श्वेत (सफेद) एवं हरा",
			luckyNumber: "६",
			luckyTime: "दोपहर ०२:०० से ०४:००"
		},
		mr: {
			general: "शुक्राच्या शुभ प्रभावाने सुख-सुविधांमध्ये वाढ होईल. कला आणि सर्जनशील कामात यश लाभेल.",
			career: "नोकरीत सहकाऱ्यांचे सहकार्य लाभेल. व्यापारी वर्गाला आर्थिक प्राप्तीचे नवीन मार्ग मिळतील.",
			love: "पती-पत्नीमध्ये गोडवा वाढेल. कौटुंबिक सौख्य उत्तम लाभेल.",
			health: "घशाची काळजी घ्या, थंड पदार्थ खाणे टाळा.",
			weekly: "घरात आनंदी वातावरण राहील. जुने मित्र भेटतील.",
			luckyColor: "पांढरा आणि हिरवा",
			luckyNumber: "६",
			luckyTime: "दुपारी ०२:०० ते ०४:००"
		},
		gu: {
			general: "શુક્રદેવના પ્રભાવથી સુખ-સુવિધાઓમાં વધારો થશે. કલાત્મક ક્ષેત્રે જોડાયેલા લોકોને વિશેષ સફળતા મળશે.",
			career: "ધંધામાં રોકાણથી સારો લાભ થશે. નવી યોજનાઓ સફળ થશે.",
			love: "પારિવારિક જીવન ખુશહાલ રહેશે. જીવનસાથીનો પ્રેમ અને સહયોગ મળશે.",
			health: "ગળાની કાળજી લેવી, ગરમ પાણી પીવું હિતકારી રહેશે.",
			weekly: "ધનલાભના સારા અવસર મળશે. પારિવારિક શાંતિ જળવાઈ રહેશે.",
			luckyColor: "સફેદ અને લીલો",
			luckyNumber: "૬",
			luckyTime: "બપોરે ૦૨:૦૦ થી ૦૪:૦૦"
		}
	},
	mithuna: {
		en: {
			general: "Mercury provides intellectual sharpness. Fast-paced communications, IT research, and written dealings yield lucrative outcomes.",
			career: "Technical pitches, marketing campaigns, and contract agreements get signed without delays.",
			love: "Lighthearted conversations dissolve past misunderstandings. Enjoy intellectual camaraderie with your partner.",
			health: "Practice 15 minutes of Pranayama to calm restlessness and mental hyperactivity.",
			weekly: "Lucrative consulting avenues open. Excellent period for publishing and media specialists.",
			luckyColor: "Parrot Green & Canary Yellow",
			luckyNumber: "5",
			luckyTime: "11:15 AM to 01:00 PM"
		},
		hi: {
			general: "बुध ग्रह की शुभता से आपकी बौद्धिक क्षमता एवं निर्णय लेने की शक्ति प्रबल रहेगी। संवाद कौशल से जटिल कार्य सिद्ध होंगे।",
			career: "मीडिया, आईटी, वकालत और बैंकिंग से जुड़े जातकों के लिए दिन अत्यंत लाभकारी है। पदोन्नति की सूचना मिल सकती है।",
			love: "प्रेम जीवन में गलतफहमियां दूर होंगी। एक दूसरे के विचारों का सम्मान करने से रिश्ता मजबूत होगा।",
			health: "मानसिक तनाव से बचने के लिए ध्यान एवं प्राणायाम करें। पर्याप्त नींद लें।",
			weekly: "सप्ताह के उत्तरार्ध में महत्वपूर्ण अनुबंध पर हस्ताक्षर होंगे। विद्यार्थी वर्ग को शुभ परिणाम मिलेंगे।",
			luckyColor: "तोतिया हरा एवं पीला",
			luckyNumber: "५",
			luckyTime: "पूर्वाह्न ११:१५ से दोपहर ०१:००"
		},
		mr: {
			general: "बुद्धीचा योग्य वापर करून कठीण कामे सोपी कराल. संवाद कौशल्य फायदेशीर ठरेल.",
			career: "माहिती तंत्रज्ञान, बँकिंग व लेखन क्षेत्रातील व्यक्तींना विशेष मान-सन्मान लाभेल.",
			love: "नात्यातील गैरसमज दूर होतील. जोडीदाराशी मनमोकळा संवाद होईल.",
			health: "मानसिक शांततेसाठी योग आणि ध्यानधारणा करा.",
			weekly: "विद्यार्थ्यांना परीक्षेत चांगले यश मिळेल. धनप्राप्तीचे योग आहेत.",
			luckyColor: "हिरवा आणि पिवळा",
			luckyNumber: "५",
			luckyTime: "सकाळी ११:१५ ते दुपारी ०१:००"
		},
		gu: {
			general: "બુદ્ધિ અને વાણીના બળે મુશ્કેલ કાર્યો સરળ બનશે. વિદ્યાભ્યાસમાં પ્રગતિ થશે.",
			career: "આઈટી, માર્કેટિંગ અને લેખન ક્ષેત્રે ઉત્તમ તકો પ્રાપ્ત થશે.",
			love: "દાંપત્યજીવનમાં નિકટતા વધશે. જૂની ગેરસમજો દૂર થશે.",
			health: "માનસિક તણાવ ઓછો કરવા ધ્યાન કરવું હિતાવહ છે.",
			weekly: "સપ્તાહ દરમિયાન આર્થિક સ્થિતિમાં સુધારો જોવા મળશે.",
			luckyColor: "લીલો અને પીળો",
			luckyNumber: "૫",
			luckyTime: "સવારે ૧૧:૧૫ થી બપોરે ૦૧:૦૦"
		}
	},
	karka: {
		en: {
			general: "Intuitive awareness is peaked under Chandra Dev. Inner serenity and focus on domestic harmony bring contentment.",
			career: "Collaborative projects succeed. Real estate, hospitality, and education professionals enjoy productive developments.",
			love: "Deep emotional warmth enriches home life. Quality time spent with elders brings spiritual merit.",
			health: "Pay attention to dietary routine. Prefer freshly cooked sattvic meals.",
			weekly: "Auspicious news regarding property or children’s admissions lifts your spirits.",
			luckyColor: "Silver White & Ocean Blue",
			luckyNumber: "2",
			luckyTime: "06:00 PM to 07:30 PM"
		},
		hi: {
			general: "चन्द्र देव के आशीर्वाद से मन प्रसन्न एवं शांत रहेगा। माता के स्वास्थ्य में सुधार होगा। घर में मांगलिक चर्चा होगी।",
			career: "शिक्षा, चिकित्सा और खाद्य व्यापार से जुड़े लोगों को अच्छा मुनाफा होगा। वरिष्ठ सहयोगियों का मार्गदर्शन मिलेगा।",
			love: "दाम्पत्य जीवन में भावनात्मक लगाव बढ़ेगा। परिवार के साथ सुखद समय व्यतीत करने का अवसर मिलेगा।",
			health: "पाचन तंत्र का ध्यान रखें। ताजा व सुपाच्य भोजन ग्रहण करें। जल का अधिक सेवन करें।",
			weekly: "भूमि-भवन की खरीद-फरोख्त से लाभ संभव है। संतान पक्ष से शुभ समाचार प्राप्त होगा।",
			luckyColor: "चांदी सा श्वेत एवं आसमानी",
			luckyNumber: "२",
			luckyTime: "सायं ०६:०० से ०७:३०"
		},
		mr: {
			general: "चंद्रदेवाच्या कृपेने मन शांत राहील. आईचे सहकार्य व आशीर्वाद लाभेल. घरातील वातावरण प्रसन्न राहील.",
			career: "नोकरीत समाधानकारक प्रगती होईल. नवीन योजनांवर काम सुरू करू शकता.",
			love: "कुटुंबात जिव्हाळा वाढेल. जोडीदारासोबतचे संबंध अधिक दृढ होतील.",
			health: "पचनसंस्थेची काळजी घ्या. भरपूर पाणी प्या.",
			weekly: "घर किंवा वाहन खरेदीचे योग जुळून येतील. धनलाभाची शक्यता.",
			luckyColor: "पांढरा आणि निळा",
			luckyNumber: "२",
			luckyTime: "संध्याकाळी ०६:०० ते ०७:३०"
		},
		gu: {
			general: "ચંદ્રદેવની કૃપાથી મન પ્રસન્ન રહેશે. માતાના આશીર્વાદથી કાર્યોમાં સફળતા મળશે.",
			career: "વેપારમાં સ્થિરતા અને પ્રગતિ જણાશે. નોકરીમાં માન-સન્માન વધશે.",
			love: "પારિવારિક જીવનમાં સુખ-શાંતિ રહેશે. સ્નેહીજનો સાથે મુલાકાત થશે.",
			health: "પાચન સંબંધિત તકેદારી રાખવી. સાત્વિક આહાર લેવો.",
			weekly: "સંતાન તરફથી ખુશખબર મળશે. આર્થિક લાભ થશે.",
			luckyColor: "સફેદ અને વાદળી",
			luckyNumber: "૨",
			luckyTime: "સાંજે ૦૬:૦૦ થી ૦૭:૩૦"
		}
	},
	simha: {
		en: {
			general: "Surya Dev endows majestic executive charisma. Leadership decisions receive prompt approval and social prestige.",
			career: "Government-related approvals and managerial promotions manifest effortlessly. Outstanding day for enterprise leaders.",
			love: "Warmth and generosity win your loved one's admiration. Express sincere appreciation without ego.",
			health: "Vitality remains high; incorporate cardiovascular exercise and morning surya namaskar.",
			weekly: "Prestigious public recognition and lucrative expansion of authority mark this productive week.",
			luckyColor: "Royal Gold & Deep Orange",
			luckyNumber: "1",
			luckyTime: "07:30 AM to 09:30 AM"
		},
		hi: {
			general: "सूर्य देव की अनुकंपा से आपका तेज व पराक्रम बढ़ेगा। समाज में प्रतिष्ठा एवं मान-सम्मान में वृद्धि होगी।",
			career: "प्रशासनिक व उच्च पदों पर कार्यरत जातकों के लिए अत्यंत शुभ दिन है। उच्चाधिकारी आपके निर्णयों की सराहना करेंगे।",
			love: "दाम्पत्य जीवन में अहंकार से बचें। जीवनसाथी के प्रति विनम्रता रखने से संबंध और प्रगाढ़ होंगे।",
			health: "ऊर्जावान महसूस करेंगे। नित्य प्रातः सूर्य नमस्कार एवं सूर्य को जल अर्पित करना अत्यंत फलदायी रहेगा।",
			weekly: "सरकारी कार्यों में विजय प्राप्त होगी। व्यापार में बड़ा आर्थिक लाभ होने की संभावना है।",
			luckyColor: "सुनहरा एवं गहरा नारंगी",
			luckyNumber: "१",
			luckyTime: "प्रातः ०७:३० से ०९:३०"
		},
		mr: {
			general: "सूर्यदेवाच्या आशीर्वादाने समाजात प्रतिष्ठा वाढेल. नेतृत्व गुणांना योग्य वाव मिळेल.",
			career: "प्रशासकीय नोकरीत यश लाभेल. वरिष्ठ अधिकाऱ्यांची मर्जी राहील.",
			love: "जोडीदाराशी प्रेमाने वागा. अहंकार टाळल्यास वैवाहिक जीवन अधिक सुखकर होईल.",
			health: "आरोग्य उत्तम राहील. रोज सकाळी सूर्य नमस्कार करा.",
			weekly: "सरकारी कामातील अडचणी दूर होतील. व्यवसायात मोठा फायदा होईल.",
			luckyColor: "सोनेरी आणि नारंगी",
			luckyNumber: "१",
			luckyTime: "सकाळी ०७:३० ते ०९:३०"
		},
		gu: {
			general: "સૂર્યદેવના પ્રભાવથી સમાજમાં મોભો અને પ્રતિષ્ઠા વધશે. મહત્વના નિર્ણયો સફળ થશે.",
			career: "ઉચ્ચ અધિકારીઓ તરફથી સહયોગ મળશે. સરકારી કામોમાં સફળતા મળશે.",
			love: "દાંપત્ય જીવનમાં મધુરતા જળવાઈ રહેશે. જીવનસાથી સાથે સારો તાલમેલ રહેશે.",
			health: "શરીરમાં તાજગી રહેશે. સવારે સૂર્ય નમસ્કાર કરવાથી લાભ થશે.",
			weekly: "વેપારમાં નવી ઊંચાઈઓ હાંસલ કરશો. આવકના નવા સ્ત્રોત ખુલશે.",
			luckyColor: "સોનેરી અને કેસરી",
			luckyNumber: "૧",
			luckyTime: "સવારે ૦૭:૩० થી ૦૯:૩૦"
		}
	},
	kanya: {
		en: {
			general: "Analytical precision ensures flawlessness in complex accounts, audits, and scientific documentation.",
			career: "Detailed planning clears professional logjams. Audit reports and technical code receive peer acclaim.",
			love: "Practical gestures of daily care and dependability bring reassurance to your partner.",
			health: "Do not skip breakfast. Include seasonal fruits and hydration throughout your working hours.",
			weekly: "Systematic organization clears past pending issues. A lucrative consulting opportunity emerges.",
			luckyColor: "Olive Green & Cream",
			luckyNumber: "5",
			luckyTime: "03:30 PM to 05:00 PM"
		},
		hi: {
			general: "बुध ग्रह के प्रभाव से तर्कशक्ति एवं विश्लेषणात्मक क्षमता प्रखर रहेगी। वित्तीय हिसाब-किताब में सतर्कता से लाभ होगा।",
			career: "लेखांकन, अनुसंधान, सॉफ्टवेयर एवं बैंकिंग क्षेत्र के जातकों को विशेष सफलता मिलेगी। नए प्रोजेक्ट्स की जिम्मेदारी मिलेगी।",
			love: "रिश्तों में व्यावहारिक समझदारी से शांति बनी रहेगी। जीवनसाथी का हर कदम पर साथ मिलेगा।",
			health: "नियमित खानपान का ध्यान रखें। अत्यधिक भागदौड़ से थकान संभव है, पर्याप्त विश्राम करें।",
			weekly: "ऋण मुक्ति के मार्ग खुलेंगे। पुराना अटका हुआ धन वापस मिलने के योग हैं।",
			luckyColor: "हल्का हरा एवं क्रीम",
			luckyNumber: "५",
			luckyTime: "अपराह्न ०३:३० से ०५:००"
		},
		mr: {
			general: "बुद्धिमत्ता आणि कार्यक्षमतेच्या बळावर अवघड कामे यशस्वीपणे पूर्ण कराल.",
			career: "हिशोब, संशोधन व बँक कर्मचाऱ्यांसाठी आजचा दिवस अतिशय फायदेशीर ठरेल.",
			love: "कुटुंबात समजूतदारपणा दाखवा. जोडीदाराशी संवाद वाढवा.",
			health: "आहारावर नियंत्रण ठेवा. वेळेवर जेवण घेणे गरजेचे आहे.",
			weekly: "आर्थिक नियोजनात यश येईल. रखडलेली कामे मार्गी लागतील.",
			luckyColor: "हिरवा आणि फिकट पिवळा",
			luckyNumber: "५",
			luckyTime: "दुपारी ०३:३० ते ०५:००"
		},
		gu: {
			general: "તમારી કાર્યકુશળતાથી સૌ કોઈ પ્રભાવિત થશે. નાણાકીય આયોજન સફળ રહેશે.",
			career: "સંશોધન અને એકાઉન્ટ્સ ક્ષેત્રે નવી જવાબદારીઓ મળશે.",
			love: "જીવનસાથી સાથે સંબંધોમાં સુધારો થશે. પરસ્પર વિશ્વાસ વધશે.",
			health: "ખાવા-પીવામાં સંયમ રાખવો. સમયસર ભોજન લેવું.",
			weekly: "અટકેલા નાણાં પરત મળશે. નવી તકો પ્રાપ્ત થશે.",
			luckyColor: "લીલો અને બદામી",
			luckyNumber: "૫",
			luckyTime: "બપોરે ૦૩:૩૦ થી ૦૫:૦૦"
		}
	},
	tula: {
		en: {
			general: "Equilibrium and diplomacy resolve complex negotiations. Shukra Dev blesses you with social grace and charm.",
			career: "Legal agreements, design ventures, and client pitches conclude with mutual satisfaction.",
			love: "Romance blossoms. Unmarried natives might receive auspicious matrimonial overtures.",
			health: "Maintain posture awareness during long desk sessions. Gentle stretches will revitalize you.",
			weekly: "Strategic partnerships flourish. Investments in aesthetic enhancements prove satisfying.",
			luckyColor: "Sky Blue & Rose Pink",
			luckyNumber: "6",
			luckyTime: "10:00 AM to 12:00 PM"
		},
		hi: {
			general: "शुक्र देव के अनुग्रह से व्यक्तित्व में आकर्षण बढ़ेगा। कला, संगीत और सौंदर्य के प्रति रुझान बढ़ेगा। न्यायप्रिय निर्णय लेंगे।",
			career: "कानूनी मामलों में विजय मिलेगी। साझेदारी के व्यापार में अभूतपूर्व लाभ होगा। नए ग्राहक जुड़ेंगे।",
			love: "दाम्पत्य जीवन में प्रेम और सामंजस्य बढ़ेगा। अविवाहितों के लिए शुभ विवाह प्रस्ताव आ सकते हैं।",
			health: "रीढ़ की हड्डी और कमर के दर्द से बचाव हेतु सही मुद्रा में बैठें। हल्के व्यायाम करें।",
			weekly: "साझेदारी के कार्यों में बड़ा आर्थिक मुनाफा होगा। सामाजिक दायरा बढ़ेगा।",
			luckyColor: "आसमानी एवं गुलाबी",
			luckyNumber: "६",
			luckyTime: "प्रातः १०:०० से दोपहर १२:००"
		},
		mr: {
			general: "व्यक्तिमत्त्व प्रभावी राहील. वादविवाद मिटवून सामंजस्याने मार्ग काढण्यात यशस्वी व्हाल.",
			career: "भागीदारीच्या व्यवसायात चांगला लाभ होईल. नवीन करारांवर स्वाक्षरी होईल.",
			love: "प्रेमसंबंधांना नवी दिशा मिळेल. वैवाहिक सौख्य लाभेल.",
			health: "पाठीचे व्यायाम करा. जास्त वेळ एकाच जागी बसणे टाळा.",
			weekly: "सामाजिक कार्यात मान-सन्मान वाढेल. नवीन गुंतवणूक फायदेशीर ठरेल.",
			luckyColor: "आकाशी आणि गुलाबी",
			luckyNumber: "६",
			luckyTime: "सकाळी १०:०० ते दुपारी १२:००"
		},
		gu: {
			general: "સંતુલિત વ્યવહારથી મુશ્કેલ પરિસ્થિતિ પર કાબૂ મેળવશો. સામાજિક સ્નેહ વધશે.",
			career: "ભાગીદારીમાં સારો નફો મળશે. કાયદાકીય બાબતોમાં સફળતા મળશે.",
			love: "દાંપત્ય જીવનમાં રોમાન્સ અને પ્રેમ વધશે. લગ્નોત્સુક યુવાનો માટે સારા સંબંધ આવશે.",
			health: "નિયમિત કસરત કરવી. પીઠનો દુખાવો ન થાય તેની કાળજી રાખવી.",
			weekly: "વેપારમાં ભાગીદારીથી મોટો લાભ થશે. શુભ પ્રસંગોનું આયોજન થશે.",
			luckyColor: "આકાશી અને ગુલાબી",
			luckyNumber: "૬",
			luckyTime: "સવારે ૧૦:૦૦ થી બપોરે ૧૨:૦૦"
		}
	},
	vrishchika: {
		en: {
			general: "Mars and Ketu empower intense willpower and deep research breakthroughs. Hidden facts come to light.",
			career: "Investigation, analytics, and engineering projects achieve decisive breakthroughs. Competing opposition is neutralized.",
			love: "Deep emotional honesty strengthens trust. Share your inner feelings openly with your partner.",
			health: "Avoid overly spicy foods to protect digestive equilibrium. Practice hydration.",
			weekly: "Decisive victory in pending disputes. Strategic financial assets yield capital gains.",
			luckyColor: "Maroon & Deep Red",
			luckyNumber: "9",
			luckyTime: "01:30 PM to 03:30 PM"
		},
		hi: {
			general: "मंगल देव के प्रभाव से अदम्य साहस एवं ऊर्जा का संचार होगा। गूढ़ विद्याओं एवं शोध कार्यों में सफलता मिलेगी। विरोधी परास्त होंगे।",
			career: "इंजीनियरिंग, रक्षा, पुलिस व अनुसंधान से जुड़े लोगों के लिए दिन शानदार रहेगा। पद-प्रतिष्ठा में वृद्धि होगी।",
			love: "पारस्परिक विश्वास बढ़ेगा। जीवनसाथी के साथ गुप्त बातों को साझा करने से मन हल्का होगा।",
			health: "पेट व पाचन का विशेष ध्यान रखें। अत्यधिक मिर्च-मसालेदार भोजन से परहेज करें।",
			weekly: "शत्रुओं पर विजय प्राप्त होगी। पुराने कर्जों से मुक्ति मिलने के आसार हैं।",
			luckyColor: "मैरून एवं गहरा लाल",
			luckyNumber: "९",
			luckyTime: "दोपहर ०१:३० से ०३:३०"
		},
		mr: {
			general: "साहस आणि आत्मविश्वास वाढेल. आव्हानांना धैर्याने सामोरे जाल. गूढ विषयांची आवड निर्माण होईल.",
			career: "कठीण कामांमध्ये यश संपादन कराल. नोकरीत प्रभाव वाढेल.",
			love: "जोडीदारावर विश्वास ठेवा. कौटुंबिक सौख्य चांगले लाभेल.",
			health: "पोटाच्या तक्रारींकडे दुर्लक्ष करू नका. सात्त्विक आहार घ्या.",
			weekly: "कोर्ट-कचेरीच्या कामात यश मिळेल. जुने कर्ज फेडता येईल.",
			luckyColor: "तांबडा आणि लाल",
			luckyNumber: "९",
			luckyTime: "दुपारी ०१:३० ते ०३:३०"
		},
		gu: {
			general: "મંગળદેવના પ્રભાવથી સાહસ અને ઉત્સાહમાં વધારો થશે. સંશોધન કાર્યોમાં સફળતા મળશે.",
			career: "વિરોધીઓ પરાસ્ત થશે. કાર્યક્ષેત્રે તમારી મહેનત રંગ લાવશે.",
			love: "જીવનસાથી સાથે પારદર્શક સંબંધ રાખવો. વિશ્વાસમાં વધારો થશે.",
			health: "મસાલેદાર ખોરાકથી દૂર રહેવું. સ્વાસ્થ્યનું ધ્યાન રાખવું.",
			weekly: "કાનૂની વિવાદોમાં જીત થશે. આર્થિક લાભના અવસર મળશે.",
			luckyColor: "મેરૂન અને લાલ",
			luckyNumber: "૯",
			luckyTime: "બપોરે ૦૧:૩૦ થી ૦૩:૩૦"
		}
	},
	dhanu: {
		en: {
			general: "Brihaspati Dev blesses your spiritual wisdom and philosophical optimism. Higher learning and teaching succeed.",
			career: "Educational expansions, publishing breakthroughs, and mentorship roles bring high prestige.",
			love: "Joyful philosophical conversations with your partner. Travel planning for pilgrimage brings mutual cheer.",
			health: "Liver vitality requires mindful dining. Avoid rich, sugary sweets.",
			weekly: "Auspicious spiritual merits accumulate. Long-distance pilgrimage or study abroad journey manifests.",
			luckyColor: "Bright Saffron & Turmeric Yellow",
			luckyNumber: "3",
			luckyTime: "09:00 AM to 11:00 AM"
		},
		hi: {
			general: "देवगुरु बृहस्पति की कृपा से ज्ञान, बुद्धि एवं विवेक में वृद्धि होगी। धार्मिक यात्रा के योग बनेंगे। गुरुजनों का आशीर्वाद मिलेगा।",
			career: "शिक्षा, अध्यापन, कानून और परामर्श से जुड़े जातकों को विशेष सम्मान प्राप्त होगा। नई उपलब्धियां जुड़ेंगी।",
			love: "परिवार में मांगलिक वातावरण रहेगा। जीवनसाथी के साथ तीर्थाटन या धार्मिक यात्रा की योजना बनेगी।",
			health: "स्वास्थ्य उत्तम रहेगा। मीठे व भारी भोजन पर नियंत्रण रखें।",
			weekly: "धार्मिक एवं आध्यात्मिक कार्यों में मन लगेगा। विदेश या दूरस्थ यात्रा के योग बनेंगे।",
			luckyColor: "हल्दी पीला एवं केसरिया",
			luckyNumber: "३",
			luckyTime: "प्रातः ०९:०० से ११:००"
		},
		mr: {
			general: "गुरुदेवांच्या आशीर्वादाने ज्ञानात भर पडेल. अध्यात्मिक कार्यात रस वाटेल. वरिष्ठांचे मार्गदर्शन लाभेल.",
			career: "शिक्षण, सल्लागार व कायदा क्षेत्रातील लोकांना मोठे यश लाभेल.",
			love: "कुटुंबात आनंदी व धार्मिक वातावरण राहील. तीर्थयात्रेचे योग येतील.",
			health: "यकृत आणि पोटाची काळजी घ्या. गोड पदार्थ कमी खा.",
			weekly: "प्रवासातून लाभ होईल. भाग्याची उत्तम साथ लाभेल.",
			luckyColor: "पिवळा आणि केशरी",
			luckyNumber: "३",
			luckyTime: "सकाळी ०९:०० ते ११:००"
		},
		gu: {
			general: "ગુરુદેવની કૃપાથી જ્ઞાન અને બુદ્ધિનો વિકાસ થશે. ધાર્મિક યાત્રાના યોગ બનશે.",
			career: "શિક્ષણ અને કન્સલ્ટિંગ ક્ષેત્રે જોડાયેલા લોકોને મોટો ફાયદો થશે.",
			love: "પરિવારમાં માંગલિક કાર્યોનું આયોજન થશે. જીવનસાથીનો સહયોગ મળશે.",
			health: "સ્વાસ્થ્ય સારું રહેશે. વધુ પડતી મીઠાઈ ખાવાનું ટાળવું.",
			weekly: "ધાર્મિક કાર્યોમાં રુચિ વધશે. લાંબા પ્રવાસથી લાભ થશે.",
			luckyColor: "પીળો અને કેસરી",
			luckyNumber: "૩",
			luckyTime: "સવારે ૦૯:૦૦ થી ૧૧:૦૦"
		}
	},
	makara: {
		en: {
			general: "Shani Dev reinforces discipline, patience, and meticulous organization. Long-term goals progress steadily.",
			career: "Industry operations, civil infrastructure, and corporate administration proceed reliably without error.",
			love: "Quiet, dependable commitment reassures your family. Practical domestic support cements marital harmony.",
			health: "Knee and joint flexibility exercises recommended. Keep warm during morning hours.",
			weekly: "Professional stability solidifies. Hard work done over past months begins bearing tangible returns.",
			luckyColor: "Navy Blue & Steel Grey",
			luckyNumber: "8",
			luckyTime: "04:15 PM to 06:00 PM"
		},
		hi: {
			general: "शनि देव के प्रभाव से कर्मठता और धैर्य में वृद्धि होगी। कठिन परिश्रम का सुखद परिणाम प्राप्त होगा। व्यर्थ की चिंताओं से बचें।",
			career: "उद्योग, विनिर्माण, खनिज एवं प्रबंधन से जुड़े जातकों को कार्यक्षेत्र में स्थायित्व व उन्नति मिलेगी।",
			love: "दाम्पत्य जीवन में गंभीरता एवं एक-दूसरे के प्रति समर्पण बढ़ेगा। पारिवारिक उत्तरदायित्वों को भली-भांति निभाएंगे।",
			health: "घुटनों व जोड़ों में दर्द से बचाव के लिए नियमित व्यायाम करें। पर्याप्त धूप लें।",
			weekly: "कार्यक्षेत्र में स्थिरता आएगी। विगत महीनों की गई मेहनत का मीठा फल मिलेगा।",
			luckyColor: "गहरा नीला एवं स्लेटी",
			luckyNumber: "८",
			luckyTime: "अपराह्न ०४:१५ से सायं ०६:००"
		},
		mr: {
			general: "शनिदेवाच्या कृपेने कष्टाचे चीज होईल. संयम आणि चिकाटीने केलेली कामे यशस्वी ठरतील.",
			career: "कारखाना, बांधकाम व प्रशासकीय सेवेतील लोकांना पदोन्नतीचे योग आहेत.",
			love: "कुटुंबाप्रती कर्तव्ये चोख पार पाडाल. जोडीदाराशी संबंध दृढ राहतील.",
			health: "सांधेदुखीपासून सावध राहा. नियमित चालण्याचा व्यायाम करा.",
			weekly: "आर्थिक स्थिरता लाभेल. दीर्घकालीन योजनांना गती मिळेल.",
			luckyColor: "निळा आणि राखाडी",
			luckyNumber: "८",
			luckyTime: "दुपारी ०४:१५ ते संध्याकाळी ०६:००"
		},
		gu: {
			general: "શનિદેવના પ્રભાવથી ધીરજ અને પરિશ્રમનું ઉત્તમ પરિણામ મળશે. માનસિક મજબૂતી રહેશે.",
			career: "ઉદ્યોગ અને વહીવટ સાથે સંકળાયેલા લોકોને નવી તકો મળશે.",
			love: "પારિવારિક જવાબદારીઓ સારી રીતે નિભાવશો. દાંપત્યજીવન સુખમય રહેશે.",
			health: "સાંધાના દુખાવાની કાળજી લેવી. હળવી કસરત કરવી.",
			weekly: "કાર્યક્ષેત્રે સ્થિરતા આવશે. આર્થિક લાભની નવી તકો મળશે.",
			luckyColor: "વાદળી અને રાખોડી",
			luckyNumber: "૮",
			luckyTime: "બપોરે ૦૪:૧૫ થી સાંજે ૦૬:૦૦"
		}
	},
	kumbha: {
		en: {
			general: "Innovative visions and humanitarian pursuits dominate your mindset. Community connections open surprising doors.",
			career: "Technological innovations, social media campaigns, and collaborative research receive wide commendation.",
			love: "Celebrate uniqueness in your relationship. Intellectual companionship and shared dreams bring joy.",
			health: "Calf muscles and circulatory wellness require hydration and light stretching.",
			weekly: "Unexpected windfall or sudden financial resolution of a lingering issue brings relief.",
			luckyColor: "Electric Cyan & Indigo",
			luckyNumber: "8",
			luckyTime: "01:00 PM to 02:45 PM"
		},
		hi: {
			general: "शनि व राहु के सम्मिलित प्रभाव से नए विचार व योजनाएं मन में आएंगी। सामाजिक कार्यों में सहभागिता बढ़ेगी। मित्रों का साथ मिलेगा।",
			career: "विज्ञान, तकनीकी, अनुसंधान व डिजिटल मीडिया से जुड़े लोगों को बड़ी सफलता हाथ लगेगी। नई परियोजना शुरू हो सकती है।",
			love: "प्रेम संबंधों में नयापन आएगा। जीवनसाथी के साथ भविष्य की योजनाओं पर सकारात्मक विमर्श होगा।",
			health: "पैरों और पिंडलियों में खिंचाव से बचें। पर्याप्त पानी पिएं एवं नियमित टहलें।",
			weekly: "आकस्मिक धन लाभ के योग हैं। सामाजिक संस्थाओं से सम्मान प्राप्त होगा।",
			luckyColor: "नीला एवं आसमानी",
			luckyNumber: "८",
			luckyTime: "दोपहर ०१:०० से ०२:४५"
		},
		mr: {
			general: "नवे विचार आणि तंत्रज्ञानाचा चांगला उपयोग कराल. मित्रपरिवाराचे उत्तम सहकार्य लाभेल.",
			career: "संशोधन, संगणक व सामाजिक क्षेत्रातील लोकांना मोठे यश मिळेल.",
			love: "नात्यात मोकळेपणा आणि विश्वास राहील. जीवनसाथी सोबत आनंदात वेळ जाईल.",
			health: "पायांची काळजी घ्या. भरपूर पाणी प्या आणि ताजी हवा घ्या.",
			weekly: "अचानक धनलाभाची शक्यता आहे. मित्रांचे सहकार्य लाभेल.",
			luckyColor: "जांभळा आणि निळा",
			luckyNumber: "८",
			luckyTime: "दुपारी ०१:०० ते ०२:४५"
		},
		gu: {
			general: "નવા વિચારો અને આધુનિક પદ્ધતિઓથી કામ કરશો. મિત્રોનો સંપૂર્ણ સાથ મળશે.",
			career: "ટેકનોલોજી અને ડિજિટલ ક્ષેત્રે અભૂતપૂર્વ સફળતા પ્રાપ્ત થશે.",
			love: "પ્રેમ સંબંધોમાં મધુરતા રહેશે. જીવનસાથી સાથે સારો સમય વીતશે.",
			health: "શરીરમાં પાણીની માત્રા જાળવવી. ચાલવાની ટેવ રાખવી.",
			weekly: "અચાનક આર્થિક લાભ થશે. સમાજમાં સન્માન વધશે.",
			luckyColor: "વાદળી અને જાંબલી",
			luckyNumber: "૮",
			luckyTime: "બપોરે ૦૧:૦૦ થી ૦૨:૪૫"
		}
	},
	meena: {
		en: {
			general: "Brihaspati Dev awakens profound compassionate intuition and spiritual bliss. Meditation yields transcendent clarity.",
			career: "Healing arts, creative music, spiritual counseling, and philanthropic ventures thrive with public blessings.",
			love: "Deep soulmate bonding. Unspoken mutual understanding brings profound comfort to both partners.",
			health: "Foot care and grounding exercises beneficial. Keep sleep hours tranquil and serene.",
			weekly: "Auspicious spiritual growth, charity merits, and blessings from saints enhance your destiny.",
			luckyColor: "Sea Green & Golden Saffron",
			luckyNumber: "3",
			luckyTime: "07:00 AM to 08:45 AM"
		},
		hi: {
			general: "देवगुरु बृहस्पति की अनुकंपा से आध्यात्मिक शांति एवं आत्मिक संतोष की अनुभूति होगी। दान-पुण्य के कार्यों में रुचि बढ़ेगी।",
			career: "कला, संगीत, अध्यात्म, चिकित्सा एवं परामर्श से जुड़े लोगों के लिए दिन अत्यंत मंगलकारी रहेगा।",
			love: "दांपत्य जीवन में असीम प्रेम और समर्पण रहेगा। एक-दूसरे की भावनाओं का आदर करेंगे।",
			health: "मानसिक शांति बनी रहेगी। पैरों की देखभाल करें और शांत वातावरण में गहरी नींद लें।",
			weekly: "तीर्थ यात्रा के शुभ योग बनेंगे। संतों-महात्माओं का सानिध्य प्राप्त होगा।",
			luckyColor: "केसरिया पीला एवं समुद्री हरा",
			luckyNumber: "३",
			luckyTime: "प्रातः ०७:०० से ०८:४५"
		},
		mr: {
			general: "गुरुदेवांच्या आशीर्वादाने मानसिक शांतता लाभेल. धार्मिक व परोपकारी कामात मन रमेल.",
			career: "वैद्यकीय, कला व समुपदेशन क्षेत्रातील व्यक्तींना खूप चांगले यश मिळेल.",
			love: "नात्यात समजूतदारपणा आणि गाढ प्रेम राहील. संसार सुखाचा होईल.",
			health: "आरोग्य उत्तम राहील. शांत झोप आणि ध्यानाचा सराव करा.",
			weekly: "तीर्थाटनाचे योग येतील. पुण्यकार्यात सहभाग वाढेल.",
			luckyColor: "पिवळा आणि फिकट हिरवा",
			luckyNumber: "३",
			luckyTime: "सकाळी ०७:०० ते ०८:४५"
		},
		gu: {
			general: "ગુરુદેવની કૃપાથી આધ્યાત્મિક શાંતિ મળશે. દાન-પુણ્યના કાર્યોમાં રુચિ વધશે.",
			career: "કલા, સંગીત અને ચિકિત્સા ક્ષેત્રે ઉત્તમ સિદ્ધિઓ પ્રાપ્ત થશે.",
			love: "જીવનસાથી સાથે આત્મીયતા વધશે. પારિવારિક શાંતિ રહેશે.",
			health: "સ્વાસ્થ્ય ઉત્તમ રહેશે. પૂરતી ઊંઘ અને ધ્યાન કરવું.",
			weekly: "તીર્થયાત્રાના શુભ યોગ બનશે. સંતોના આશીર્વાદ પ્રાપ્ત થશે.",
			luckyColor: "કેસરી અને લીલો",
			luckyNumber: "૩",
			luckyTime: "સવારે ૦૭:૦૦ થી ૦૮:૪૫"
		}
	}
};
function getLocalizedRashiPrediction(rashiId, lang, fallbackPrediction) {
	const rashiEntry = RASHI_LOCALIZED_PREDICTIONS[rashiId];
	if (rashiEntry) {
		if (rashiEntry[lang]) return rashiEntry[lang];
		if (lang === "hi" && rashiEntry.hi) return rashiEntry.hi;
		if (rashiEntry.en) return rashiEntry.en;
	}
	return {
		general: fallbackPrediction?.general || "",
		career: fallbackPrediction?.career || "",
		love: fallbackPrediction?.love || "",
		health: fallbackPrediction?.health || "",
		weekly: fallbackPrediction?.weekly || "Favorable transits support progress.",
		luckyColor: fallbackPrediction?.luckyColor || "Gold",
		luckyNumber: fallbackPrediction?.luckyNumber || "7",
		luckyTime: fallbackPrediction?.luckyTime || "10:00 AM"
	};
}
function getLocalizedHoroscope(rashiId, lang) {
	const pred = getLocalizedRashiPrediction(rashiId, lang);
	if (!pred) return null;
	return {
		prediction: pred.general,
		career: pred.career,
		love: pred.love,
		health: pred.health
	};
}
// src/data/vratEngine.ts
var MONTHLY_VRATS_2027 = [
	{
		id: "pausha-putrada-ekadashi-2027",
		name: "Pausha Putrada Ekadashi",
		nameHi: "पौष पुत्रदा एकादशी",
		nameRegional: {
			mr: "पौष पुत्रदा एकादशी",
			gu: "પોષ પુત્રદા એકાદશી",
			te: "పుత్రదా ఏకాదశి"
		},
		category: "ekadashi",
		monthIndex: 0,
		gregorianDate: "2027-01-18",
		dayOfWeek: "Monday",
		tithiText: "Pausha Shukla Ekadashi",
		paksha: "Shukla",
		deity: "Bhagwan Vishnu / Narayana",
		fastingType: "Phalahar (Fruits & Milk)",
		paranaTime: "07:15 AM to 09:22 AM (Jan 19)",
		scripturalReference: "Bhavishya Purana (Dialogue between Lord Krishna and King Yudhishthira)",
		significance: "Grants offspring, family lineage longevity, and washes away accumulated ancestral sins. Devotees seeking auspicious children observe this sacred vrat with steadfast devotion.",
		sankalpaMantra: {
			sanskrit: "मम सर्वपापक्षयपूर्वकं पुत्रपौत्राद्यभिवृद्धये श्रीविष्णुप्रीत्यर्थं पुत्रदा एकादशी व्रतं करिष्ये।",
			transliteration: "Mama sarvapāpakṣayapūrvakaṁ putrapautrādyabhivṛddhaye śrīviṣṇuprītyarthaṁ putradā ekādaśī vrataṁ kariṣye.",
			meaning: "I resolve to observe the Putrada Ekadashi fast to remove all sins, ensure the righteous growth of my progeny, and attain the divine grace of Lord Vishnu."
		},
		rituals: [
			"Early morning bath during Brahma Muhurat (before sunrise) with sacred water or Gangajal",
			"Placing a brass or silver idol of Lord Narayana on a clean yellow cloth",
			"Offering Panchamrit, yellow flowers, Tulsi leaves, and seasonal fresh fruits",
			"Chanting Vishnu Sahasranama or Om Namo Bhagavate Vasudevaya 108 times",
			"Observing complete fast or single fruit meal without grains",
			"Breaking the fast (Parana) on Dwadashi morning within the prescribed Muhurat window"
		],
		pujaVidhi: "Bathe the Shaligram or Vishnu idol with milk, curd, honey, sugar, and ghee. Apply sandalwood paste, light an oil lamp with cow ghee, and recite the Putrada Ekadashi Vrat Katha.",
		dietaryRules: {
			allowed: [
				"Fresh fruits",
				"Cow milk & curd",
				"Makhana (Fox nuts)",
				"Sabudana",
				"Singhara (Water chestnut) flour",
				"Sendha Namak (Rock salt)"
			],
			prohibited: [
				"Grains (Rice, Wheat, Barley)",
				"Lentils & Pulses",
				"Onion & Garlic",
				"Table Salt",
				"Non-vegetarian food",
				"Alcohol & Intoxicants"
			]
		}
	},
	{
		id: "pausha-purnima-2027",
		name: "Pausha Purnima (Shakambhari Purnima)",
		nameHi: "पौष पूर्णिमा (शाकंभरी पूर्णिमा)",
		nameRegional: {
			mr: "पौष पौर्णिमा",
			gu: "પોષી પૂનમ",
			te: "పుష్య పౌర్ణమి"
		},
		category: "purnima",
		monthIndex: 0,
		gregorianDate: "2027-01-22",
		dayOfWeek: "Friday",
		tithiText: "Pausha Shukla Purnima",
		paksha: "Shukla",
		deity: "Maa Shakambhari & Lord Satyanarayan",
		fastingType: "Phalahar (Fruits & Milk)",
		moonriseTime: "05:32 PM",
		scripturalReference: "Skanda Purana & Matsya Purana",
		significance: "Marks the culmination of Shakambhari Navratri and commencement of the holy month-long Magha Snana. Purifies bodily elements through evening Chandra Arghya.",
		sankalpaMantra: {
			sanskrit: "ॐ नमो भगवते सत्यनारायणाय। पौष पूर्णिमायां सत्यनारायण पूजनं चंद्रार्घ्यं च करिष्ये।",
			transliteration: "Om namo bhagavate satyanārāyaṇāya. Pauṣa pūrṇimāyāṁ satyanārāyaṇa pūjanaṁ candrārghyaṁ ca kariṣye.",
			meaning: "Salutations to Bhagwan Satyanarayan. On this Pausha Purnima, I resolve to worship the Lord of Truth and offer ceremonial oblation to the Full Moon."
		},
		rituals: [
			"Holy dip in holy rivers or adding Gangajal to bath water at sunrise",
			"Evening Shri Satyanarayan Puja with banana stem mandap, Sheera/Panjiri prasad, and Panchamrit",
			"Offering Arghya to the rising Full Moon using water, milk, and white flowers in a conch or silver pot",
			"Charity of sesame, warm blankets, and grains to needy individuals"
		],
		pujaVidhi: "Recite all 5 chapters of Satyanarayan Katha with family. Light camphor and sing Aarti. Distribute prasad before breaking the fast.",
		dietaryRules: {
			allowed: [
				"Fruits",
				"Milk preparations",
				"Panjiri prasad after puja",
				"Dry fruits"
			],
			prohibited: [
				"Cooked grains before moonrise",
				"Non-vegetarian food",
				"Garlic & Onion"
			]
		}
	},
	{
		id: "shattila-ekadashi-2027",
		name: "Shattila Ekadashi (6 Sesame Rites)",
		nameHi: "षट्तिला एकादशी",
		nameRegional: {
			mr: "षट्तिला एकादशी",
			gu: "ષટતિલા એકાદશી",
			te: "షట్తిలా ఏకాదశి"
		},
		category: "ekadashi",
		monthIndex: 0,
		gregorianDate: "2027-02-02",
		dayOfWeek: "Tuesday",
		tithiText: "Magha Krishna Ekadashi",
		paksha: "Krishna",
		deity: "Bhagwan Vishnu",
		fastingType: "Phalahar (Fruits & Milk)",
		paranaTime: "07:08 AM to 09:18 AM (Feb 03)",
		scripturalReference: "Padma Purana & Bhavishya Purana",
		significance: "Prescribes six sacred uses of Til (sesame): sesame bath, sesame oil massage, sesame havan, sesame tarpan, sesame food, and sesame charity. Removes spiritual poverty.",
		sankalpaMantra: {
			sanskrit: "षट्तिलादानपुण्येन सर्वपापप्रणाशनम्। विष्णुप्रीतिकरं पुण्यं लभतां मे मनोरथम्॥",
			transliteration: "Ṣaṭtilādānapuṇyena sarvapāpapraṇāśanam. Viṣṇuprītikaraṁ puṇyaṁ labhatāṁ me manoratham.",
			meaning: "Through the sixfold charity and worship of sesame seeds, may all sins dissolve and Lord Vishnu grant peace, auspiciousness, and spiritual liberation."
		},
		rituals: [
			"Til Snana: Bathe with sesame water to purify subtle nadis",
			"Til Ubtan: Apply paste made of sesame seeds to the body",
			"Til Havan: Offer black sesame seeds with ghee into the sacred fire",
			"Til Tarpan: Offer water mixed with black sesame to ancestors",
			"Til Daan: Gift sesame laddoos and seeds to Vedic scholars and the poor",
			"Til Aahar: Consume sesame-based prasadam post-puja"
		],
		pujaVidhi: "Worship Lord Krishna with yellow flowers and incense. Offer jaggery-sesame sweets. Stay awake chanting the Vishnu Sahasranama.",
		dietaryRules: {
			allowed: [
				"Sesame preparations (Til Ladoo with jaggery)",
				"Milk & Fruits",
				"Sendha salt"
			],
			prohibited: [
				"Wheat, Rice, and Dal",
				"Tamasic food",
				"Mustard oil cooking"
			]
		}
	},
	{
		id: "jaya-ekadashi-2027",
		name: "Jaya Ekadashi",
		nameHi: "जया एकादशी",
		nameRegional: {
			mr: "जया एकादशी",
			gu: "જયા એકાદશી",
			te: "జయా ఏకాదశి"
		},
		category: "ekadashi",
		monthIndex: 1,
		gregorianDate: "2027-02-16",
		dayOfWeek: "Tuesday",
		tithiText: "Magha Shukla Ekadashi",
		paksha: "Shukla",
		deity: "Bhagwan Vishnu / Madhava",
		fastingType: "Phalahar (Fruits & Milk)",
		paranaTime: "06:59 AM to 09:12 AM (Feb 17)",
		scripturalReference: "Padma Purana (Story of Gandharva Malyavan and Pushyavati)",
		significance: "Liberates souls from ghostly rebirths (Preta Yoni) and demonic realms. Bestows victory over spiritual impediments and internal negative tendencies.",
		sankalpaMantra: {
			sanskrit: "ॐ नमो भगवते वासुदेवाय। जया एकादशी व्रतं कृत्वा मोक्षं प्राप्नोमि शाश्वतम्॥",
			transliteration: "Om namo bhagavate vāsudevāya. Jayā ekādaśī vrataṁ kṛtvā mokṣaṁ prāpnomi śāśvatam.",
			meaning: "Salutations to the Supreme Lord Vasudeva. Observing Jaya Ekadashi, I pray for victory over karma and the attainment of eternal spiritual release."
		},
		rituals: [
			"Morning purification bath chanting river invocations",
			"Offering incense, butter lamp, white sandalwood, and basil (Tulsi) leaves",
			"Listening to the sacred narrative of Malyavan and Pushyavati liberated from Pisacha life",
			"Night-long kirtan (Jagran) praising Bhagwan Narayana",
			"Dwadashi Parana within Shubh Muhurat window"
		],
		pujaVidhi: "Offer yellow cloth, betel leaves, cloves, and cardamom. Recite Narayana Kavacham for psychic protection and spiritual illumination.",
		dietaryRules: {
			allowed: [
				"Fruits",
				"Nuts",
				"Buckwheat (Kuttu)",
				"Milk and dairy"
			],
			prohibited: [
				"All grains and cereals",
				"Legumes",
				"Sea salt"
			]
		}
	},
	{
		id: "maha-shivratri-vrat-2027",
		name: "Maha Shivratri Vrat (Great Night of Shiva)",
		nameHi: "महाशिवरात्रि व्रत",
		nameRegional: {
			mr: "महाशिवरात्री व्रत",
			gu: "મહાશિવરાત્રિ",
			te: "మహా శివరాత్రి"
		},
		category: "special",
		monthIndex: 1,
		gregorianDate: "2027-02-06",
		dayOfWeek: "Saturday",
		tithiText: "Magha Krishna Chaturdashi",
		paksha: "Krishna",
		deity: "Devadhidev Mahadev Shiva & Maa Parvati",
		fastingType: "Nirjala (Waterless)",
		paranaTime: "07:05 AM to 03:20 PM (Feb 07)",
		scripturalReference: "Shiva Purana, Linga Purana & Skanda Purana",
		significance: "The cosmic night when Lord Shiva performed the celestial Tandava Nritya and manifested as the infinite Jyotirlinga. Fasting and staying awake on this night destroys lifetimes of karmic bondage.",
		sankalpaMantra: {
			sanskrit: "शिवरात्रिव्रतं ह्येतत् करिष्येऽहं महाफलम्। निर्विघ्नमस्तु मे देव त्वत्प्रसादाज्जगत्पते॥",
			transliteration: "Śivarātrivrataṁ hyetat kariṣye'haṁ mahāphalam. Nirvighnamastu me deva tvatprasādājjagatpate.",
			meaning: "O Lord of the Universe, I undertake this great Shivratri fast for supreme spiritual fruit. By Your grace, may this vow be fulfilled without any obstacles."
		},
		rituals: [
			"Strict waterless (Nirjala) or water-only (Jalahar) fasting throughout 24 hours",
			"Char Pahar Abhishek: Four separate continuous worship ceremonies across the four watches of the night",
			"First Pahar: Abhishek with Milk; Second Pahar: Curd; Third Pahar: Ghee; Fourth Pahar: Honey",
			"Offering unbroken Bilva Patra with chants of \"Om Namah Shivaya\"",
			"Chanting Mahamrityunjaya Mantra and Rudrashtakam with continuous Dhyana",
			"Breaking fast after sunrise on the following morning following final Shivling puja"
		],
		pujaVidhi: "Clean Shivling with Gangajal. Offer Bhasma, Sandalwood paste, Dhatura, Bhang, and unbroken Bel leaves. Light camphor and circumambulate three-quarters (Ardhapradakshina).",
		dietaryRules: {
			allowed: [
				"Water (if not Nirjala)",
				"Fruit milk or herbal tea after night pujas",
				"Singhara flour on next morning Parana"
			],
			prohibited: [
				"Grains, lentils, beans",
				"All cooked foods",
				"Salt of any kind",
				"Sleeping during the night"
			]
		}
	},
	{
		id: "vijaya-ekadashi-2027",
		name: "Vijaya Ekadashi",
		nameHi: "विजया एकादशी",
		nameRegional: {
			mr: "विजया एकादशी",
			gu: "વિજયા એકાદશી",
			te: "విజయ ఏకాదశి"
		},
		category: "ekadashi",
		monthIndex: 2,
		gregorianDate: "2027-03-04",
		dayOfWeek: "Thursday",
		tithiText: "Phalguna Krishna Ekadashi",
		paksha: "Krishna",
		deity: "Bhagwan Rama / Vishnu",
		fastingType: "Phalahar (Fruits & Milk)",
		paranaTime: "06:44 AM to 09:02 AM (Mar 05)",
		scripturalReference: "Skanda Purana (Observed by Lord Rama before crossing to Lanka)",
		significance: "Bestows insurmountable victory (Vijaya) over complex adversaries, court battles, and worldly troubles. Lord Rama observed this fast on Sage Bakdalbhya's instruction to conquer Ravana.",
		sankalpaMantra: {
			sanskrit: "विजयाय ममाभीष्टसिद्ध्यर्थं विष्णुपूजने। एकादश्यामुपोष्याहं करिष्ये नियमं दृढम्॥",
			transliteration: "Vijayāya mamābhīṣṭasiddhyarthaṁ viṣṇupūjane. Ekādaśyāmupoṣyāhaṁ kariṣye niyamaṁ dṛḍham.",
			meaning: "For achieving decisive victory in righteous endeavors and fulfillment of sacred aspirations, I solemnly pledge this Vijaya Ekadashi fast."
		},
		rituals: [
			"Establishing a Kalash decorated with seven grains (Saptadhanya) and mango leaves",
			"Placing a golden or brass idol of Lord Narayana atop the Kalash",
			"Lighting an Akhand Jyot and offering fragrant red and yellow flowers",
			"Chanting the Rama Raksha Stotra and Sundarkand",
			"Donating the Kalash with food grains to a virtuous teacher on Dwadashi"
		],
		pujaVidhi: "Perform invocation on clean altar. Offer Tulsi Manjari and yellow sweets. Recite the Phalguna Krishna Ekadashi Mahatmya.",
		dietaryRules: {
			allowed: [
				"Fruits",
				"Milk",
				"Fox nuts (Makhana)",
				"Almonds and dates"
			],
			prohibited: [
				"All cereals",
				"Salted processed food",
				"Non-vegetarian food"
			]
		}
	},
	{
		id: "amalaki-ekadashi-2027",
		name: "Amalaki Ekadashi",
		nameHi: "आमलकी एकादशी",
		nameRegional: {
			mr: "आमलकी एकादशी",
			gu: "આમલકી એકાદશી",
			te: "ఆమలకీ ఏకాదశి"
		},
		category: "ekadashi",
		monthIndex: 2,
		gregorianDate: "2027-03-19",
		dayOfWeek: "Friday",
		tithiText: "Phalguna Shukla Ekadashi",
		paksha: "Shukla",
		deity: "Lord Vishnu & Amla (Gooseberry) Tree",
		fastingType: "Phalahar (Fruits & Milk)",
		paranaTime: "06:31 AM to 08:52 AM (Mar 20)",
		scripturalReference: "Brahmanda Purana & Vishnu Dharmottara Purana",
		significance: "Worship of the divine Amla tree, born from the tears of joy shed by Lord Brahma. Imbued with medicinal energy, it grants sound health, longevity, and liberation.",
		sankalpaMantra: {
			sanskrit: "धात्रीवृक्षसमक्षं तु विष्णुपूजां करोम्यहम्। आमलक्याः प्रसादेन पापानि शमयाम्यहम्॥",
			transliteration: "Dhātrīvṛkṣasamakṣaṁ tu viṣṇupūjāṁ karomyaham. Āmalakyāḥ prasādena pāpāni śamayāmyaham.",
			meaning: "Before the sacred Amla tree, I worship Bhagwan Vishnu. By the merciful grace of the Mother Amla tree, may all my sins be eradicated."
		},
		rituals: [
			"Visiting an Amla (Indian Gooseberry) tree in the morning with water and milk libation",
			"Wrapping red or yellow holy thread (Kalawa) around the trunk seven times",
			"Offering incense, sandalwood, and lighting a ghee lamp at the tree base",
			"Circumambulating the tree (Pradakshina) 108 times",
			"Distributing Amla fruits as sacred prasad and donating to Brahmins"
		],
		pujaVidhi: "Install Lord Vishnu idol near an Amla sapling or tree. Offer unbroken rice, kumkum, and fresh Amlas. Read the Amalaki Vrat Katha of King Chitraratha.",
		dietaryRules: {
			allowed: [
				"Fresh Amla juice or boiled amla with sendha namak",
				"Seasonal fruits",
				"Milk",
				"Sabudana khichdi"
			],
			prohibited: [
				"Grains (Rice, Wheat)",
				"Garlic, Onion",
				"Heavy oily foods"
			]
		}
	},
	{
		id: "chaitra-navratri-vrat-2027",
		name: "Chaitra Navratri Vrat (9 Sacred Days)",
		nameHi: "चैत्र नवरात्रि व्रत",
		nameRegional: {
			mr: "चैत्र नवरात्र व्रत",
			gu: "ચૈત્ર નવરાત્રિ",
			te: "చైత్ర నవరాత్రులు"
		},
		category: "special",
		monthIndex: 3,
		gregorianDate: "2027-04-08",
		dayOfWeek: "Thursday",
		tithiText: "Chaitra Shukla Pratipada to Navami",
		paksha: "Shukla",
		deity: "Navadurga (9 Forms of Maa Durga)",
		fastingType: "Phalahar (Fruits & Milk)",
		paranaTime: "Navami Madhyahna (Apr 16)",
		scripturalReference: "Devi Bhagavata Purana & Markandeya Purana (Durga Saptashati)",
		significance: "Celebrates the victory of the Divine Feminine and cosmic balance. Nine days of spiritual purification through meditation, prayer, and austere diet.",
		sankalpaMantra: {
			sanskrit: "दुर्गे दुर्गे रक्षिणि मां त्राहि संसारसागरात्। नवरात्रिप्रसादेन देहि मे सर्वसम्पदम्॥",
			transliteration: "Durge durge rakṣiṇi māṁ trāhi saṁsārasāgarāt. Navarātriprasādena dehi me sarvasampadam.",
			meaning: "O Mother Durga, protector of all, rescue me from the ocean of worldly misery. By the grace of Navratri, bestow wisdom, health, and spiritual prosperity."
		},
		rituals: [
			"Ghatasthapana: Installing the sanctified water Kalash and sowing holy barley (Jau) seeds",
			"Lighting the Akhand Jyot (uninterrupted brass lamp) for 9 continuous days",
			"Daily recitation of Durga Saptashati (13 Chapters of Chandi Path)",
			"Worshipping the designated daily form: Shailaputri, Brahmacharini, Chandraghanta, Kushmanda, Skandamata, Katyayani, Kalaratri, Mahagauri, and Siddhidatri",
			"Kanya Pujan: Honoring nine young girls with halwa, puri, chana, and gifts on Ashtami/Navami"
		],
		pujaVidhi: "Decorate altar with red cloth. Offer red hibiscus flowers, coconut, shringar items, and incense. Chant Argala Stotram and Devi Suktam.",
		dietaryRules: {
			allowed: [
				"Singhara & Kuttu flour",
				"Samak rice (Vrat ke chawal)",
				"Sabudana",
				"Potatoes, sweet potatoes, raw banana",
				"Sendha Namak (Rock salt)",
				"Milk and dairy"
			],
			prohibited: [
				"Common salt",
				"Wheat, rice, lentils",
				"Garlic, onion",
				"Alcohol & processed meats"
			]
		}
	},
	{
		id: "ram-navami-vrat-2027",
		name: "Shri Ram Navami Vrat",
		nameHi: "श्री राम नवमी व्रत",
		nameRegional: {
			mr: "श्रीराम नवमी व्रत",
			gu: "રામ નવમી",
			te: "శ్రీరామ నవమి"
		},
		category: "special",
		monthIndex: 3,
		gregorianDate: "2027-04-16",
		dayOfWeek: "Friday",
		tithiText: "Chaitra Shukla Navami",
		paksha: "Shukla",
		deity: "Maryada Purushottam Bhagwan Rama",
		fastingType: "Ekabhukta (Single Meal)",
		paranaTime: "After 12:19 PM (Madhyahna Janmotsav)",
		scripturalReference: "Valmiki Ramayana & Ramcharitmanas of Goswami Tulsidas",
		significance: "Appearance day of Lord Rama at mid-day in Ayodhya. Observing this fast grants steadfast righteousness, noble character, and dispels life crises.",
		sankalpaMantra: {
			sanskrit: "श्रीरामनवमीव्रतं करिष्येऽहं रघूत्तम। प्रीत्यर्थं तव देवेश भुक्तिमुक्तिप्रदायक॥",
			transliteration: "Śrīrāmanavamīvrataṁ kariṣye'haṁ raghūttama. Prītyarthaṁ tava deveśa bhuktimuktipradāyaka.",
			meaning: "O jewel of the Raghu dynasty, I observe this Ram Navami fast for Your divine pleasure. Bestow upon me devotion, noble conduct, and liberation."
		},
		rituals: [
			"Fast until noon (12:00 PM), the exact planetary hour of Shri Rama's divine incarnation",
			"Grand Aarti with blowing of conch shells and showering of rose petals at noon",
			"Reciting \"Bhaye Pragat Kripala Deendayala Kausalya Hitkari\"",
			"Swinging the baby Rama idol in a decorated golden cradle",
			"Distributing Panakam (jaggery-cardamom beverage), Neer Mor, and Kosambari"
		],
		pujaVidhi: "Bathe the Rama idol in Panchamrit, dress in silk yellow Pitambar, apply sandalwood, offer Tulsi leaves, and chant the Taraka Mantra \"Shri Rama Jaya Rama Jaya Jaya Rama\".",
		dietaryRules: {
			allowed: [
				"Phalahari fruits",
				"Panakam (jaggery water)",
				"Dairy and sweets",
				"Single meal after midday pujan"
			],
			prohibited: ["Grains before midday", "Salty cooked food prior to puja"]
		}
	},
	{
		id: "mohini-ekadashi-2027",
		name: "Mohini Ekadashi",
		nameHi: "मोहिनी एकादशी",
		nameRegional: {
			mr: "मोहिनी एकादशी",
			gu: "મોહિની એકાદશી",
			te: "మోహినీ ఏకాదశి"
		},
		category: "ekadashi",
		monthIndex: 4,
		gregorianDate: "2027-05-17",
		dayOfWeek: "Monday",
		tithiText: "Vaishakha Shukla Ekadashi",
		paksha: "Shukla",
		deity: "Bhagwan Vishnu in Mohini Avatar",
		fastingType: "Phalahar (Fruits & Milk)",
		paranaTime: "05:28 AM to 08:14 AM (May 18)",
		scripturalReference: "Kurma Purana & Surya Purana (Told by Sage Vasishtha to Lord Rama)",
		significance: "Commemorates Lord Vishnu assuming the enchanting Mohini form during the Samudra Manthan to distribute the nectar of immortality (Amrit) to the Devas. Eradicates deep-seated attachments.",
		sankalpaMantra: {
			sanskrit: "मोहिनीरूपधारिणं विष्णवे प्रभविष्णवे। नमस्कृत्य करिष्येऽहं मोहनाशाय व्रतं शुभम्॥",
			transliteration: "Mohinīrūpadhāriṇaṁ viṣṇave prabhaviṣṇave. Namaskṛtya kariṣye'haṁ mohanāśāya vrataṁ śubham.",
			meaning: "Salutations to Bhagwan Vishnu who assumed the Mohini incarnation. I undertake this sacred vow to dissolve delusion and ignite the light of truth."
		},
		rituals: [
			"Bathing in holy water with white sandalwood fragrance",
			"Offering butter, sugar candy, and yellow blossoms to Lord Vishnu",
			"Reading the narrative of Prince Dhrishtabuddhi, who was redeemed by observing this fast under Sage Kaundinya",
			"Night meditation on the transcendental nature of the soul transcending sensory illusion",
			"Early morning charity and Parana on Dwadashi"
		],
		pujaVidhi: "Light ghee lamp, offer yellow cloth and Panchamrit. Recite chapter 11 of Srimad Bhagavad Gita and Vishnu Sahasranama.",
		dietaryRules: {
			allowed: [
				"Fruits and fruit juices",
				"Almond milk",
				"Makhana",
				"Rock salt"
			],
			prohibited: [
				"Cereals and legumes",
				"Root vegetables (Onion, Garlic)",
				"Refined sugar"
			]
		}
	},
	{
		id: "vat-savitri-vrat-2027",
		name: "Vat Savitri Vrat",
		nameHi: "वट सावित्री व्रत",
		nameRegional: {
			mr: "वट सावित्री व्रत / वटपौर्णिमा",
			gu: "વટ સાવિત્રી વ્રત",
			te: "వట సావిత్రి వ్రతం"
		},
		category: "special",
		monthIndex: 4,
		gregorianDate: "2027-05-20",
		dayOfWeek: "Thursday",
		tithiText: "Jyeshtha Amavasya / Purnima",
		paksha: "Shukla",
		deity: "Savitri, Satyavan & Lord Yama",
		fastingType: "Nirjala (Waterless)",
		paranaTime: "Evening after Banyan tree puja",
		scripturalReference: "Mahabharata (Vana Parva) & Skanda Purana",
		significance: "Married Hindu women fast and pray for the health, long life, and prosperity of their husbands, honoring Savitri's devotion that compelled Yamaraj to restore Satyavan's soul.",
		sankalpaMantra: {
			sanskrit: "अवैधव्यं च सौभाग्यं देहि मे वटवृक्ष भोः। यथा सावित्र्या सत्यवान् तथा मेऽस्तु पतिः सदा॥",
			transliteration: "Avaidhavyaṁ ca saubhāgyaṁ dehi me vaṭavṛkṣa bhoḥ. Yathā sāvitryā satyavān tathā me'stu patiḥ sadā.",
			meaning: "O venerable Banyan tree, bestow unbroken marital bliss and auspiciousness. Just as Savitri protected Satyavan, may my husband enjoy longevity and well-being."
		},
		rituals: [
			"Wearing auspicious traditional bridal attire (sari, bangles, vermilion)",
			"Visiting the sacred Banyan tree (Vat Vriksha) holding puja thali",
			"Wrapping raw white cotton thread (Suta) 108 times around the Banyan trunk",
			"Offering soaked black chickpeas (Kala Chana), seasonal fruits (mango, jackfruit), and water",
			"Listening to the inspiring Savitri-Satyavan Katha from elder women",
			"Touching husband's feet and seeking blessings before breaking the fast"
		],
		pujaVidhi: "Offer water to the roots of the Banyan tree. Apply turmeric and vermilion. Offer soaked gram and sprouted wheat. Perform Aarti with camphor.",
		dietaryRules: {
			allowed: [
				"Soaked gram (Chana) prasad",
				"Seasonal fruits (Mango, Melon)",
				"Water after evening puja"
			],
			prohibited: [
				"Cooked grains during daytime",
				"Non-vegetarian items",
				"Tamasic food"
			]
		}
	},
	{
		id: "nirjala-ekadashi-2027",
		name: "Nirjala Ekadashi (Bhima Ekadashi)",
		nameHi: "निर्जला एकादशी (भीम एकादशी)",
		nameRegional: {
			mr: "निर्जला एकादशी",
			gu: "નિર્જળા એકાદશી",
			te: "నిర్జల ఏకాదశి"
		},
		category: "ekadashi",
		monthIndex: 5,
		gregorianDate: "2027-06-15",
		dayOfWeek: "Tuesday",
		tithiText: "Jyeshtha Shukla Ekadashi",
		paksha: "Shukla",
		deity: "Bhagwan Vishnu / Narayana",
		fastingType: "Nirjala (Waterless)",
		paranaTime: "05:23 AM to 08:11 AM (Jun 16)",
		scripturalReference: "Brahma Vaivarta Purana & Mahabharata",
		significance: "The monarch of all 24 Ekadashis. Observed without drinking a single drop of water for 24 continuous hours. Bestows the spiritual merits of having performed all 24 Ekadashis of the year.",
		sankalpaMantra: {
			sanskrit: "एकादश्यां निराहारः स्थित्वाऽहमपरेऽहनि। भोक्ष्ये पुण्डरीकाक्ष शरणं मे भवाच्युत॥",
			transliteration: "Ekādaśyāṁ nirāhāraḥ sthitvā'hamapare'hani. Bhokṣye puṇḍarīkākṣa śaraṇaṁ me bhavācyuta.",
			meaning: "O lotus-eyed Lord Achyuta, abstaining from all food and water today, I will break fast tomorrow morning. Please protect me and accept this austerity."
		},
		rituals: [
			"Complete abstention from all grains, fruits, and water from sunrise to sunrise",
			"Achamana (ritual sip) permitted strictly for purification, limited to one droplet",
			"Worship of Lord Vishnu with cooling camphor, sandalwood paste, and fragrant tulsi",
			"Charity of water pots (Jal Kumbha), hand fans, sweet sherbet, umbrellas, and shoes to travelers",
			"Staying awake through the hot summer night in spiritual contemplation",
			"Breaking the fast on Dwadashi morning after offering water to Lord Vishnu and drinking holy Charanamrit"
		],
		pujaVidhi: "Bathe Vishnu idol in ice-cold rose water and chandan. Offer cooling melon, cucumbers, and fragrant flowers. Chant \"Om Vishnave Namah\" 1008 times.",
		dietaryRules: {
			allowed: ["No food or water throughout the 24-hour cycle (strictly Nirjala)"],
			prohibited: ["All food, water, beverages, snacks without exception"]
		}
	},
	{
		id: "devshayani-ekadashi-2027",
		name: "Devshayani Ekadashi (Ashadhi Ekadashi)",
		nameHi: "देवशयनी एकादशी (आषाढ़ी एकादशी)",
		nameRegional: {
			mr: "आषाढी एकादशी (पंढरपूर वारी)",
			gu: "દેવપોઢી એકાદશી",
			te: "తొలి ఏకాదశి"
		},
		category: "ekadashi",
		monthIndex: 6,
		gregorianDate: "2027-07-15",
		dayOfWeek: "Thursday",
		tithiText: "Ashadha Shukla Ekadashi",
		paksha: "Shukla",
		deity: "Lord Vitthal / Vishnu & Sheshanaga",
		fastingType: "Phalahar (Fruits & Milk)",
		paranaTime: "05:35 AM to 08:20 AM (Jul 16)",
		scripturalReference: "Bhavishya Purana & Padma Purana",
		significance: "Inaugurates Chaturmas (4 holy monsoon months). Lord Vishnu enters cosmic yogic slumber on the cosmic serpent Sheshanaga. Millions gather in Pandharpur for the divine Wari pilgrimage.",
		sankalpaMantra: {
			sanskrit: "सुप्ते त्वयि जगन्नाथ जगत् सुप्तं भवेदिदम्। विबुद्धे त्वयि बुद्धं च प्रसन्नो मे भवाच्युत॥",
			transliteration: "Supte tvayi jagannātha jagat suptaṁ bhavedidam. Vibuddhe tvayi buddhaṁ ca prasanno me bhavācyuta.",
			meaning: "O Lord of the Universe, when You enter yogic slumber, the world rests. When You awake, creation awakens. Be pleased with my devotion, O Achyuta."
		},
		rituals: [
			"Beginning of holy Chaturmas vows (abstaining from certain foods and travel)",
			"Singing Vitthal Abhangas: \"Gyanba Tukaram\" and chanting the holy names of saints",
			"Offering Tulsi garland (Tulsi Mala) to Lord Vishnu / Vitthal",
			"Phalahar diet: Sabudana, Bhagar (Varai), peanuts, and curd",
			"Praying for global peace and spiritual discipline during the monsoon season"
		],
		pujaVidhi: "Offer yellow Pitambar, fresh tulsi leaves, and sweet panchamrit. Sing Kakad Aarti and read the story of King Mandhata.",
		dietaryRules: {
			allowed: [
				"Varai / Bhagar",
				"Sabudana",
				"Peanuts, potato, sweet potato",
				"Milk and curd",
				"Sendha Namak"
			],
			prohibited: [
				"Grains (Rice, Wheat)",
				"Non-veg and tamasic foods",
				"Starting new marriage ceremonies (until Devutthana Ekadashi)"
			]
		}
	},
	{
		id: "guru-purnima-2027",
		name: "Guru Purnima (Vyasa Purnima)",
		nameHi: "गुरु पूर्णिमा (व्यास पूर्णिमा)",
		nameRegional: {
			mr: "गुरु पौर्णिमा",
			gu: "ગુરુ પૂર્ણિમા",
			te: "గురు పౌర్ణమి"
		},
		category: "purnima",
		monthIndex: 6,
		gregorianDate: "2027-07-18",
		dayOfWeek: "Sunday",
		tithiText: "Ashadha Shukla Purnima",
		paksha: "Shukla",
		deity: "Maharishi Ved Vyasa & Spiritual Preceptors (Gurus)",
		fastingType: "Phalahar (Fruits & Milk)",
		moonriseTime: "07:54 PM",
		scripturalReference: "Guru Gita & Mahabharata",
		significance: "Birth anniversary of Maharishi Ved Vyasa who classified the four Vedas and composed the Mahabharata, 18 Puranas, and Brahma Sutras. Dedicated to expressing gratitude to spiritual teachers.",
		sankalpaMantra: {
			sanskrit: "गुरुर्ब्रह्मा गुरुर्विष्णुः गुरुर्देवो महेश्वरः। गुरुः साक्षात् परं ब्रह्म तस्मै श्रीगुरवे नमः॥",
			transliteration: "Gururbrahmā gururviṣṇuḥ gururdevo maheśvaraḥ. Guruḥ sākṣāt paraṁ brahma tasmai śrīgurave namaḥ.",
			meaning: "The Guru is Brahma, the Guru is Vishnu, the Guru is the Supreme Maheshwara. The Guru is verily the Supreme Absolute. Prostrations to that holy Guru."
		},
		rituals: [
			"Offering Padapuja (foot washing ceremony) to one's spiritual Master or meditating on the Guru's sandals (Padukas)",
			"Reciting the Guru Stotram and Adi Shankara's hymns",
			"Offering Gurudakshina: yellow flowers, sweet fruits, and donations to spiritual institutions",
			"Committing to personal spiritual vows for the upcoming Chaturmas period"
		],
		pujaVidhi: "Decorate Guru's portrait with garlands. Light incense and lamps. Offer yellow sweets and seek blessings for spiritual wisdom.",
		dietaryRules: {
			allowed: [
				"Fruits and pure Satvik vegetarian food",
				"Kheer and sweet rice (after puja)",
				"Milk"
			],
			prohibited: ["Tamasic and bitter foods", "Food prepared without cleanliness"]
		}
	},
	{
		id: "shravana-somwar-vrat-2027",
		name: "Shravana Somwar Vrat (Sacred Monday Fast)",
		nameHi: "श्रावण सोमवार व्रत",
		nameRegional: {
			mr: "श्रावण सोमवार व्रत",
			gu: "શ્રાવણ સોમવાર",
			te: "శ్రావణ సోమవార వ్రతం"
		},
		category: "special",
		monthIndex: 7,
		gregorianDate: "2027-08-09",
		dayOfWeek: "Monday",
		tithiText: "Shravana Shukla Saptami",
		paksha: "Shukla",
		deity: "Lord Shiva & Maa Parvati",
		fastingType: "Ekabhukta (Single Meal)",
		paranaTime: "Evening after Shiva Sandhya Aarti",
		scripturalReference: "Shiva Purana (Vidyeshvara Samhita)",
		significance: "Shravana is the supreme month of Lord Shiva. Fasting on Shravan Mondays brings marital harmony, relief from chronic afflictions, and profound mental peace.",
		sankalpaMantra: {
			sanskrit: "मम क्षेमस्थैर्यायुरारोग्यैश्वर्याभिवृद्धये सोमवारे शिवपूजनं करिष्ये।",
			transliteration: "Mama kṣemasthairyāyurārogyaiśvaryābhivṛddhaye somavāre śivapūjanaṁ kariṣye.",
			meaning: "For the enhancement of protection, stability, long life, radiant health, and divine abundance, I perform this Monday Shiva worship."
		},
		rituals: [
			"Morning Jalabhishek: Pouring pure water, raw cow milk, and Gangajal on the Shivling",
			"Offering Bel patra, Bhasma (sacred ash), Dhatura, and white flowers",
			"Chanting \"Om Namah Shivaya\" on a Rudraksha mala 108 times",
			"Reciting the Shiva Tandava Stotram and Bilvashtakam",
			"Consuming only a single fruit/satvik meal in the evening after Sandhya Aarti"
		],
		pujaVidhi: "Wash Shivling with Panchamrit. Apply three horizontal lines of sacred ash (Tripundra). Light ghee diya and camphor.",
		dietaryRules: {
			allowed: [
				"Fruits, milk, curd",
				"Sabudana and Kuttu",
				"Sendha Namak",
				"Single satvik meal after sunset"
			],
			prohibited: [
				"Grains during daylight hours",
				"Onion, garlic, spicy food",
				"Alcohol and tobacco"
			]
		}
	},
	{
		id: "krishna-janmashtami-vrat-2027",
		name: "Krishna Janmashtami Vrat",
		nameHi: "श्रीकृष्ण जन्माष्टमी व्रत",
		nameRegional: {
			mr: "गोकुळाष्टमी / श्रीकृष्ण जन्मोत्सव",
			gu: "શ્રીકૃષ્ણ જન્માષ્ટમી",
			te: "శ్రీకృష్ణాష్టమి"
		},
		category: "special",
		monthIndex: 7,
		gregorianDate: "2027-08-25",
		dayOfWeek: "Wednesday",
		tithiText: "Bhadrapada Krishna Ashtami",
		paksha: "Krishna",
		deity: "Bhagwan Shri Krishna (Balgopal)",
		fastingType: "Nirjala (Waterless)",
		paranaTime: "After midnight 12:45 AM (post Nishita Kaal)",
		scripturalReference: "Srimad Bhagavatam (Canto 10) & Harivamsa Purana",
		significance: "Celebrates the midnight appearance of the Supreme Personality of Godhead, Lord Krishna, in Mathura prison. Fasting until midnight burns away sinful reactions and awakens divine love (Bhakti).",
		sankalpaMantra: {
			sanskrit: "श्रीकृष्णप्रीतिकामोऽहं करिष्ये जन्माष्टमीव्रतम्। कृष्णाय वासुदेवाय हरये परमात्मने नमः॥",
			transliteration: "Śrīkṛṣṇaprītikāmo'haṁ kariṣye janmāṣṭamīvratam. Kṛṣṇāya vāsudevāya haraye paramātmane namaḥ.",
			meaning: "Aspiring for the unconditional love of Lord Krishna, I observe this Janmashtami fast. Salutations to Krishna, Vasudeva, Hari, the Supreme Lord."
		},
		rituals: [
			"Day-long fast with continuous chanting of \"Hare Krishna\" Mahamantra",
			"Cleaning and decorating household mandir with peacock feathers, butter pots, and flute",
			"Midnight Abhishek of Laddu Gopal with milk, honey, ghee, curd, and sugar",
			"Ringing bells, blowing conches, and singing \"Nand Gher Anand Bhayo, Jai Kanhaiya Lal Ki\"",
			"Offering 56 delicacies (Chhappan Bhog) and Makhan-Mishri to Balgopal",
			"Breaking the fast post-midnight after partaking of Charanamrit"
		],
		pujaVidhi: "Bathe the Balgopal idol in Panchamrit. Dress in colorful pitambar, peacock feather crown, and garland. Swing the cradle and chant Srimad Bhagavatam verses.",
		dietaryRules: {
			allowed: [
				"Dhaniya Panjiri prasad",
				"Makhan Mishri",
				"Fruits and milk after midnight pujan"
			],
			prohibited: ["Grains and cereals throughout the day and night", "Tamasic food"]
		}
	},
	{
		id: "hartalika-teej-2027",
		name: "Hartalika Teej Vrat",
		nameHi: "हरतालिका तीज व्रत",
		nameRegional: {
			mr: "हरतालिका तृतीया व्रत",
			gu: "હરતાલિકા ત્રીજ",
			te: "హరితాళిక వ్రతం"
		},
		category: "special",
		monthIndex: 8,
		gregorianDate: "2027-09-03",
		dayOfWeek: "Friday",
		tithiText: "Bhadrapada Shukla Tritiya",
		paksha: "Shukla",
		deity: "Lord Shiva & Maa Parvati (Gauri-Shankar)",
		fastingType: "Nirjala (Waterless)",
		paranaTime: "Next morning after sunrise (Sep 04)",
		scripturalReference: "Bhavishya Purana (Story of Parvati winning Lord Shiva as husband)",
		significance: "Women observe an austere 24-hour waterless fast to invoke marital happiness and the blessings of Maa Gauri, commemorating Parvati's steadfast penance in the forest.",
		sankalpaMantra: {
			sanskrit: "मम पतिप्रियार्थं दीर्घायुरारोग्यार्थं हरितालिकाव्रतं करिष्ये।",
			transliteration: "Mama patipriyārthaṁ dīrghāyurārogyārthaṁ haritālikāvrataṁ kariṣye.",
			meaning: "For the welfare, longevity, and affectionate bond with my husband, I resolve to observe the sacred Hartalika fast."
		},
		rituals: [
			"Crafting idols of Lord Shiva and Parvati using pure riverbed clay or sand (Baluka)",
			"Constructing a floral canopy (Phoolon ka Mandap) over the deities",
			"Applying Mehendi, wearing bridal adornments, and lighting continuous incense",
			"Night vigil (Ratri Jagran) singing devotional songs and reciting the Teej Katha",
			"Submerging the clay idols in clean water next morning and breaking fast"
		],
		pujaVidhi: "Offer 16 types of sacred leaves (Shodasha Patra), bilva leaves, suhag items, and seasonal fruits to Gauri-Shankar.",
		dietaryRules: {
			allowed: ["Strict waterless austerity for 24 hours (Nirjala)"],
			prohibited: ["Water, fruits, and food of any kind until morning visarjan"]
		}
	},
	{
		id: "anant-chaturdashi-2027",
		name: "Anant Chaturdashi Vrat",
		nameHi: "अनंत चतुर्दशी व्रत",
		nameRegional: {
			mr: "अनंत चतुर्दशी",
			gu: "અનંત ચૌદશ",
			te: "అనంత చతుర్దశి"
		},
		category: "special",
		monthIndex: 8,
		gregorianDate: "2027-09-14",
		dayOfWeek: "Tuesday",
		tithiText: "Bhadrapada Shukla Chaturdashi",
		paksha: "Shukla",
		deity: "Bhagwan Ananta (Lord Vishnu in Cosmic Form)",
		fastingType: "Ekabhukta (Single Meal)",
		paranaTime: "Afternoon post Anant Sutra pujan",
		scripturalReference: "Mahabharata (Instructions by Lord Krishna to Yudhishthira during exile)",
		significance: "Tying the sacred 14-knot thread (Ananta Sutra) around the right arm brings protection from all 14 planetary realms and restores lost wealth, dignity, and inner peace.",
		sankalpaMantra: {
			sanskrit: "अनन्तसंसारमहासमुद्रे मग्नं समभ्युद्धर वासुदेव। अनन्तरूपे विनियोजयस्व ह्यनन्तसूत्राय नमो नमस्ते॥",
			transliteration: "Anantasaṁsāramahāsamudre magnaṁ samabhyuddhara vāsudeva. Anantarūpe viniyojayasva hyanantasūtrāya namo namaste.",
			meaning: "O Vasudeva, rescue me from drowning in the infinite ocean of worldly turmoil. Fasten me to Your infinite grace through this sacred Ananta thread."
		},
		rituals: [
			"Preparing the 14-knot sacred silk or cotton thread dyed with turmeric and saffron",
			"Placing a seven-hooded serpent idol (Sheshanaga) made of kneaded dough or silver",
			"Worshipping the 14 nodes representing the 14 cosmic planetary systems (Bhu, Bhuva, Svah, etc.)",
			"Tying the thread: Men tie on the right arm, women on the left arm",
			"Reciting the story of Sage Kaundinya and his devoted wife Sushila"
		],
		pujaVidhi: "Offer 14 pooris, 14 pua sweets, yellow flowers, and vermilion. Offer oblation to the Sheshanaga idol and wear the Ananta Sutra for 14 years or 1 year.",
		dietaryRules: {
			allowed: ["Sweet pua, fruit preparations", "Satvik food without salt before puja"],
			prohibited: ["Salty food, non-veg, alcohol", "Leaving the thread unattended"]
		}
	},
	{
		id: "karwa-chauth-2027",
		name: "Karwa Chauth (Karak Chaturthi)",
		nameHi: "करवा चौथ (करक चतुर्थी)",
		nameRegional: {
			mr: "करवा चौथ",
			gu: "કરવા ચોથ",
			te: "కర్వా చౌత్"
		},
		category: "chaturthi",
		monthIndex: 9,
		gregorianDate: "2027-10-18",
		dayOfWeek: "Monday",
		tithiText: "Kartika Krishna Chaturthi",
		paksha: "Krishna",
		deity: "Maa Karwa, Lord Shiva, Parvati, and Chandra Dev",
		fastingType: "Nirjala (Waterless)",
		moonriseTime: "08:15 PM",
		scripturalReference: "Vamana Purana & Skanda Purana",
		significance: "Married women observe an unwavering waterless fast from sunrise until moonrise for the longevity, health, and prosperity of their husbands.",
		sankalpaMantra: {
			sanskrit: "मम सुखसौभाग्यपुत्रपौत्राद्यभिवृद्धये करकचतुर्थीव्रतं करिष्ये।",
			transliteration: "Mama sukhasaubhāgyaputrapautrādyabhivṛddhaye karakacaturthīvrataṁ kariṣye.",
			meaning: "For the uninterrupted joy, marital auspiciousness, and family prosperity, I resolve to observe the Karak Chaturthi fast."
		},
		rituals: [
			"Consuming Sargi (pre-dawn meal of sweets, dry fruits, and milk) before sunrise",
			"Strict waterless fasting through the entire day with mehendi and bridal jewelry",
			"Evening group Katha circle passing the earthen Karwa pot seven times",
			"Viewing the rising moon through a fine sieve (Chhalni) and offering Arghya",
			"Viewing the husband's face through the same sieve and taking the first sip of water from his hands"
		],
		pujaVidhi: "Draw Maa Karwa image on wall or altar. Decorate earthen Karwa filled with water. Light clay lamp and chant \"Om Shriyai Namah\".",
		dietaryRules: {
			allowed: ["Water and festive food only after seeing the moon and offering Arghya"],
			prohibited: ["Food or water throughout the daytime", "Using sharp sewing needles or scissors on this day"]
		}
	},
	{
		id: "sharad-purnima-vrat-2027",
		name: "Sharad Purnima (Kojagari Lakshmi Vrat)",
		nameHi: "शरद पूर्णिमा (कोजागरी लक्ष्मी व्रत)",
		nameRegional: {
			mr: "कोजागिरी पौर्णिमा",
			gu: "શરદ પૂનમ",
			te: "శరద్ పౌర్ణమి"
		},
		category: "purnima",
		monthIndex: 9,
		gregorianDate: "2027-10-15",
		dayOfWeek: "Friday",
		tithiText: "Ashvina Shukla Purnima",
		paksha: "Shukla",
		deity: "Maa Lakshmi & Chandra Dev",
		fastingType: "Phalahar (Fruits & Milk)",
		moonriseTime: "06:22 PM",
		scripturalReference: "Sanatkumara Samhita & Linga Purana",
		significance: "The Moon shines with all 16 divine digits (Kalas). It is believed that celestial nectar (Amrit) rains down through moonlight. Goddess Lakshmi wanders the earth asking \"Ko Jagarti?\" (Who is awake?), blessing vigilant devotees with wealth.",
		sankalpaMantra: {
			sanskrit: "ॐ श्रीं ह्रीं क्लीं त्रिभुवनमहालक्ष्म्यै अस्माकं दारिद्र्यं नाशय प्रसीद प्रसीद स्वाहा।",
			transliteration: "Om śrīṁ hrīṁ klīṁ tribhuvanamahālakṣmyai asmākaṁ dāridryaṁ nāśaya prasīda prasīda svāhā.",
			meaning: "Salutations to the Supreme Mahalakshmi of the three worlds. Dispel our poverty, shower divine abundance, and bless us with eternal peace."
		},
		rituals: [
			"Preparing rice milk pudding (Kheer) in silver or brass utensils",
			"Placing the Kheer under open moonlight throughout the night covered with muslin cloth to absorb lunar rays",
			"Singing Lakshmi Stotram and staying awake past midnight in devotional singing",
			"Offering Arghya to Chandra Dev and worshipping Indra Dev seated on Airavata",
			"Consuming the nectar-infused Kheer next morning as holy prasadam"
		],
		pujaVidhi: "Offer white lotus, silver coin, rice grains, and fragrant camphor to Maa Lakshmi. Recite the Sri Suktam and Kanakadhara Stotram.",
		dietaryRules: {
			allowed: [
				"Lunar nectar Kheer post-midnight",
				"Fresh fruits",
				"Milk and saffron nuts"
			],
			prohibited: ["Heavy cooked meals before moonrise", "Non-satvik foods"]
		}
	},
	{
		id: "chhath-puja-vrat-2027",
		name: "Chhath Puja Mahaparv (Surya Shashthi)",
		nameHi: "छठ पूजा महापर्व (सूर्य षष्ठी व्रत)",
		nameRegional: {
			mr: "छठ पूजा",
			gu: "છઠ પૂજા",
			te: "ఛత్ పూజ"
		},
		category: "special",
		monthIndex: 10,
		gregorianDate: "2027-11-04",
		dayOfWeek: "Thursday",
		tithiText: "Kartika Shukla Shashthi",
		paksha: "Shukla",
		deity: "Bhagwan Surya & Chhathi Maiya (Usha & Pratyusha)",
		fastingType: "Nirjala (Waterless)",
		paranaTime: "Morning after sunrise Arghya (Nov 05)",
		scripturalReference: "Rigveda, Markandeya Purana & Mahabharata (Draupadi & Karna's Sun worship)",
		significance: "The most rigorous Vedic nature-worship festival. 36 hours of continuous waterless fasting standing chest-deep in water to offer oblations to both the setting and rising Sun for family health, vision, and cure from diseases.",
		sankalpaMantra: {
			sanskrit: "ॐ एहि सूर्य सहस्त्रांशो तेजोराशे जगत्पते। अनुकम्पय मां भक्त्या गृहाणार्घ्यं दिवाकर॥",
			transliteration: "Om ehi sūrya sahastrāṁśo tejorāśe jagatpate. Anukampaya māṁ bhaktyā gṛhāṇārghyaṁ divākara.",
			meaning: "Come, O Sun of thousand rays, repository of cosmic brilliance, Lord of creation! In compassion, accept this oblation offered with deep devotion."
		},
		rituals: [
			"Day 1: Nahay Khay (Purification bath and satvik pumpkin-rice meal cooked on brass/clay stoves)",
			"Day 2: Kharna (Evening Gur Kheer made with sugarcane juice eaten as the final meal before the 36-hr fast)",
			"Day 3: Sandhya Arghya (Standing in river waters at sunset holding bamboo Soop loaded with Thekua, sugarcane, and daak fruits)",
			"Day 4: Usha Arghya (Pre-dawn offering to the rising Sun, followed by touching elders' feet and breaking the 36-hr Nirjala fast)"
		],
		pujaVidhi: "Wash bamboo baskets (Daura). Arrange Thekua, Kasar, seasonal fruits, coconut, and radish. Light ghee lamps floating in water and chant the Aditya Hridaya Stotra.",
		dietaryRules: {
			allowed: ["No food or water during the 36-hour fasting phase until Usha Arghya concludes"],
			prohibited: ["Any salt, common spices, or grains during the fast", "Using footwear near the puja area"]
		}
	},
	{
		id: "devutthana-ekadashi-2027",
		name: "Devutthana Ekadashi (Prabodhini Ekadashi)",
		nameHi: "देवउठनी एकादशी (प्रबोधिनी एकादशी)",
		nameRegional: {
			mr: "कार्तिकी एकादशी (तुळशी विवाह)",
			gu: "દેવઉઠી એકાદશી",
			te: "ప్రబోధిని ఏకాదశి"
		},
		category: "ekadashi",
		monthIndex: 10,
		gregorianDate: "2027-11-10",
		dayOfWeek: "Wednesday",
		tithiText: "Kartika Shukla Ekadashi",
		paksha: "Shukla",
		deity: "Bhagwan Vishnu & Devi Tulsi",
		fastingType: "Phalahar (Fruits & Milk)",
		paranaTime: "06:42 AM to 08:51 AM (Nov 11)",
		scripturalReference: "Skanda Purana & Padma Purana (Uttara Khanda)",
		significance: "Lord Vishnu awakens from his four-month yogic slumber. Concludes Chaturmas and signals the official opening of the sacred Hindu wedding season. Marks the holy Tulsi Vivah.",
		sankalpaMantra: {
			sanskrit: "उत्तिष्ठोत्तिष्ठ गोविन्द त्यज निद्रां जगत्पते। त्वयि सुप्ते जगन्नाथ जगत् सुप्तं भवेदिदम्॥",
			transliteration: "Uttiṣṭhottiṣṭha govinda tyaja nidrāṁ jagatpate. Tvayi supte jagannātha jagat suptaṁ bhavedidam.",
			meaning: "Awaken, awaken O Govinda! Arise from Your cosmic slumber, O Lord of creation! When You wake, all worlds awaken to vitality and light."
		},
		rituals: [
			"Drawing footprints of Lord Vishnu from the house entrance to the inner mandir using rice paste",
			"Erecting a sugarcane mandap around the holy Tulsi plant",
			"Ceremonial wedding of Devi Tulsi with Shaligram stone / Vishnu idol with vermilion, bridal chunri, and mangalsutra",
			"Lighting 11 diyas around the Tulsi plant and bursting auspicious crackers",
			"Parana next morning after offering jaggery and sugarcane to cows"
		],
		pujaVidhi: "Offer sugarcane, singhara, ber (jujube), sweet potatoes, and amla to Lord Vishnu. Sing awakening kirtans and chant \"Utho Deva, Baitho Deva\".",
		dietaryRules: {
			allowed: [
				"Sugarcane juice",
				"Singhara",
				"Sweet potato",
				"Fruits and dairy"
			],
			prohibited: ["Grains, lentils, and table salt", "Non-vegetarian food"]
		}
	},
	{
		id: "mokshada-ekadashi-2027",
		name: "Mokshada Ekadashi (Gita Jayanti)",
		nameHi: "मोक्षदा एकादशी (गीता जयंती)",
		nameRegional: {
			mr: "मोक्षदा एकादशी",
			gu: "મોક્ષદા એકાદશી",
			te: "మోక్షదా ఏకాదశి"
		},
		category: "ekadashi",
		monthIndex: 11,
		gregorianDate: "2027-12-09",
		dayOfWeek: "Thursday",
		tithiText: "Margashirsha Shukla Ekadashi",
		paksha: "Shukla",
		deity: "Lord Shri Krishna & Srimad Bhagavad Gita",
		fastingType: "Phalahar (Fruits & Milk)",
		paranaTime: "07:04 AM to 09:12 AM (Dec 10)",
		scripturalReference: "Brahmanda Purana & Mahabharata (Bhisma Parva)",
		significance: "Commemorates the auspicious day Bhagwan Krishna revealed the 700 verses of Srimad Bhagavad Gita to Arjuna on the battlefield of Kurukshetra. Fasting delivers departed ancestors directly to Vaikuntha.",
		sankalpaMantra: {
			sanskrit: "मोक्षदायाः प्रसादेन सर्वपापक्षयो भवेत्। भगवद्गीतापठनेन विष्णोः पदमवाप्नुयाम्॥",
			transliteration: "Mokṣadāyāḥ prasādena sarvapāpakṣayo bhavet. Bhagavadgītāpaṭhanena viṣṇoḥ padamavāpnuyām.",
			meaning: "By the grace of Mokshada Ekadashi, may all sins dissolve. Through reciting the holy Bhagavad Gita, may I attain the eternal abode of Lord Vishnu."
		},
		rituals: [
			"Complete reading or chanting of select chapters of the Srimad Bhagavad Gita",
			"Distributing copies of the Bhagavad Gita as sacred gift to students and seekers",
			"Worshipping Lord Krishna with Tulsi leaves, butter, and fragrant incense",
			"Performing Tarpan for departed ancestors praying for their elevation to higher worlds",
			"Night-long meditation on the teachings of Karma Yoga and Bhakti Yoga"
		],
		pujaVidhi: "Clean the altar, place the Bhagavad Gita scripture on a red cloth with flower garlands. Offer incense, lamp, and fruits, followed by Gita Aarti.",
		dietaryRules: {
			allowed: [
				"Fruits, milk, dry fruits",
				"Sabudana and Kuttu",
				"Sendha Namak"
			],
			prohibited: ["Grains, lentils, and pulses", "Onion, garlic, and non-satvik foods"]
		}
	},
	{
		id: "dattatreya-jayanti-vrat-2027",
		name: "Dattatreya Jayanti Vrat",
		nameHi: "दत्तात्रेय जयंती व्रत",
		nameRegional: {
			mr: "दत्त जयंती व्रत",
			gu: "દત્તાત્રેય જયંતી",
			te: "దత్తాత్రేయ జయంతి"
		},
		category: "purnima",
		monthIndex: 11,
		gregorianDate: "2027-12-13",
		dayOfWeek: "Monday",
		tithiText: "Margashirsha Shukla Purnima",
		paksha: "Shukla",
		deity: "Lord Dattatreya (Trimurti Incarnation: Brahma, Vishnu, Shiva)",
		fastingType: "Phalahar (Fruits & Milk)",
		moonriseTime: "05:30 PM",
		scripturalReference: "Shandilya Upanishad, Markandeya Purana & Guru Charitra",
		significance: "Appearance day of Lord Dattatreya, born to Sage Atri and Mata Anasuya. He embodies the Supreme Guru uniting creation, preservation, and dissolution. Eradicates ancestral curses (Pitru Dosha).",
		sankalpaMantra: {
			sanskrit: "दिगम्बराय विद्महे अवधूताय धीमहि तन्नो दत्तः प्रचोदयात्॥",
			transliteration: "Digambarāya vidmahe avadhūtāya dhīmahi tanno dattaḥ pracodayāt.",
			meaning: "We meditate on the celestial Digambara Avadhuta Dattatreya. May that Supreme Preceptor inspire our intellect and guide us on the path of truth."
		},
		rituals: [
			"Early morning bath and performing Abhishek with cow milk and sandalwood",
			"Continuous continuous chant of \"Digambara Digambara Shripada Vallabha Digambara\"",
			"Reading chapters of Shri Guru Charitra with devotion",
			"Offering Padapuja to Lord Dattatreya's holy Padukas",
			"Feeding stray dogs (representing the 4 Vedas) and cows before sunset"
		],
		pujaVidhi: "Offer yellow flowers, sweet Sheera, and Panchamrit. Light seven-wick lamp and chant Dattatreya Ashtakam.",
		dietaryRules: {
			allowed: ["Satvik phalahar, milk, and nuts", "Sweet Sheera prasad post evening puja"],
			prohibited: ["Grains, salt before sunset", "Tamasic food"]
		}
	}
];
function getVratsForMonth(monthIndex) {
	return MONTHLY_VRATS_2027.filter((v) => v.monthIndex === monthIndex);
}
// src/data/regionalCalendarEngine.ts
function normalizeRegionKey(rawKey) {
	const clean = (rawKey || "").toLowerCase().trim();
	if (clean === "gujarat" || clean === "gujarati") return "gujarati";
	if (clean === "bangla" || clean === "bengali") return "bengali";
	if (clean === "oriya" || clean === "odia") return "odia";
	if (clean === "kannad" || clean === "kannada") return "kannada";
	if (clean === "kerala" || clean === "malayalam") return "malayalam";
	if (clean === "tamil" || clean === "tamilnadu") return "tamil";
	if (clean === "telugu" || clean === "andhra") return "telugu";
	if (clean === "punjab" || clean === "punjabi") return "punjabi";
	if (clean === "hindi" || clean === "north-india") return "hindi";
	if (clean === "assam" || clean === "assamese") return "assamese";
	return "marathi";
}
var REGIONAL_WEEKDAYS = {
	marathi: [
		{
			en: "Sun",
			native: "रविवार",
			short: "रवि"
		},
		{
			en: "Mon",
			native: "सोमवार",
			short: "सोम"
		},
		{
			en: "Tue",
			native: "मंगळवार",
			short: "मंगळ"
		},
		{
			en: "Wed",
			native: "बुधवार",
			short: "बुध"
		},
		{
			en: "Thu",
			native: "गुरुवार",
			short: "गुरू"
		},
		{
			en: "Fri",
			native: "शुक्रवार",
			short: "शुक्र"
		},
		{
			en: "Sat",
			native: "शनिवार",
			short: "शनि"
		}
	],
	gujarati: [
		{
			en: "Sun",
			native: "રવિવાર",
			short: "રવિ"
		},
		{
			en: "Mon",
			native: "સોમવાર",
			short: "સોમ"
		},
		{
			en: "Tue",
			native: "મંગળવાર",
			short: "મંગળ"
		},
		{
			en: "Wed",
			native: "બુધવાર",
			short: "બુધ"
		},
		{
			en: "Thu",
			native: "ગુરુવાર",
			short: "ગુરુ"
		},
		{
			en: "Fri",
			native: "શુક્રવાર",
			short: "શુક્ર"
		},
		{
			en: "Sat",
			native: "શનિવાર",
			short: "શનિ"
		}
	],
	telugu: [
		{
			en: "Sun",
			native: "ఆదివారం",
			short: "ఆది"
		},
		{
			en: "Mon",
			native: "సోమవారం",
			short: "సోమ"
		},
		{
			en: "Tue",
			native: "మంగళవారం",
			short: "మంగళ"
		},
		{
			en: "Wed",
			native: "బుధవారం",
			short: "బుధ"
		},
		{
			en: "Thu",
			native: "గురువారం",
			short: "గురు"
		},
		{
			en: "Fri",
			native: "శుక్రవారం",
			short: "శుక్ర"
		},
		{
			en: "Sat",
			native: "శనివారం",
			short: "శని"
		}
	],
	tamil: [
		{
			en: "Sun",
			native: "ஞாயிறு",
			short: "ஞாயி"
		},
		{
			en: "Mon",
			native: "திங்கள்",
			short: "திங்"
		},
		{
			en: "Tue",
			native: "செவ்வாய்",
			short: "செவ்"
		},
		{
			en: "Wed",
			native: "புதன்",
			short: "புதன்"
		},
		{
			en: "Thu",
			native: "வியாழன்",
			short: "வியா"
		},
		{
			en: "Fri",
			native: "வெள்ளி",
			short: "வெள்"
		},
		{
			en: "Sat",
			native: "சனி",
			short: "சனி"
		}
	],
	kannada: [
		{
			en: "Sun",
			native: "ಭಾನುವಾರ",
			short: "ಭಾನು"
		},
		{
			en: "Mon",
			native: "ಸೋಮವಾರ",
			short: "ಸೋಮ"
		},
		{
			en: "Tue",
			native: "ಮಂಗಳವಾರ",
			short: "ಮಂಗಳ"
		},
		{
			en: "Wed",
			native: "ಬುಧವಾರ",
			short: "ಬುಧ"
		},
		{
			en: "Thu",
			native: "ಗುರುವಾರ",
			short: "ಗುರು"
		},
		{
			en: "Fri",
			native: "ಶುಕ್ರವಾರ",
			short: "ಶುಕ್ರ"
		},
		{
			en: "Sat",
			native: "ಶನಿವಾರ",
			short: "ಶನಿ"
		}
	],
	malayalam: [
		{
			en: "Sun",
			native: "ഞായറാഴ്ച",
			short: "ഞായർ"
		},
		{
			en: "Mon",
			native: "തിങ്കളാഴ്ച",
			short: "തിങ്കൾ"
		},
		{
			en: "Tue",
			native: "ചൊവ്വാഴ്ച",
			short: "ചൊവ്വ"
		},
		{
			en: "Wed",
			native: "ബുധനാഴ്ച",
			short: "ബുധൻ"
		},
		{
			en: "Thu",
			native: "വ്യാഴാഴ്ച",
			short: "വ്യാഴം"
		},
		{
			en: "Fri",
			native: "വെള്ളിയാഴ്ച",
			short: "വെള്ളി"
		},
		{
			en: "Sat",
			native: "ശനിയാഴ്ച",
			short: "ശനി"
		}
	],
	bengali: [
		{
			en: "Sun",
			native: "রবিবার",
			short: "রবি"
		},
		{
			en: "Mon",
			native: "সোমবার",
			short: "সোম"
		},
		{
			en: "Tue",
			native: "মঙ্গলবার",
			short: "মঙ্গল"
		},
		{
			en: "Wed",
			native: "বুধবার",
			short: "বুধ"
		},
		{
			en: "Thu",
			native: "বৃহস্পতিবার",
			short: "বৃহঃ"
		},
		{
			en: "Fri",
			native: "শুক্রবার",
			short: "শুক্র"
		},
		{
			en: "Sat",
			native: "শনিবার",
			short: "শনি"
		}
	],
	odia: [
		{
			en: "Sun",
			native: "ରବିବାର",
			short: "ରବି"
		},
		{
			en: "Mon",
			native: "ସୋମବାର",
			short: "ସୋମ"
		},
		{
			en: "Tue",
			native: "ମଙ୍ଗଳବାର",
			short: "ମଙ୍ଗଳ"
		},
		{
			en: "Wed",
			native: "ବୁଧବାର",
			short: "ବୁଧ"
		},
		{
			en: "Thu",
			native: "ଗୁରୁବାର",
			short: "ଗୁରୁ"
		},
		{
			en: "Fri",
			native: "ଶୁକ୍ରବାର",
			short: "ଶୁକ୍ର"
		},
		{
			en: "Sat",
			native: "ଶନିବାର",
			short: "ଶନି"
		}
	],
	hindi: [
		{
			en: "Sun",
			native: "रविवार",
			short: "रवि"
		},
		{
			en: "Mon",
			native: "सोमवार",
			short: "सोम"
		},
		{
			en: "Tue",
			native: "मंगलवार",
			short: "मंगल"
		},
		{
			en: "Wed",
			native: "बुधवार",
			short: "बुध"
		},
		{
			en: "Thu",
			native: "गुरुवार",
			short: "गुरु"
		},
		{
			en: "Fri",
			native: "शुक्रवार",
			short: "शुक्र"
		},
		{
			en: "Sat",
			native: "शनिवार",
			short: "शनि"
		}
	],
	punjabi: [
		{
			en: "Sun",
			native: "ਐਤਵਾਰ",
			short: "ਐਤ"
		},
		{
			en: "Mon",
			native: "ਸੋਮਵਾਰ",
			short: "ਸੋਮ"
		},
		{
			en: "Tue",
			native: "ਮੰਗਲਵਾਰ",
			short: "ਮੰਗਲ"
		},
		{
			en: "Wed",
			native: "ਬੁੱਧਵਾਰ",
			short: "ਬੁੱਧ"
		},
		{
			en: "Thu",
			native: "ਵੀਰਵਾਰ",
			short: "ਵੀਰ"
		},
		{
			en: "Fri",
			native: "ਸ਼ੁੱਕਰਵਾਰ",
			short: "ਸ਼ੁੱਕਰ"
		},
		{
			en: "Sat",
			native: "ਸ਼ਨੀਵਾਰ",
			short: "ਸ਼ਨੀ"
		}
	],
	assamese: [
		{
			en: "Sun",
			native: "দেওবাৰ",
			short: "দেও"
		},
		{
			en: "Mon",
			native: "সোমবাৰ",
			short: "সোম"
		},
		{
			en: "Tue",
			native: "মঙলবাৰ",
			short: "মঙল"
		},
		{
			en: "Wed",
			native: "বুধবাৰ",
			short: "বুধ"
		},
		{
			en: "Thu",
			native: "বৃহস্পতিবাৰ",
			short: "বৃহঃ"
		},
		{
			en: "Fri",
			native: "শুক্ৰবাৰ",
			short: "শুক্ৰ"
		},
		{
			en: "Sat",
			native: "শনিবাৰ",
			short: "শনি"
		}
	]
};
var REGIONAL_MONTH_MAPPINGS = {
	marathi: [
		{
			gregorianIndex: 0,
			gregorianName: "January",
			regionalMasaEn: "Pausha - Magha",
			regionalMasaNative: "पौष - माघ",
			festivalsHighlight: "मकर संक्रांत, षट्तिला एकादशी"
		},
		{
			gregorianIndex: 1,
			gregorianName: "February",
			regionalMasaEn: "Magha - Phalguna",
			regionalMasaNative: "माघ - फाल्गुन",
			festivalsHighlight: "महाशिवरात्री, विजया एकादशी"
		},
		{
			gregorianIndex: 2,
			gregorianName: "March",
			regionalMasaEn: "Phalguna - Chaitra",
			regionalMasaNative: "फाल्गुन - चैत्र",
			festivalsHighlight: "होळी, धुलीवंदन, गुढीपाडवा (नववर्ष)"
		},
		{
			gregorianIndex: 3,
			gregorianName: "April",
			regionalMasaEn: "Chaitra - Vaishakha",
			regionalMasaNative: "चैत्र - वैशाख",
			festivalsHighlight: "श्री रामनवमी, हनुमान जयंती, अक्षय्य तृतीया"
		},
		{
			gregorianIndex: 4,
			gregorianName: "May",
			regionalMasaEn: "Vaishakha - Jyeshtha",
			regionalMasaNative: "वैशाख - ज्येष्ठ",
			festivalsHighlight: "मोहिनी एकादशी, बुद्ध पौर्णिमा"
		},
		{
			gregorianIndex: 5,
			gregorianName: "June",
			regionalMasaEn: "Jyeshtha - Ashadha",
			regionalMasaNative: "ज्येष्ठ - आषाढ",
			festivalsHighlight: "वटपौर्णिमा, निर्जला एकादशी"
		},
		{
			gregorianIndex: 6,
			gregorianName: "July",
			regionalMasaEn: "Ashadha - Shravana",
			regionalMasaNative: "आषाढ - श्रावण",
			festivalsHighlight: "आषाढी एकादशी (पंढरपूर वारी), गुरुपौर्णिमा"
		},
		{
			gregorianIndex: 7,
			gregorianName: "August",
			regionalMasaEn: "Shravana - Bhadrapada",
			regionalMasaNative: "श्रावण - भाद्रपद",
			festivalsHighlight: "नागपंचमी, नारळी पौर्णिमा, गोकुळाष्टमी"
		},
		{
			gregorianIndex: 8,
			gregorianName: "September",
			regionalMasaEn: "Bhadrapada - Ashwin",
			regionalMasaNative: "भाद्रपद - अश्विन",
			festivalsHighlight: "गणेशोत्सव, अनंत चतुर्दशी, पितृपक्ष"
		},
		{
			gregorianIndex: 9,
			gregorianName: "October",
			regionalMasaEn: "Ashwin - Kartika",
			regionalMasaNative: "अश्विन - कार्तिक",
			festivalsHighlight: "घटस्थापना, दसरा, कोजागिरी, दिवाळी"
		},
		{
			gregorianIndex: 10,
			gregorianName: "November",
			regionalMasaEn: "Kartika - Margashirsha",
			regionalMasaNative: "कार्तिक - मार्गशीर्ष",
			festivalsHighlight: "भाऊबीज, तुळशी विवाह, कार्तिकी एकादशी"
		},
		{
			gregorianIndex: 11,
			gregorianName: "December",
			regionalMasaEn: "Margashirsha - Pausha",
			regionalMasaNative: "मार्गशीर्ष - पौष",
			festivalsHighlight: "मार्गशीर्ष गुरुवार, दत्त जयंती, मोक्षदा एकादशी"
		}
	],
	gujarati: [
		{
			gregorianIndex: 0,
			gregorianName: "January",
			regionalMasaEn: "Posh - Maha",
			regionalMasaNative: "પોષ - મહા",
			festivalsHighlight: "ઉત્તરાયણ (પતંગોત્સવ), વાસી ઉત્તરાયણ"
		},
		{
			gregorianIndex: 1,
			gregorianName: "February",
			regionalMasaEn: "Maha - Fagan",
			regionalMasaNative: "મહા - ફાગણ",
			festivalsHighlight: "મહાશિવરાત્રી, જયા એકાદશી"
		},
		{
			gregorianIndex: 2,
			gregorianName: "March",
			regionalMasaEn: "Fagan - Chaitra",
			regionalMasaNative: "ફાગણ - ચૈત્ર",
			festivalsHighlight: "હોળી, ધુળેટી, ચેટી ચાંદ"
		},
		{
			gregorianIndex: 3,
			gregorianName: "April",
			regionalMasaEn: "Chaitra - Vaishakh",
			regionalMasaNative: "ચૈત્ર - વૈશાખ",
			festivalsHighlight: "રામ નવમી, મહાવીર જયંતી, અક્ષય તૃતીયા"
		},
		{
			gregorianIndex: 4,
			gregorianName: "May",
			regionalMasaEn: "Vaishakh - Jeth",
			regionalMasaNative: "વૈશાખ - જેઠ",
			festivalsHighlight: "નરસિંહ જયંતી, બુદ્ધ પૂર્ણિમા"
		},
		{
			gregorianIndex: 5,
			gregorianName: "June",
			regionalMasaEn: "Jeth - Ashadh",
			regionalMasaNative: "જેઠ - અષાઢ",
			festivalsHighlight: "વટ સાવિત્રી, ગંગા દશેરા"
		},
		{
			gregorianIndex: 6,
			gregorianName: "July",
			regionalMasaEn: "Ashadh - Shravan",
			regionalMasaNative: "અષાઢ - શ્રાવણ",
			festivalsHighlight: "જગન્નાથ રથયાત્રા, દેવપોઢી એકાદશી"
		},
		{
			gregorianIndex: 7,
			gregorianName: "August",
			regionalMasaEn: "Shravan - Bhadarvo",
			regionalMasaNative: "શ્રાવણ - ભાદરવો",
			festivalsHighlight: "જન્માષ્ટમી, રક્ષાબંધન, રાંધણ છઠ"
		},
		{
			gregorianIndex: 8,
			gregorianName: "September",
			regionalMasaEn: "Bhadarvo - Aaso",
			regionalMasaNative: "ભાદરવો - આસો",
			festivalsHighlight: "ગણેશ ચતુર્થી, શ્રાદ્ધ પક્ષ (પિતૃપક્ષ)"
		},
		{
			gregorianIndex: 9,
			gregorianName: "October",
			regionalMasaEn: "Aaso - Kartak",
			regionalMasaNative: "આસો - કારતક",
			festivalsHighlight: "નવરાત્રિ ગરબા, દશેરા, શરદ પૂનમ, દિવાળી"
		},
		{
			gregorianIndex: 10,
			gregorianName: "November",
			regionalMasaEn: "Kartak - Magshar",
			regionalMasaNative: "કારતક - માગશર",
			festivalsHighlight: "બેસતું વર્ષ (નવું વર્ષ), લાભ પાંચમ, દેવ દિવાળી"
		},
		{
			gregorianIndex: 11,
			gregorianName: "December",
			regionalMasaEn: "Magshar - Posh",
			regionalMasaNative: "માગશર - પોષ",
			festivalsHighlight: "ગીતા જયંતી, મોક્ષદા એકાદશી"
		}
	],
	telugu: [
		{
			gregorianIndex: 0,
			gregorianName: "January",
			regionalMasaEn: "Pushyamu - Maghamu",
			regionalMasaNative: "పుష్యము - మాఘము",
			festivalsHighlight: "మకర సంక్రాంతి, భోగి, కనుమ"
		},
		{
			gregorianIndex: 1,
			gregorianName: "February",
			regionalMasaEn: "Maghamu - Phalgunamu",
			regionalMasaNative: "మాఘము - ఫాల్గుణము",
			festivalsHighlight: "మహా శివరాత్రి, భీష్మ ఏకాదశి"
		},
		{
			gregorianIndex: 2,
			gregorianName: "March",
			regionalMasaEn: "Phalgunamu - Chaitramu",
			regionalMasaNative: "ఫాల్గుణము - చైత్రము",
			festivalsHighlight: "ఉగాది (తెలుగు నూతన సంవత్సరం), హోలీ"
		},
		{
			gregorianIndex: 3,
			gregorianName: "April",
			regionalMasaEn: "Chaitramu - Vaishakhamu",
			regionalMasaNative: "చైత్రము - వైశాఖము",
			festivalsHighlight: "శ్రీరామ నవమి, హనుమాన్ జయంతి"
		},
		{
			gregorianIndex: 4,
			gregorianName: "May",
			regionalMasaEn: "Vaishakhamu - Jyeshthamu",
			regionalMasaNative: "వైశాఖము - జ్యేష్ఠము",
			festivalsHighlight: "నృసింహ జయంతి, అక్షయ తృతీయ"
		},
		{
			gregorianIndex: 5,
			gregorianName: "June",
			regionalMasaEn: "Jyeshthamu - Ashadhamu",
			regionalMasaNative: "జ్యేష్ఠము - ఆషాఢము",
			festivalsHighlight: "ఏరువాక పున్నమి, బోనాలు ఆరంభం"
		},
		{
			gregorianIndex: 6,
			gregorianName: "July",
			regionalMasaEn: "Ashadhamu - Shravanamu",
			regionalMasaNative: "ఆషాఢము - శ్రావణము",
			festivalsHighlight: "తొలి ఏకాదశి, గురు పౌర్ణమి, బోనాల జాతర"
		},
		{
			gregorianIndex: 7,
			gregorianName: "August",
			regionalMasaEn: "Shravanamu - Bhadrapadamu",
			regionalMasaNative: "శ్రావణము - భాద్రపదము",
			festivalsHighlight: "వరలక్ష్మీ వ్రతం, శ్రీ కృష్ణాష్టమి"
		},
		{
			gregorianIndex: 8,
			gregorianName: "September",
			regionalMasaEn: "Bhadrapadamu - Ashvayujamu",
			regionalMasaNative: "భాద్రపదము - ఆశ్వయుజము",
			festivalsHighlight: "వినాయక చవితి, బతుకమ్మ ఆరంభం"
		},
		{
			gregorianIndex: 9,
			gregorianName: "October",
			regionalMasaEn: "Ashvayujamu - Karthikamu",
			regionalMasaNative: "ఆశ్వయుజము - కార్తీకము",
			festivalsHighlight: "సద్దుల బతుకమ్మ, విజయదశమి, దీపావళి"
		},
		{
			gregorianIndex: 10,
			gregorianName: "November",
			regionalMasaEn: "Karthikamu - Margashiramu",
			regionalMasaNative: "కార్తీకము - మార్గశిరము",
			festivalsHighlight: "కార్తీక పౌర్ణమి, నాగుల చవితి, క్షీరాబ్ది ద్వాదశి"
		},
		{
			gregorianIndex: 11,
			gregorianName: "December",
			regionalMasaEn: "Margashiramu - Pushyamu",
			regionalMasaNative: "మార్గశిరము - పుష్యము",
			festivalsHighlight: "వైకుంఠ ఏకాదశి, ముక్కోటి ఏకాదశి"
		}
	],
	tamil: [
		{
			gregorianIndex: 0,
			gregorianName: "January",
			regionalMasaEn: "Margazhi - Thai",
			regionalMasaNative: "மார்கழி - தை",
			festivalsHighlight: "தை பொங்கல், தைப்பூசம், மாட்டுப் பொங்கல்"
		},
		{
			gregorianIndex: 1,
			gregorianName: "February",
			regionalMasaEn: "Thai - Masi",
			regionalMasaNative: "தை - மாசி",
			festivalsHighlight: "மகா சிவராத்திரி, மாசி மகம்"
		},
		{
			gregorianIndex: 2,
			gregorianName: "March",
			regionalMasaEn: "Masi - Panguni",
			regionalMasaNative: "மாசி - பங்குனி",
			festivalsHighlight: "பங்குனி உத்திரம், காரடையான் நோன்பு"
		},
		{
			gregorianIndex: 3,
			gregorianName: "April",
			regionalMasaEn: "Panguni - Chittirai",
			regionalMasaNative: "பங்குனி - சித்திரை",
			festivalsHighlight: "தமிழ்ப் புத்தாண்டு (சித்திரை 1), சித்ரா பௌர்ணமி"
		},
		{
			gregorianIndex: 4,
			gregorianName: "May",
			regionalMasaEn: "Chittirai - Vaikasi",
			regionalMasaNative: "சித்திரை - வைகாசி",
			festivalsHighlight: "வைகாசி விசாகம், நரசிம்ம ஜெயந்தி"
		},
		{
			gregorianIndex: 5,
			gregorianName: "June",
			regionalMasaEn: "Vaikasi - Aani",
			regionalMasaNative: "வைகாசி - ஆனி",
			festivalsHighlight: "ஆனி உத்திரம், காரைக்கால் அம்மையார் மாங்கனி"
		},
		{
			gregorianIndex: 6,
			gregorianName: "July",
			regionalMasaEn: "Aani - Aadi",
			regionalMasaNative: "ஆனி - ஆடி",
			festivalsHighlight: "ஆடிப்பெருக்கு, ஆடி அமாவாசை, ஆடிப் பூரம்"
		},
		{
			gregorianIndex: 7,
			gregorianName: "August",
			regionalMasaEn: "Aadi - Aavani",
			regionalMasaNative: "ஆடி - ஆவணி",
			festivalsHighlight: "ஆவணி அவிட்டம், வரலட்சுமி விரதம், கோகுலாஷ்டமி"
		},
		{
			gregorianIndex: 8,
			gregorianName: "September",
			regionalMasaEn: "Aavani - Purattasi",
			regionalMasaNative: "ஆவணி - புரட்டாசி",
			festivalsHighlight: "விநாயகர் சதுர்த்தி, புரட்டாசி சனி விரதம்"
		},
		{
			gregorianIndex: 9,
			gregorianName: "October",
			regionalMasaEn: "Purattasi - Aippasi",
			regionalMasaNative: "புரட்டாசி - ஐப்பசி",
			festivalsHighlight: "நவராத்திரி, சரஸ்வதி பூஜை, விஜயதசமி, தீபாவளி"
		},
		{
			gregorianIndex: 10,
			gregorianName: "November",
			regionalMasaEn: "Aippasi - Karthigai",
			regionalMasaNative: "ஐப்பசி - கார்த்திகை",
			festivalsHighlight: "ஸ்கந்த சஷ்டி (சூரசம்ஹாரம்), கார்த்திகை தீபம்"
		},
		{
			gregorianIndex: 11,
			gregorianName: "December",
			regionalMasaEn: "Karthigai - Margazhi",
			regionalMasaNative: "கார்த்திகை - மார்கழி",
			festivalsHighlight: "வைகுண்ட ஏகாதசி, ஆருத்ரா தரிசனம்"
		}
	],
	kannada: [
		{
			gregorianIndex: 0,
			gregorianName: "January",
			regionalMasaEn: "Pushya - Magha",
			regionalMasaNative: "ಪುಷ್ಯ - ಮಾಘ",
			festivalsHighlight: "ಮಕರ ಸಂಕ್ರಾಂತಿ (ಸುಗ್ಗಿ ಹಬ್ಬ)"
		},
		{
			gregorianIndex: 1,
			gregorianName: "February",
			regionalMasaEn: "Magha - Phalguna",
			regionalMasaNative: "ಮಾಘ - ಫಾಲ್ಗುಣ",
			festivalsHighlight: "ಮಹಾ ಶಿವರಾತ್ರಿ, ಭೀಷ್ಮ ಏಕಾದಶಿ"
		},
		{
			gregorianIndex: 2,
			gregorianName: "March",
			regionalMasaEn: "Phalguna - Chaitra",
			regionalMasaNative: "ಫಾಲ್ಗುಣ - ಚೈತ್ರ",
			festivalsHighlight: "ಯುಗಾದಿ (ಹೊಸ ವರ್ಷ), ಕಾಮನ ಹಬ್ಬ (ಹೋಳಿ)"
		},
		{
			gregorianIndex: 3,
			gregorianName: "April",
			regionalMasaEn: "Chaitra - Vaishakha",
			regionalMasaNative: "ಚೈತ್ರ - ವೈಶಾಖ",
			festivalsHighlight: "ಶ್ರೀ ರಾಮನವಮಿ, ಬೆಂಗಳೂರು ಕರಗ, ಹನುಮ ಜಯಂತಿ"
		},
		{
			gregorianIndex: 4,
			gregorianName: "May",
			regionalMasaEn: "Vaishakha - Jyeshtha",
			regionalMasaNative: "ವೈಶಾಖ - ಜ್ಯೇಷ್ಠ",
			festivalsHighlight: "ಅಕ್ಷಯ ತೃತೀಯ, ಬಸವ ಜಯಂತಿ"
		},
		{
			gregorianIndex: 5,
			gregorianName: "June",
			regionalMasaEn: "Jyeshtha - Ashadha",
			regionalMasaNative: "ಜ್ಯೇಷ್ಠ - ಆಷಾಢ",
			festivalsHighlight: "ವಟ ಸಾವಿತ್ರಿ ವ್ರತ"
		},
		{
			gregorianIndex: 6,
			gregorianName: "July",
			regionalMasaEn: "Ashadha - Shravana",
			regionalMasaNative: "ಆಷಾಢ - ಶ್ರಾವಣ",
			festivalsHighlight: "ಪ್ರಥಮ ಏಕಾದಶಿ, ಗುರು ಪೂರ್ಣಿಮಾ"
		},
		{
			gregorianIndex: 7,
			gregorianName: "August",
			regionalMasaEn: "Shravana - Bhadrapada",
			regionalMasaNative: "ಶ್ರಾವಣ - ಭಾದ್ರಪದ",
			festivalsHighlight: "ವರಮಹಾಲಕ್ಷ್ಮೀ ವ್ರತ, ಕೃಷ್ಣ ಜನ್ಮಾಷ್ಟಮಿ"
		},
		{
			gregorianIndex: 8,
			gregorianName: "September",
			regionalMasaEn: "Bhadrapada - Ashwayuja",
			regionalMasaNative: "ಭಾದ್ರಪದ - ಆಶ್ವಯುಜ",
			festivalsHighlight: "ಗೌರಿ ಹಬ್ಬ, ಗಣೇಶ ಚತುರ್ಥಿ"
		},
		{
			gregorianIndex: 9,
			gregorianName: "October",
			regionalMasaEn: "Ashwayuja - Karthika",
			regionalMasaNative: "ಆಶ್ವಯುಜ - ಕಾರ್ತಿಕ",
			festivalsHighlight: "ಮೈಸೂರು ದಸರಾ (ವಿಜಯದಶಮಿ), ದೀಪಾವಳಿ"
		},
		{
			gregorianIndex: 10,
			gregorianName: "November",
			regionalMasaEn: "Karthika - Margashira",
			regionalMasaNative: "ಕಾರ್ತಿಕ - ಮಾರ್ಗಶಿರ",
			festivalsHighlight: "ಬಲಿಪಾಡ್ಯಮಿ, ತುಳಸಿ ಪೂಜೆ, ಕಾರ್ತಿಕ ಪೂರ್ಣಿಮಾ"
		},
		{
			gregorianIndex: 11,
			gregorianName: "December",
			regionalMasaEn: "Margashira - Pushya",
			regionalMasaNative: "ಮಾರ್ಗಶಿರ - ಪುಷ್ಯ",
			festivalsHighlight: "ವೈಕುಂಠ ಏಕಾದಶಿ, ಸುಬ್ರಹ್ಮಣ್ಯ ಷಷ್ಠಿ"
		}
	],
	bengali: [
		{
			gregorianIndex: 0,
			gregorianName: "January",
			regionalMasaEn: "Poush - Magh",
			regionalMasaNative: "পৌষ - মাঘ",
			festivalsHighlight: "পৌষ সংক্রান্তি, গঙ্গা সাগর মেলা"
		},
		{
			gregorianIndex: 1,
			gregorianName: "February",
			regionalMasaEn: "Magh - Falgun",
			regionalMasaNative: "মাঘ - ফাল্গুন",
			festivalsHighlight: "সরস্বতী পূজা (বসন্ত পঞ্চমী), মহাশিবরাত্রি"
		},
		{
			gregorianIndex: 2,
			gregorianName: "March",
			regionalMasaEn: "Falgun - Chaitra",
			regionalMasaNative: "ফাল্গুন - চৈত্র",
			festivalsHighlight: "দোলযাত্রা (বসন্তোৎসব), গৌর পূর্ণিমা"
		},
		{
			gregorianIndex: 3,
			gregorianName: "April",
			regionalMasaEn: "Chaitra - Boishakh",
			regionalMasaNative: "চৈত্র - বৈশাখ",
			festivalsHighlight: "পয়লা বৈশাখ (শুভ নববর্ষ ১৪৩৪), চড়ক পূজা"
		},
		{
			gregorianIndex: 4,
			gregorianName: "May",
			regionalMasaEn: "Boishakh - Joishtho",
			regionalMasaNative: "বৈশাখ - জ্যৈষ্ঠ",
			festivalsHighlight: "রবীন্দ্র জয়ন্তী, বুদ্ধ পূর্ণিমা"
		},
		{
			gregorianIndex: 5,
			gregorianName: "June",
			regionalMasaEn: "Joishtho - Ashar",
			regionalMasaNative: "জ্যৈষ্ঠ - আষাঢ়",
			festivalsHighlight: "জামাই ষষ্ঠী, স্নানযাত্রা"
		},
		{
			gregorianIndex: 6,
			gregorianName: "July",
			regionalMasaEn: "Ashar - Srabon",
			regionalMasaNative: "আষাঢ় - শ্রাবণ",
			festivalsHighlight: "রথযাত্রা, উল্টো রথ, গুরু পূর্ণিমা"
		},
		{
			gregorianIndex: 7,
			gregorianName: "August",
			regionalMasaEn: "Srabon - Bhadro",
			regionalMasaNative: "শ্রাবণ - ভাদ্র",
			festivalsHighlight: "ঝুলনযাত্রা, মনসা পূজা, জন্মাষ্টমী"
		},
		{
			gregorianIndex: 8,
			gregorianName: "September",
			regionalMasaEn: "Bhadro - Ashwin",
			regionalMasaNative: "ভাদ্র - আশ্বিন",
			festivalsHighlight: "বিশ্বকর্মা পূজা, মহালয়া"
		},
		{
			gregorianIndex: 9,
			gregorianName: "October",
			regionalMasaEn: "Ashwin - Kartik",
			regionalMasaNative: "আশ্বিন - কার্তিক",
			festivalsHighlight: "শ্রী শ্রী দুর্গোৎসব (মহাসপ্তমী-দশমী), কোজাগরী লক্ষ্মী পূজা, কালীপূজা"
		},
		{
			gregorianIndex: 10,
			gregorianName: "November",
			regionalMasaEn: "Kartik - Aghrohayon",
			regionalMasaNative: "কার্তিক - অগ্রহায়ণ",
			festivalsHighlight: "ভ্রাতৃদ্বিতীয়া (ভাইফোঁটা), জগদ্ধাত্রী পূজা, রাসযাত্রা"
		},
		{
			gregorianIndex: 11,
			gregorianName: "December",
			regionalMasaEn: "Aghrohayon - Poush",
			regionalMasaNative: "অগ্রহায়ণ - পৌষ",
			festivalsHighlight: "নবান্ন উৎসব, গীতা জয়ন্তী"
		}
	],
	malayalam: [
		{
			gregorianIndex: 0,
			gregorianName: "January",
			regionalMasaEn: "Dhanu - Makaram",
			regionalMasaNative: "ധനു - മകരം",
			festivalsHighlight: "മകരവിളക്ക് (ശബരിമല), തൈപ്പൂയം"
		},
		{
			gregorianIndex: 1,
			gregorianName: "February",
			regionalMasaEn: "Makaram - Kumbham",
			regionalMasaNative: "മകരം - കുംഭം",
			festivalsHighlight: "മഹാശിവരാത്രി, ആറ്റുകാൽ പൊങ്കാല"
		},
		{
			gregorianIndex: 2,
			gregorianName: "March",
			regionalMasaEn: "Kumbham - Meenam",
			regionalMasaNative: "കുംഭം - മീനം",
			festivalsHighlight: "ആറാട്ട്, മീനഭരണി"
		},
		{
			gregorianIndex: 3,
			gregorianName: "April",
			regionalMasaEn: "Meenam - Medam",
			regionalMasaNative: "മീനം - മേടം",
			festivalsHighlight: "വിഷു (മേട സംക്രമം), തൃശൂർ പൂരം"
		},
		{
			gregorianIndex: 4,
			gregorianName: "May",
			regionalMasaEn: "Medam - Edavam",
			regionalMasaNative: "മേടം - ഇടവം",
			festivalsHighlight: "ശങ്കര ജയന്തി, ബുദ്ധപൂർണിമ"
		},
		{
			gregorianIndex: 5,
			gregorianName: "June",
			regionalMasaEn: "Edavam - Mithunam",
			regionalMasaNative: "ഇടവം - മിഥുനം",
			festivalsHighlight: "ഓച്ചിറക്കളി"
		},
		{
			gregorianIndex: 6,
			gregorianName: "July",
			regionalMasaEn: "Mithunam - Karkidakam",
			regionalMasaNative: "മിഥുനം - കർക്കടകം",
			festivalsHighlight: "കർക്കിടക വാവ് ബലി, രാമായണ മാസാചരണം"
		},
		{
			gregorianIndex: 7,
			gregorianName: "August",
			regionalMasaEn: "Karkidakam - Chingam",
			regionalMasaNative: "കർക്കടകം - ചിങ്ങം",
			festivalsHighlight: "ചിങ്ങം 1 (കൊല്ലവർഷാരംഭം), ശ്രീകൃഷ്ണ ജയന്തി"
		},
		{
			gregorianIndex: 8,
			gregorianName: "September",
			regionalMasaEn: "Chingam - Kanni",
			regionalMasaNative: "ചിങ്ങം - കന്നി",
			festivalsHighlight: "തിരുവോണം (ഓണം), വിനായക ചതുർത്ഥി"
		},
		{
			gregorianIndex: 9,
			gregorianName: "October",
			regionalMasaEn: "Kanni - Thulam",
			regionalMasaNative: "കന്നി - തുലാം",
			festivalsHighlight: "നവരാത്രി, ആയുധപൂജ, വിദ്യാരംഭം"
		},
		{
			gregorianIndex: 10,
			gregorianName: "November",
			regionalMasaEn: "Thulam - Vrischikam",
			regionalMasaNative: "തുലാം - വൃശ്ചികം",
			festivalsHighlight: "മണ്ഡലകാലാരംഭം, ദീപാവലി"
		},
		{
			gregorianIndex: 11,
			gregorianName: "December",
			regionalMasaEn: "Vrischikam - Dhanu",
			regionalMasaNative: "വൃശ്ചികം - ധനു",
			festivalsHighlight: "ഗുരുവായൂർ ഏകാദശി, തിരുവാതിര"
		}
	],
	odia: [
		{
			gregorianIndex: 0,
			gregorianName: "January",
			regionalMasaEn: "Pousha - Magha",
			regionalMasaNative: "ପୌଷ - ମାଘ",
			festivalsHighlight: "ମକର ସଂକ୍ରାନ୍ତି, ତ୍ରିବେଣୀ ଅମାବାସ୍ୟା"
		},
		{
			gregorianIndex: 1,
			gregorianName: "February",
			regionalMasaEn: "Magha - Phalguna",
			regionalMasaNative: "ମାଘ - ଫାଲ୍ଗୁନ",
			festivalsHighlight: "ମାଘ ସପ୍ତମୀ (ଚନ୍ଦ୍ରଭାଗା), ଜାଗର (ମହାଶିବରାତ୍ରି)"
		},
		{
			gregorianIndex: 2,
			gregorianName: "March",
			regionalMasaEn: "Phalguna - Chaitra",
			regionalMasaNative: "ଫାଲ୍ଗୁନ - ଚୈତ୍ର",
			festivalsHighlight: "ଦୋଳ ପୂର୍ଣ୍ଣିମା, ହୋଲି"
		},
		{
			gregorianIndex: 3,
			gregorianName: "April",
			regionalMasaEn: "Chaitra - Baisakha",
			regionalMasaNative: "ଚୈତ୍ର - ବୈଶାଖ",
			festivalsHighlight: "ମହା ବିଷୁବ ସଂକ୍ରାନ୍ତି (ପଣା ସଂକ୍ରାନ୍ତି / ଓଡ଼ିଆ ନବବର୍ଷ), ରାମନବମୀ"
		},
		{
			gregorianIndex: 4,
			gregorianName: "May",
			regionalMasaEn: "Baisakha - Jyeshtha",
			regionalMasaNative: "ବୈଶାଖ - ଜ୍ୟେଷ୍ଠ",
			festivalsHighlight: "ଅକ୍ଷୟ ତୃତୀୟା (ରଥ ଅନୁକୂଳ), ଚନ୍ଦନ ଯାତ୍ରା"
		},
		{
			gregorianIndex: 5,
			gregorianName: "June",
			regionalMasaEn: "Jyeshtha - Ashadha",
			regionalMasaNative: "ଜ୍ୟେଷ୍ଠ - ଆଷାଢ଼",
			festivalsHighlight: "ଦେବସ୍ନାନ ପୂର୍ଣ୍ଣିମା, ରଜ ପର୍ବ"
		},
		{
			gregorianIndex: 6,
			gregorianName: "July",
			regionalMasaEn: "Ashadha - Shravana",
			regionalMasaNative: "ଆଷାଢ଼ - ଶ୍ରାବଣ",
			festivalsHighlight: "ପୁରୀ ରଥଯାତ୍ରା, ବାହୁଡ଼ା ଯାତ୍ରା, ସୁନାବେଶ"
		},
		{
			gregorianIndex: 7,
			gregorianName: "August",
			regionalMasaEn: "Shravana - Bhadraba",
			regionalMasaNative: "ଶ୍ରାବଣ - ଭାଦ୍ରବ",
			festivalsHighlight: "ଚିତାଲାଗି ଅମାବାସ୍ୟା, ଝୁଲଣ ଯାତ୍ରା, ଜନ୍ମାଷ୍ଟମୀ"
		},
		{
			gregorianIndex: 8,
			gregorianName: "September",
			regionalMasaEn: "Bhadraba - Aswina",
			regionalMasaNative: "ଭାଦ୍ରବ - ଆଶ୍ୱିନ",
			festivalsHighlight: "ଗଣେଶ ପୂଜା, ନୂଆଖାଇ (ପଶ୍ଚିମ ଓଡ଼ିଶା)"
		},
		{
			gregorianIndex: 9,
			gregorianName: "October",
			regionalMasaEn: "Aswina - Kartika",
			regionalMasaNative: "ଆଶ୍ୱିନ - କାର୍ତ୍ତିକ",
			festivalsHighlight: "ଦୁର୍ଗାପୂଜା, କୁମାର ପୂର୍ଣ୍ଣିମା, କାଳୀପୂଜା, ଦୀପାବଳି"
		},
		{
			gregorianIndex: 10,
			gregorianName: "November",
			regionalMasaEn: "Kartika - Margasira",
			regionalMasaNative: "କାର୍ତ୍ତିକ - ମାର୍ଗଶିର",
			festivalsHighlight: "ରାହାସ ପୂର୍ଣ୍ଣିମା (ବୋଇତ ବନ୍ଦାଣ), ପ୍ରଥମାଷ୍ଟମୀ"
		},
		{
			gregorianIndex: 11,
			gregorianName: "December",
			regionalMasaEn: "Margasira - Pousha",
			regionalMasaNative: "ମାର୍ଗଶିର - ପୌଷ",
			festivalsHighlight: "ମାଣବସା ଗୁରୁବାର, ଧନୁ ସଂକ୍ରାନ୍ତି"
		}
	],
	hindi: [
		{
			gregorianIndex: 0,
			gregorianName: "January",
			regionalMasaEn: "Pausha - Magha",
			regionalMasaNative: "पौष - माघ",
			festivalsHighlight: "मकर संक्रांति, षट्तिला एकादशी"
		},
		{
			gregorianIndex: 1,
			gregorianName: "February",
			regionalMasaEn: "Magha - Phalguna",
			regionalMasaNative: "माघ - फाल्गुन",
			festivalsHighlight: "बसंत पंचमी, महाशिवरात्रि"
		},
		{
			gregorianIndex: 2,
			gregorianName: "March",
			regionalMasaEn: "Phalguna - Chaitra",
			regionalMasaNative: "फाल्गुन - चैत्र",
			festivalsHighlight: "होलिका दहन, होली, चैत्र नवरात्र आरंभ"
		},
		{
			gregorianIndex: 3,
			gregorianName: "April",
			regionalMasaEn: "Chaitra - Vaishakha",
			regionalMasaNative: "चैत्र - वैशाख",
			festivalsHighlight: "राम नवमी, हनुमान जयंती, अक्षय तृतीया"
		},
		{
			gregorianIndex: 4,
			gregorianName: "May",
			regionalMasaEn: "Vaishakha - Jyeshtha",
			regionalMasaNative: "वैशाख - ज्येष्ठ",
			festivalsHighlight: "मोहिनी एकादशी, बुद्ध पूर्णिमा"
		},
		{
			gregorianIndex: 5,
			gregorianName: "June",
			regionalMasaEn: "Jyeshtha - Ashadha",
			regionalMasaNative: "ज्येष्ठ - आषाढ़",
			festivalsHighlight: "गंगा दशहरा, निर्जला एकादशी"
		},
		{
			gregorianIndex: 6,
			gregorianName: "July",
			regionalMasaEn: "Ashadha - Shravana",
			regionalMasaNative: "आषाढ़ - श्रावण",
			festivalsHighlight: "देवशयनी एकादशी, गुरु पूर्णिमा, सावन सोमवार"
		},
		{
			gregorianIndex: 7,
			gregorianName: "August",
			regionalMasaEn: "Shravana - Bhadrapada",
			regionalMasaNative: "श्रावण - भाद्रपद",
			festivalsHighlight: "नाग पंचमी, रक्षाबंधन, कजरी तीज, श्री कृष्ण जन्माष्टमी"
		},
		{
			gregorianIndex: 8,
			gregorianName: "September",
			regionalMasaEn: "Bhadrapada - Ashwin",
			regionalMasaNative: "भाद्रपद - अश्विन",
			festivalsHighlight: "हरतालिका तीज, गणेश जन्मोत्सव, अनंत चतुर्दशी, पितृपक्ष"
		},
		{
			gregorianIndex: 9,
			gregorianName: "October",
			regionalMasaEn: "Ashwin - Kartika",
			regionalMasaNative: "अश्विन - कार्तिक",
			festivalsHighlight: "शारदीय नवरात्रि, दशहरा, करवा चौथ, अहोई अष्टमी, धनतेरस, दिवाली"
		},
		{
			gregorianIndex: 10,
			gregorianName: "November",
			regionalMasaEn: "Kartika - Margashirsha",
			regionalMasaNative: "कार्तिक - मार्गशीर्ष",
			festivalsHighlight: "गोवर्धन पूजा, भाई दूज, छठ पूजा, देवउठनी एकादशी"
		},
		{
			gregorianIndex: 11,
			gregorianName: "December",
			regionalMasaEn: "Margashirsha - Pausha",
			regionalMasaNative: "मार्गशीर्ष - पौष",
			festivalsHighlight: "गीता जयंती, मोक्षदा एकादशी"
		}
	],
	punjabi: [
		{
			gregorianIndex: 0,
			gregorianName: "January",
			regionalMasaEn: "Poh - Magh",
			regionalMasaNative: "ਪੋਹ - ਮਾਘ",
			festivalsHighlight: "ਲੋਹੜੀ, ਮਾਘੀ"
		},
		{
			gregorianIndex: 1,
			gregorianName: "February",
			regionalMasaEn: "Magh - Phaggan",
			regionalMasaNative: "ਮਾਘ - ਫੱਗਣ",
			festivalsHighlight: "ਬਸੰਤ ਪੰਚਮੀ, ਮਹਾਸ਼ਿਵਰਾਤਰੀ"
		},
		{
			gregorianIndex: 2,
			gregorianName: "March",
			regionalMasaEn: "Phaggan - Chet",
			regionalMasaNative: "ਫੱਗਣ - ਚੇਤ",
			festivalsHighlight: "ਹੋਲਾ ਮਹੱਲਾ (ਅਨੰਦਪੁਰ ਸਾਹਿਬ), ਹੋਲੀ"
		},
		{
			gregorianIndex: 3,
			gregorianName: "April",
			regionalMasaEn: "Chet - Vaisakh",
			regionalMasaNative: "ਚੇਤ - ਵਿਸਾਖ",
			festivalsHighlight: "ਵਿਸਾਖੀ (ਖਾਲਸਾ ਸਾਜਨਾ ਦਿਵਸ), ਰਾਮ ਨੌਮੀ"
		},
		{
			gregorianIndex: 4,
			gregorianName: "May",
			regionalMasaEn: "Vaisakh - Jeth",
			regionalMasaNative: "ਵਿਸਾਖ - ਜੇਠ",
			festivalsHighlight: "ਗੁਰੂ ਅਰਜਨ ਦੇਵ ਜੀ ਸ਼ਹੀਦੀ ਦਿਹਾੜਾ"
		},
		{
			gregorianIndex: 5,
			gregorianName: "June",
			regionalMasaEn: "Jeth - Harh",
			regionalMasaNative: "ਜੇਠ - ਹਾੜ",
			festivalsHighlight: "ਨਿਰਜਲਾ ਇਕਾਦਸ਼ੀ"
		},
		{
			gregorianIndex: 6,
			gregorianName: "July",
			regionalMasaEn: "Harh - Sawan",
			regionalMasaNative: "ਹਾੜ - ਸਾਵਣ",
			festivalsHighlight: "ਗੁਰੂ ਹਰਗੋਬਿੰਦ ਸਾਹਿਬ ਜੀ ਪ੍ਰਕਾਸ਼ ਪੁਰਬ"
		},
		{
			gregorianIndex: 7,
			gregorianName: "August",
			regionalMasaEn: "Sawan - Bhadon",
			regionalMasaNative: "ਸਾਵਣ - ਭਾਦੋਂ",
			festivalsHighlight: "ਰੱਖੜੀ (ਰਕਸ਼ਾਬੰਧਨ), ਤੀਆਂ"
		},
		{
			gregorianIndex: 8,
			gregorianName: "September",
			regionalMasaEn: "Bhadon - Assu",
			regionalMasaNative: "ਭਾਦੋਂ - ਅੱਸੂ",
			festivalsHighlight: "ਸ੍ਰੀ ਗੁਰੂ ਗ੍ਰੰਥ ਸਾਹਿਬ ਜੀ ਪਹਿਲਾ ਪ੍ਰਕਾਸ਼ ਪੁਰਬ"
		},
		{
			gregorianIndex: 9,
			gregorianName: "October",
			regionalMasaEn: "Assu - Katak",
			regionalMasaNative: "ਅੱਸੂ - ਕੱਤਕ",
			festivalsHighlight: "ਦੁਸਹਿਰਾ, ਬੰਦੀ ਛੋੜ ਦਿਵਸ, ਦੀਵਾਲੀ"
		},
		{
			gregorianIndex: 10,
			gregorianName: "November",
			regionalMasaEn: "Katak - Magghar",
			regionalMasaNative: "ਕੱਤਕ - ਮੱਘਰ",
			festivalsHighlight: "ਸ੍ਰੀ ਗੁਰੂ ਨਾਨਕ ਦੇਵ ਜੀ ਪ੍ਰਕਾਸ਼ ਪੁਰਬ"
		},
		{
			gregorianIndex: 11,
			gregorianName: "December",
			regionalMasaEn: "Magghar - Poh",
			regionalMasaNative: "ਮੱਘਰ - ਪੋਹ",
			festivalsHighlight: "ਛੋਟੇ ਅਤੇ ਵੱਡੇ ਸਾਹਿਬਜ਼ਾਦਿਆਂ ਦਾ ਸ਼ਹੀਦੀ ਸਪਤਾਹ"
		}
	],
	assamese: [
		{
			gregorianIndex: 0,
			gregorianName: "January",
			regionalMasaEn: "Puh - Magh",
			regionalMasaNative: "পুহ - মাঘ",
			festivalsHighlight: "মাঘ বিহু (ভোগালী বিহু)"
		},
		{
			gregorianIndex: 1,
			gregorianName: "February",
			regionalMasaEn: "Magh - Fagun",
			regionalMasaNative: "মাঘ - ফাগুন",
			festivalsHighlight: "সৰস্বতী পূজা, শিৱৰাত্ৰি"
		},
		{
			gregorianIndex: 2,
			gregorianName: "March",
			regionalMasaEn: "Fagun - Sot",
			regionalMasaNative: "ফাগুন - চ’ত",
			festivalsHighlight: "দৌল যাত্ৰা (হোলি)"
		},
		{
			gregorianIndex: 3,
			gregorianName: "April",
			regionalMasaEn: "Sot - Bohag",
			regionalMasaNative: "চ’ত - ব’হাগ",
			festivalsHighlight: "ব’হাগ বিহু (ৰঙালী বিহু / অসমীয়া নৱবৰ্ষ)"
		},
		{
			gregorianIndex: 4,
			gregorianName: "May",
			regionalMasaEn: "Bohag - Jeth",
			regionalMasaNative: "ব’হাগ - জেঠ",
			festivalsHighlight: "বুদ্ধ পূৰ্ণিমা"
		},
		{
			gregorianIndex: 5,
			gregorianName: "June",
			regionalMasaEn: "Jeth - Ahar",
			regionalMasaNative: "জেঠ - আহাৰ",
			festivalsHighlight: "অম্বুবাচী মেলা (কামাখ্যা ধাম)"
		},
		{
			gregorianIndex: 6,
			gregorianName: "July",
			regionalMasaEn: "Ahar - Saun",
			regionalMasaNative: "আহাৰ - শাওণ",
			festivalsHighlight: "গুৰু পূৰ্ণিমা"
		},
		{
			gregorianIndex: 7,
			gregorianName: "August",
			regionalMasaEn: "Saun - Bhada",
			regionalMasaNative: "শাওণ - ভাদ",
			festivalsHighlight: "শ্ৰীকৃষ্ণ জন্মাষ্টমী, শ্ৰীমন্ত শংকৰদেৱৰ তিথি"
		},
		{
			gregorianIndex: 8,
			gregorianName: "September",
			regionalMasaEn: "Bhada - Ahin",
			regionalMasaNative: "ভাদ - আহিন",
			festivalsHighlight: "মাধৱদেৱৰ তিৰোভাৱ তিথি"
		},
		{
			gregorianIndex: 9,
			gregorianName: "October",
			regionalMasaEn: "Ahin - Kati",
			regionalMasaNative: "আহিন - কাতি",
			festivalsHighlight: "দুৰ্গাপূজা, কাতি বিহু (কঙালী বিহু), লক্ষ্মী পূজা"
		},
		{
			gregorianIndex: 10,
			gregorianName: "November",
			regionalMasaEn: "Kati - Aghon",
			regionalMasaNative: "কাতি - আঘোণ",
			festivalsHighlight: "দীপাৱলী, ৰাস মহোৎসৱ (মাজুলী)"
		},
		{
			gregorianIndex: 11,
			gregorianName: "December",
			regionalMasaEn: "Aghon - Puh",
			regionalMasaNative: "আঘোণ - পুহ",
			festivalsHighlight: "ন-খোৱা উৎসৱ"
		}
	]
};
var INDIC_DIGITS = {
	odia: [
		"୦",
		"୧",
		"୨",
		"୩",
		"୪",
		"୫",
		"୬",
		"୭",
		"୮",
		"୯"
	],
	or: [
		"୦",
		"୧",
		"୨",
		"୩",
		"୪",
		"୫",
		"୬",
		"୭",
		"୮",
		"୯"
	],
	bengali: [
		"০",
		"১",
		"২",
		"৩",
		"৪",
		"৫",
		"৬",
		"৭",
		"৮",
		"৯"
	],
	bn: [
		"০",
		"১",
		"২",
		"৩",
		"৪",
		"৫",
		"৬",
		"৭",
		"৮",
		"৯"
	],
	assamese: [
		"০",
		"১",
		"২",
		"৩",
		"৪",
		"৫",
		"৬",
		"৭",
		"৮",
		"৯"
	],
	as: [
		"০",
		"১",
		"২",
		"৩",
		"৪",
		"৫",
		"৬",
		"৭",
		"৮",
		"৯"
	],
	gujarati: [
		"૦",
		"૧",
		"૨",
		"૩",
		"૪",
		"૫",
		"૬",
		"૭",
		"૮",
		"૯"
	],
	gu: [
		"૦",
		"૧",
		"૨",
		"૩",
		"૪",
		"૫",
		"૬",
		"૭",
		"૮",
		"૯"
	],
	telugu: [
		"౦",
		"౧",
		"౨",
		"౩",
		"౪",
		"౫",
		"౬",
		"౭",
		"౮",
		"౯"
	],
	te: [
		"౦",
		"౧",
		"౨",
		"౩",
		"౪",
		"౫",
		"౬",
		"౭",
		"౮",
		"౯"
	],
	tamil: [
		"௦",
		"௧",
		"௨",
		"௩",
		"௪",
		"௫",
		"௬",
		"௭",
		"௮",
		"௯"
	],
	ta: [
		"௦",
		"௧",
		"௨",
		"௩",
		"௪",
		"௫",
		"௬",
		"௭",
		"௮",
		"௯"
	],
	kannada: [
		"೦",
		"೧",
		"೨",
		"೩",
		"೪",
		"೫",
		"೬",
		"೭",
		"೮",
		"೯"
	],
	kn: [
		"೦",
		"೧",
		"೨",
		"೩",
		"೪",
		"೫",
		"೬",
		"೭",
		"೮",
		"೯"
	],
	malayalam: [
		"൦",
		"൧",
		"൨",
		"൩",
		"൪",
		"൫",
		"൬",
		"൭",
		"൮",
		"൯"
	],
	ml: [
		"൦",
		"൧",
		"൨",
		"൩",
		"൪",
		"൫",
		"൬",
		"൭",
		"൮",
		"൯"
	],
	marathi: [
		"०",
		"१",
		"२",
		"३",
		"४",
		"५",
		"६",
		"७",
		"८",
		"९"
	],
	mr: [
		"०",
		"१",
		"२",
		"३",
		"४",
		"५",
		"६",
		"७",
		"८",
		"९"
	],
	hindi: [
		"०",
		"१",
		"२",
		"३",
		"४",
		"५",
		"६",
		"७",
		"८",
		"९"
	],
	hi: [
		"०",
		"१",
		"२",
		"३",
		"४",
		"५",
		"६",
		"७",
		"८",
		"९"
	],
	punjabi: [
		"੦",
		"੧",
		"੨",
		"੩",
		"੪",
		"੫",
		"੬",
		"੭",
		"੮",
		"੯"
	],
	pa: [
		"੦",
		"੧",
		"੨",
		"੩",
		"੪",
		"੫",
		"੬",
		"੭",
		"੮",
		"੯"
	]
};
function getRegionalDigits(num, regionOrLang) {
	const digits = INDIC_DIGITS[regionOrLang.toLowerCase()] || INDIC_DIGITS.hindi;
	return String(num).replace(/[0-9]/g, (digit) => digits[parseInt(digit, 10)] || digit);
}
function getRegionalTithiDisplay(tithiName, paksha, regionKey) {
	const isShukla = paksha === "Shukla";
	const num = {
		Pratipada: 1,
		Dwitiya: 2,
		Tritiya: 3,
		Chaturthi: 4,
		Panchami: 5,
		Shashthi: 6,
		Saptami: 7,
		Ashtami: 8,
		Navami: 9,
		Dashami: 10,
		Ekadashi: 11,
		Dwadashi: 12,
		Trayodashi: 13,
		Chaturdashi: 14,
		Purnima: 15,
		Amavasya: 30
	}[tithiName] || 1;
	const isPurnima = tithiName === "Purnima";
	const isAmavasya = tithiName === "Amavasya";
	const isEkadashi = tithiName === "Ekadashi";
	const nativeNum = getRegionalDigits(num, regionKey);
	if (regionKey === "marathi") {
		if (isPurnima) return {
			short: "पौर्णिमा",
			full: "पौर्णिमा",
			badge: "पौर्णिमा"
		};
		if (isAmavasya) return {
			short: "अमावास्या",
			full: "अमावास्या",
			badge: "अमावास्या"
		};
		const prefix = isShukla ? "शु." : "कृ.";
		const badge = isEkadashi ? "एकादशी" : void 0;
		return {
			short: `${prefix} ${nativeNum}`,
			full: `${isShukla ? "शुक्ल" : "कृष्ण"} ${tithiName === "Pratipada" ? "पाडवा" : tithiName}`,
			badge
		};
	}
	if (regionKey === "gujarati") {
		if (isPurnima) return {
			short: "પૂનમ",
			full: "શુદ્ધ પૂનમ",
			badge: "પૂનમ"
		};
		if (isAmavasya) return {
			short: "અમાસ",
			full: "વદ અમાસ",
			badge: "અમાસ"
		};
		const prefix = isShukla ? "સુદ" : "વદ";
		const badge = isEkadashi ? "અગિયારસ" : void 0;
		const nameStr = {
			1: "એકમ",
			2: "બીજ",
			3: "ત્રીજ",
			4: "ચોથ",
			5: "પાંચમ",
			6: "છઠ",
			7: "સાતમ",
			8: "આઠમ",
			9: "નોમ",
			10: "દસમ",
			11: "અગિયારસ",
			12: "બારસ",
			13: "તેરસ",
			14: "ચૌદશ"
		}[num] || nativeNum;
		return {
			short: `${prefix} ${nativeNum}`,
			full: `${prefix} ${nameStr}`,
			badge
		};
	}
	if (regionKey === "telugu") {
		if (isPurnima) return {
			short: "పౌర్ణమి",
			full: "శుద్ధ పౌర్ణమి",
			badge: "పౌర్ణమి"
		};
		if (isAmavasya) return {
			short: "అమావాస్య",
			full: "బహుళ అమావాస్య",
			badge: "అమావాస్య"
		};
		const prefix = isShukla ? "శు." : "బ.";
		const badge = isEkadashi ? "ఏకాదశి" : void 0;
		return {
			short: `${prefix} ${nativeNum}`,
			full: `${isShukla ? "శుక్ల" : "కృష్ణ"} ${{
				1: "పాడ్యమి",
				2: "విదియ",
				3: "తదియ",
				4: "చవితి",
				5: "పంచమి",
				6: "షష్ఠి",
				7: "సప్తమి",
				8: "అష్టమి",
				9: "నవమి",
				10: "దశమి",
				11: "ఏకాదశి",
				12: "ద్వాదశి",
				13: "త్రయోదశి",
				14: "చతుర్దశి"
			}[num] || nativeNum}`,
			badge
		};
	}
	if (regionKey === "tamil") {
		if (isPurnima) return {
			short: "பௌர்ணமி",
			full: "பௌர்ணமி",
			badge: "பௌர்ணமி"
		};
		if (isAmavasya) return {
			short: "அமாவாசை",
			full: "அமாவாசை",
			badge: "அமாவாசை"
		};
		const prefix = isShukla ? "வள." : "தேய்.";
		const badge = isEkadashi ? "ஏகாதசி" : void 0;
		return {
			short: `${prefix} ${nativeNum}`,
			full: `${isShukla ? "வளர்பிறை" : "தேய்பிறை"} ${{
				1: "பிரதமை",
				2: "துவிதியை",
				3: "திருதியை",
				4: "சதுர்த்தி",
				5: "பஞ்சமி",
				6: "சஷ்டி",
				7: "சப்தமி",
				8: "அஷ்டமி",
				9: "நவமி",
				10: "தசமி",
				11: "ஏகாதசி",
				12: "துவாதசி",
				13: "திரயோதசி",
				14: "சதுர்தசி"
			}[num] || nativeNum}`,
			badge
		};
	}
	if (regionKey === "kannada") {
		if (isPurnima) return {
			short: "ಹುಣ್ಣಿಮೆ",
			full: "ಹುಣ್ಣಿಮೆ",
			badge: "ಹುಣ್ಣಿಮೆ"
		};
		if (isAmavasya) return {
			short: "ಅಮಾವಾಸ್ಯೆ",
			full: "ಅಮಾವಾಸ್ಯೆ",
			badge: "ಅಮಾವಾಸ್ಯೆ"
		};
		const prefix = isShukla ? "ಶು." : "ಕೃ.";
		const badge = isEkadashi ? "ಏಕಾದಶಿ" : void 0;
		return {
			short: `${prefix} ${nativeNum}`,
			full: `${isShukla ? "ಶುಕ್ಲ" : "ಕೃಷ್ಣ"} ${{
				1: "ಪಾಡ್ಯ",
				2: "ಬಿದಿಗೆ",
				3: "ತದಿಗೆ",
				4: "ಚೌತಿ",
				5: "ಪಂಚಮಿ",
				6: "ಷಷ್ಠಿ",
				7: "ಸಪ್ತಮಿ",
				8: "ಅಷ್ಟಮಿ",
				9: "ನವಮಿ",
				10: "ದಶಮಿ",
				11: "ಏಕಾದಶಿ",
				12: "ದ್ವಾದಶಿ",
				13: "ತ್ರಯೋದಶಿ",
				14: "ಚತುರ್ದಶಿ"
			}[num] || nativeNum}`,
			badge
		};
	}
	if (regionKey === "bengali") {
		if (isPurnima) return {
			short: "পূর্ণিমা",
			full: "পূর্ণিমা",
			badge: "পূর্ণিমা"
		};
		if (isAmavasya) return {
			short: "অমাবস্যা",
			full: "অমাবস্যা",
			badge: "অমাবস্যা"
		};
		const prefix = isShukla ? "শু." : "কৃ.";
		const badge = isEkadashi ? "একাদশী" : void 0;
		return {
			short: `${prefix} ${nativeNum}`,
			full: `${isShukla ? "শুক্ল" : "কৃষ্ণ"} ${{
				1: "প্রতিপদ",
				2: "দ্বিতীয়া",
				3: "তৃতীয়া",
				4: "চতুর্থী",
				5: "পঞ্চমী",
				6: "ষষ্ঠী",
				7: "সপ্তমী",
				8: "অষ্টমী",
				9: "নবমী",
				10: "দশমী",
				11: "একাদশী",
				12: "দ্বাদশী",
				13: "ত্রয়োদশী",
				14: "চতুর্দশী"
			}[num] || nativeNum}`,
			badge
		};
	}
	if (regionKey === "odia") {
		if (isPurnima) return {
			short: "ପୂର୍ଣ୍ଣିମା",
			full: "ପୂର୍ଣ୍ଣିମା",
			badge: "ପୂର୍ଣ୍ଣିମା"
		};
		if (isAmavasya) return {
			short: "ଅମାବାସ୍ୟା",
			full: "ଅମାବାସ୍ୟା",
			badge: "ଅମାବାସ୍ୟା"
		};
		const prefix = isShukla ? "ଶୁ." : "କୃ.";
		const badge = isEkadashi ? "ଏକାଦଶୀ" : void 0;
		return {
			short: `${prefix} ${nativeNum}`,
			full: `${isShukla ? "ଶୁକ୍ଳ" : "କୃଷ୍ଣ"} ${{
				1: "ପ୍ରତିପଦା",
				2: "ଦ୍ୱିତୀୟା",
				3: "ତୃତୀୟା",
				4: "ଚତୁର୍ଥୀ",
				5: "ପଞ୍ଚମୀ",
				6: "ଷଷ୍ଠୀ",
				7: "ସପ୍ତମୀ",
				8: "ଅଷ୍ଟମୀ",
				9: "ନବମୀ",
				10: "ଦଶମୀ",
				11: "ଏକାଦଶୀ",
				12: "ଦ୍ୱାଦଶୀ",
				13: "ତ୍ରୟୋଦଶୀ",
				14: "ଚତୁର୍ଦ୍ଦଶୀ"
			}[num] || nativeNum}`,
			badge
		};
	}
	if (regionKey === "malayalam") {
		if (isPurnima) return {
			short: "പൗർണ്ണമി",
			full: "പൗർണ്ണമി",
			badge: "പൗർണ്ണമി"
		};
		if (isAmavasya) return {
			short: "അമാവാസി",
			full: "അമാവാസി (വാവ്)",
			badge: "അമാവാസി"
		};
		const prefix = isShukla ? "ശു." : "കൃ.";
		const badge = isEkadashi ? "ഏകാദശി" : void 0;
		return {
			short: `${prefix} ${nativeNum}`,
			full: `${isShukla ? "ശുക്ല" : "കൃഷ്ണ"} ${{
				1: "പ്രഥമ",
				2: "ദ്വിതീയ",
				3: "തൃതീയ",
				4: "ചതുർത്ഥി",
				5: "പഞ്ചമി",
				6: "ഷഷ്ഠി",
				7: "സപ്തമി",
				8: "അഷ്ടമി",
				9: "നവമി",
				10: "ദശമി",
				11: "ഏകാദശി",
				12: "ദ്വാദശി",
				13: "ത്രയോദശി",
				14: "ചതുർദ്ദശി"
			}[num] || nativeNum}`,
			badge
		};
	}
	if (regionKey === "punjabi") {
		if (isPurnima) return {
			short: "ਪੂਰਨਮਾਸ਼ੀ",
			full: "ਪੂਰਨਮਾਸ਼ੀ",
			badge: "ਪੂਰਨਮਾਸ਼ੀ"
		};
		if (isAmavasya) return {
			short: "ਮੱਸਿਆ",
			full: "ਮੱਸਿਆ",
			badge: "ਮੱਸਿਆ"
		};
		const prefix = isShukla ? "ਸ਼ੁ." : "ਕ੍ਰਿ.";
		const badge = isEkadashi ? "ਇਕਾਦਸ਼ੀ" : void 0;
		return {
			short: `${prefix} ${nativeNum}`,
			full: `${isShukla ? "ਸ਼ੁਕਲ" : "ਕ੍ਰਿਸ਼ਨ"} ਪੱਖ ਤਿਥੀ ${nativeNum}`,
			badge
		};
	}
	if (regionKey === "assamese") {
		if (isPurnima) return {
			short: "পূৰ্ণিমা",
			full: "পূৰ্ণিমা",
			badge: "পূৰ্ণিমা"
		};
		if (isAmavasya) return {
			short: "অমাৱস্যা",
			full: "অমাৱস্যা",
			badge: "অমাৱস্যা"
		};
		const prefix = isShukla ? "শু." : "কৃ.";
		const badge = isEkadashi ? "একাদশী" : void 0;
		return {
			short: `${prefix} ${nativeNum}`,
			full: `${isShukla ? "শুক্ল" : "কৃষ্ণ"} ${{
				1: "প্ৰতিপদ",
				2: "দ্বিতীয়া",
				3: "তৃতীয়া",
				4: "চতুৰ্থী",
				5: "পঞ্চমী",
				6: "ষষ্ঠী",
				7: "সপ্তমী",
				8: "অষ্টমী",
				9: "নৱমী",
				10: "দশমী",
				11: "একাদশী",
				12: "দ্বাদশী",
				13: "ত্ৰয়োদশী",
				14: "চতুৰ্দ্দশী"
			}[num] || nativeNum}`,
			badge
		};
	}
	if (isPurnima) return {
		short: "पूर्णिमा",
		full: "पूर्णिमा",
		badge: "पूर्णिमा"
	};
	if (isAmavasya) return {
		short: "अमावस्या",
		full: "अमावस्या",
		badge: "अमावस्या"
	};
	return {
		short: `${isShukla ? "शु." : "कृ."} ${nativeNum}`,
		full: `${isShukla ? "शुक्ल" : "कृष्ण"} ${tithiName}`,
		badge: isEkadashi ? "एकादशी" : void 0
	};
}
// src/data/localizedFestivalsAndMuhurat.ts
var FESTIVAL_TRANSLATIONS = {
	"makar-sankranti-2027": {
		name: {
			en: "Makar Sankranti",
			hi: "मकर संक्रांति",
			mr: "मकर संक्रांत",
			gu: "મકર સંક્રાંતિ (ઉત્તરાયણ)",
			te: "మకర సంక్రాంతి",
			ta: "தை பொங்கல் / மகர சங்கராந்தி",
			kn: "ಮಕರ ಸಂಕ್ರಾಂತಿ",
			ml: "മകരസംക്രാന്തി / പൊങ്കൽ",
			bn: "মকর সংক্রান্তি (পৌষ সংক্রান্তি)",
			or: "ମକର ସଂକ୍ରାନ୍ତି",
			pa: "ਮਕਰ ਸੰਕ੍ਰਾਂਤੀ / ਮਾਘੀ",
			as: "মকৰ সংক্ৰান্তি (মাঘ বিহু)"
		},
		summary: {
			en: "Makar Sankranti marks the auspicious transition of the Sun into the zodiac sign of Makara (Capricorn) and the beginning of Uttarayana.",
			hi: "मकर संक्रांति सूर्य देव के मकर राशि में प्रवेश एवं उत्तरायण के पावन काल का आरंभ पर्व है। इस दिन पवित्र नदियों में स्नान एवं तिल-गुड़ दान का विशेष महत्व है।",
			mr: "मकर संक्रांत हा सूर्य देवाचा मकर राशीत प्रवेश आणि उत्तरायणाचा मंगल प्रारंभ दर्शवणारा सण आहे. या दिवशी तिळगूळ वाटून \"तिळगूळ घ्या, गोड गोड बोला\" अशी सदिच्छा दिली जाते.",
			gu: "મકર સંક્રાંતિ એટલે સૂર્યનો મકર રાશિમાં પ્રવેશ અને ઉત્તરાયણનો શુભારંભ. આ પર્વે તલ-ગોળના લાડુ, દાન અને પતંગોત્સવનું વિશેષ મહત્વ છે.",
			te: "మకర సంక్రాంతి సూర్యుడు మకర రాశిలోకి ప్రవేశించే పుణ్యకాలం. పెద్ద పండుగగా గంగిరెద్దులు, హరిదాసులు, పిండివంటలతో జరుపుకుంటారు.",
			ta: "தை பொங்கல் மற்றும் மகர சங்கராந்தி சூரியனின் வடதிசை பயணத்தின் (உத்தராயணம்) துவக்கத்தை குறிக்கும் அறுவடை திருநாளாகும்.",
			kn: "ಮಕರ ಸಂಕ್ರಾಂತಿ ಸೂರ್ಯನ ಧನು ರಾಶಿಯಿಂದ ಮಕರ ರಾಶಿಗೆ ಸಂಕ್ರಮಣದ ಪುಣ್ಯ ಕಾಲ. ಎಳ್ಳು-ಬೆಲ್ಲ ಹಂಚಿ ಸಂಭ್ರಮಿಸಲಾಗುತ್ತದೆ.",
			ml: "സൂര്യൻ ധനു രാശിയിൽ നിന്ന് മകര രാശിയിലേക്ക് പ്രവേശിക്കുന്ന പുണ്യദിനമാണ് മകരസംക്രാന്തിയും പൊങ്കലും.",
			bn: "মকর সংক্রান্তি বা পৌষ সংক্রান্তি সূর্যের মকর রাশিতে প্রবেশের পুণ্যলগ্নে গঙ্গাস্নান ও পিঠেপুলির উৎসব।",
			or: "ମକର ସଂକ୍ରାନ୍ତି ସୂର୍ଯ୍ୟଙ୍କ ଉତ୍ତରାୟଣ ଗତି ଓ ମକର ରାଶି ପ୍ରବେଶର ପବିତ୍ର ପର୍ବ। ମକର ଚାଉଳ ଭୋଗ ଲଗାଯାଏ।",
			pa: "ਮਕਰ ਸੰਕ੍ਰਾਂਤੀ ਤੇ ਮਾਘੀ ਦਾ ਪਵਿੱਤਰ ਤਿਉਹਾਰ ਸੂਰਜ ਦੇ ਉੱਤਰਾਯਣ ਹੋਣ ਅਤੇ ਨਵੇਂ ਉਤਸਾਹ ਦਾ ਪ੍ਰਤੀਕ ਹੈ।",
			as: "মাঘ বিহু বা মকৰ সংক্ৰান্তি কৃষিভিত্তিক ভোগালী উৎসৱ আৰু সূৰ্যৰ উত্তৰায়ণ যাত্ৰাৰ আৰম্ভণি।"
		},
		shubhMuhurat: {
			en: "Punya Kaal: 07:15 AM to 12:45 PM | Maha Punya Kaal: 07:15 AM to 09:05 AM",
			hi: "पुण्य काल: प्रातः ०७:१५ से दोपहर १२:४५ | महापुण्य काल: प्रातः ०७:१५ से ०९:०५",
			mr: "पुण्य काळ: सकाळी ०७:१५ ते दुपारी १२:४५ | महापुण्य काळ: सकाळी ०७:१५ ते ०९:०५",
			gu: "પુણ્ય કાળ: સવારે ૦૭:૧૫ થી બપોરે ૧૨:૪૫ | મહાપુણ્ય કાળ: ૦૭:૧૫ થી ૦૯:૦૫",
			te: "పుణ్య కాలం: ఉదయం 07:15 నుండి మధ్యాహ్నం 12:45 వరకు",
			ta: "புண்ணிய காலம்: காலை 07:15 முதல் மதியம் 12:45 வரை",
			kn: "ಪುಣ್ಯ ಕಾಲ: ಬೆಳಗ್ಗೆ 07:15 ರಿಂದ ಮಧ್ಯಾಹ್ನ 12:45",
			ml: "പുണ്യകാലം: രാവിലെ 07:15 മുതൽ ഉച്ചയ്ക്ക് 12:45 വരെ",
			bn: "পুণ্য কাল: সকাল ০৭:১৫ থেকে দুপুর ১২:৪৫ | মহাপুণ্য কাল: সকাল ০৭:১৫ থেকে ০৯:০৫",
			or: "ପୁଣ୍ୟ କାଳ: ସକାଳ ୦୭:୧୫ ରୁ ଦ୍ୱିପ୍ରହର ୧୨:୪୫",
			pa: "ਪੁੰਨ ਕਾਲ: ਸਵੇਰੇ 07:15 ਤੋਂ ਦੁਪਹਿਰ 12:45",
			as: "পুণ্য কাল: পুৱা ০৭:১৫ বজাৰ পৰা দুপৰীয়া ১২:৪৫ বজালৈ"
		}
	},
	"vasant-panchami-2027": {
		name: {
			en: "Vasant Panchami (Saraswati Puja)",
			hi: "बसंत पंचमी (सरस्वती पूजा)",
			mr: "वसंत पंचमी (सरस्वती पूजन)",
			gu: "વસંત પંચમી (સરસ્વતી પૂજા)",
			te: "వసంత పంచమి (శ్రీ సరస్వతీ పూజ)",
			ta: "வசந்த பஞ்சமி (சரஸ்வதி பூஜை)",
			kn: "ವಸಂತ ಪಂಚಮಿ (ಸರಸ್ವತಿ ಪೂಜೆ)",
			ml: "വസന്ത പഞ്ചമി (സരസ്വതി പൂജ)",
			bn: "বসন্ত পঞ্চমী (সরস্বতী পূজা)",
			or: "ବସନ୍ତ ପଞ୍ଚମୀ (ସରସ୍ୱତୀ ପୂଜା)",
			pa: "ਬਸੰਤ ਪੰਚਮੀ (ਸਰਸਵਤੀ ਪੂਜਾ)",
			as: "বসন্ত পঞ্চমী (সৰস্বতী পূজা)"
		},
		summary: {
			en: "Vasant Panchami heralds the arrival of spring and is dedicated to Maa Saraswati, the goddess of wisdom, learning, arts, and music.",
			hi: "ज्ञान, विद्या, संगीत एवं कला की अधिष्ठात्री देवी माँ सरस्वती की आराधना का महापर्व। इस दिन पीले वस्त्र एवं पीले पुष्प अर्पण किए जाते हैं।",
			mr: "वसंत ऋतूचे आगमन आणि ज्ञान व विद्येची देवता माता सरस्वतीच्या पूजनाचा मंगल दिवस. या दिवशी पाटीपूजन व अक्षराभ्यास केला जातो.",
			gu: "જ્ઞાન અને વિદ્યાની દેવી માં સરસ્વતીની ઉપાસનાનો દિવસ. પીળા વસ્ત્રો, પીળા પુષ્પ અને કેસરિયા ભાતનું નૈવેદ્ય ધરાવાય છે.",
			te: "విద్య, జ్ఞానం, సంగీతాల అధిదేవత అయిన శ్రీ సరస్వతీ దేవిని పూజించే పవిత్ర దినం. అక్షరాభ్యాసాలకు అత్యంత శుభప్రదం.",
			ta: "கல்வி மற்றும் கலைகளின் கடவுளான அன்னை சரஸ்வதியை வணங்கும் வசந்த கால தொடக்க விழா.",
			kn: "ವಿದ್ಯಾದೇವತೆ ತಾಯಿ ಸರಸ್ವತಿಯನ್ನು ಆರಾಧಿಸುವ ಪವಿತ್ರ ದಿನ. ಮಕ್ಕಳಿಗೆ ಅಕ್ಷರಾಭ್ಯಾಸ ಮಾಡಿಸಲು ಅತ್ಯಂತ ಪ್ರಶಸ್ತ ದಿನ.",
			ml: "വിദ്യയുടെയും കലകളുടെയും ദേവിയായ സരസ്വതീ ദേവിയുടെ പൂജയും വസന്തകാല വരവും ആഘോഷിക്കുന്ന പുണ്യദിനം.",
			bn: "বাগদেবী মা সরস্বতীর আরাধনার মহোৎসব ও বসন্তের শুভ সূচনা। ছোট শিশুদের হাতেখড়ির শ্রেষ্ঠ দিন।",
			or: "ଜ୍ଞାନ ଓ ବିଦ୍ୟାର ଦେବୀ ମା' ସରସ୍ୱତୀଙ୍କ ପୂଜା ଓ ବସନ୍ତ ଋତୁର ଆଗମନ ଉତ୍ସବ।",
			pa: "ਵਿੱਦਿਆ ਦੀ ਦੇਵੀ ਮਾਂ ਸਰਸਵਤੀ ਦੀ ਪੂਜਾ ਅਤੇ ਬਸੰਤ ਰੁੱਤ ਦੇ ਸੁਆਗਤ ਦਾ ਤਿਉਹਾਰ।",
			as: "জ্ঞান আৰু বিদ্যাৰ অধিষ্ঠাত্ৰী দেৱী মা সৰস্বতীৰ পূজা আৰু বসন্তৰ আগমন।"
		}
	},
	"maha-shivratri-2027": {
		name: {
			en: "Maha Shivratri",
			hi: "महाशिवरात्रि",
			mr: "महाशिवरात्र",
			gu: "મહા શિવરાત્રી",
			te: "మహా శివరాత్రి",
			ta: "மகா சிவராத்திரி",
			kn: "ಮಹಾ ಶಿವರಾತ್ರಿ",
			ml: "മഹാ ശിവരാത്രി",
			bn: "মহা শিবরাত্রি",
			or: "ମହା ଶିବରାତ୍ରି (ଜାଗର ମେଳା)",
			pa: "ਮਹਾ ਸ਼ਿਵਰਾਤਰੀ",
			as: "মহা শিৱৰাত্ৰি"
		},
		summary: {
			en: "The great night of Lord Shiva celebrating the cosmic dance and the divine marriage of Shiva and Shakti.",
			hi: "देवाधिदेव महादेव एवं माता पार्वती के दिव्य विवाह तथा शिव तांडव का महापर्व। रात्रि जागरण एवं चार प्रहर रुद्राभिषेक का विशेष फल है।",
			mr: "भगवान शंकरांच्या पूजेचा आणि उपवासाचा सर्वात मोठा दिवस. चार प्रहरांचा अभिषेक व महामृत्युंजय जप केला जातो.",
			gu: "ભગવાન ભોળાનાથ અને માં પાર્વતીના વિવાહનો મહાઉત્સવ. આખી રાત શિવલિંગ પર જળાભિષેક અને ઉપવાસ કરાય છે.",
			te: "లయకారకుడైన పరమశివుని అనుగ్రహం కోసం భక్తులు ఉపవాసం, రాత్రి జాగరణ, రుద్రాభిషేకాలు చేసే పరమ పవిత్ర రాత్రి.",
			ta: "சிவபெருமானின் திருவருளைப் பெற விரதம் இருந்து இரவு முழுவதும் கண்விழித்து வழிபடும் மகா சிவராத்திரி.",
			kn: "ಪರಮೇಶ್ವರನ ದಿವ್ಯ ಕೃಪೆಗಾಗಿ ಭಕ್ತರು ಉಪವಾಸ ಮತ್ತು ಜಾಗರಣೆ ಮಾಡುವ ಮಹಾ ಪವಿತ್ರ ದಿನ.",
			ml: "പരമശിവന്റെ തിരുവര്ൾക്കായി ഉപവാസവും രാത്രി മുഴുവൻ ജാഗരണവും ശിവപൂജയും അനുഷ്ഠിക്കുന്ന ദിനം.",
			bn: "দেবাদিদেব মহাদেবের পরম পুণ্যময় ব্রত ও নিশিতা কালের চার প্রহরের অভিষেক ও উপবাস।",
			or: "ପ୍ରଭୁ ଶ୍ରୀ ଲିଙ୍ଗରାଜ ଓ ମହାଦେବଙ୍କ ଜାଗର ଦୀପ ପ୍ରଜ୍ଜ୍ୱଳନ ଓ ନିର୍ଜଳା ଉପବାସର ମହାପର୍ବ।",
			pa: "ਭਗਵਾਨ ਸ਼ਿਵ ਜੀ ਦੀ ਆਰਾਧਨਾ, ਵਰਤ ਅਤੇ ਜਾਗਰਣ ਦਾ ਸਭ ਤੋਂ ਵੱਡਾ ਦਿਹਾੜਾ।",
			as: "মহাদেৱ শিৱ আৰু মা পাৰ্বতীৰ আৰাধনাৰ মহা পৱিত্ৰ ৰাতি আৰু ব্ৰত।"
		}
	},
	"holi-2027": {
		name: {
			en: "Holi (Rangwali Holi / Dhulandi)",
			hi: "होली (रंगवाली होली / धुलेंडी)",
			mr: "होळी / धूलिवंदन",
			gu: "હોળી / ધુળેટી",
			te: "హోళీ (రంగుల పండుగ)",
			ta: "ஹோலி பண்டிகை",
			kn: "ಹೋಳಿ ಹಬ್ಬ (ಕಾಮನ ಹುಣ್ಣಿಮೆ)",
			ml: "ഹോളി",
			bn: "হোলি (দোল পূর্ণিমা / দোলযাত্রা)",
			or: "ହୋଲି (ଦୋଳ ପୂର୍ଣ୍ଣିମା)",
			pa: "ਹੋਲੀ / ਹੋਲਾ ਮਹੱਲਾ",
			as: "হোলি (দৌল যাত্ৰা)"
		},
		summary: {
			en: "The vibrant festival of colors celebrating the victory of devotion over evil and the divine love of Radha-Krishna.",
			hi: "भक्त प्रह्लाद की रक्षा, होलिका दहन एवं प्रेम-उल्लास के रंगों का महापर्व।",
			mr: "वाईटावर चांगल्याचा विजय दर्शवणारी होळी आणि रंगांचा आनंद साजरा करण्याचे धूलिवंदन.",
			gu: "અસત્ય પર સત્યના વિજયરૂપી હોલિકા દહન અને રંગો-ઉમંગથી ભરેલી ધુળેટી.",
			te: "చెడుపై మంచి సాధించిన విజయానికి ప్రతీకగా రంగులతో జరుపుకునే ఆనందోత్సాహాల పండుగ.",
			ta: "வண்ணங்களின் திருவிழாவான ஹோலி, மகிழ்ச்சியையும் அன்பையும் பரப்பும் நன்னாள்.",
			kn: "ಕಾಮದಹನ ಮತ್ತು ಬಣ್ಣಗಳ ಹಬ್ಬವಾದ ಹೋಳಿ ಎಲ್ಲೆಡೆ ಸಂಭ್ರಮ ತರುತ್ತದೆ.",
			ml: "നിറങ്ങളുടെ ഉത്സവമായ ഹോളി സന്തോഷവും സ്നേഹവും പങ്കുവെക്കുന്നു.",
			bn: "শ্রীশ্রী রাধাকৃষ্ণের দোলযাত্রা এবং আবির-রঙে রাঙিয়ে নেওয়ার পরম উৎসব।",
			or: "ଦୋଳ ପୂର୍ଣ୍ଣିମା ଓ ରଙ୍ଗର ପବିତ୍ର ଉତ୍ସବ ହୋଲି।",
			pa: "ਰੰਗਾਂ ਦਾ ਤਿਉਹਾਰ ਹੋਲੀ ਅਤੇ ਖਾਲਸਾਈ ਜਾਹੋ-ਜਲਾਲ ਦਾ ਪ੍ਰਤੀਕ ਹੋਲਾ ਮਹੱਲਾ।",
			as: "দৌল গোবিন্দৰ পূজা আৰু ৰঙৰ পৱিত্ৰ উৎসৱ।"
		}
	},
	"gudi-padwa-2027": {
		name: {
			en: "Gudi Padwa / Ugadi (Chaitra Navratri Day 1)",
			hi: "गुड़ी पड़वा / उगादी (चैत्र नवरात्रि प्रारंभ)",
			mr: "गुढी पाडवा (मराठी नववर्ष / चैत्र नवरात्र)",
			gu: "ગુડી પડવો / ચૈત્રી નવરાત્રી પ્રારંભ",
			te: "ఉగాది (తెలుగు నూతన సంవత్సరం)",
			ta: "யுகாதி / சித்திரை நவராத்திரி",
			kn: "ಯುಗಾದಿ (ಕನ್ನಡ ಹೊಸ ವರ್ಷ)",
			ml: "യുഗാദി / ചൈത്ര നവരാത്രി",
			bn: "গুড়ি পাড়বা / উগাদি / চৈত্র নবরাত্রি",
			or: "ଚୈତ୍ର ନବରାତ୍ରି ପ୍ରାରମ୍ଭ / ଉଗାଦି",
			pa: "ਗੁੜੀ ਪੜਵਾ / ਚੇਤ ਨਰਾਤੇ",
			as: "উগাদি / চৈত্র নৱৰাত্ৰি আৰম্ভণি"
		},
		summary: {
			en: "Vedic New Year marking the start of Vikram Samvat 2084 and Shalivahana Shaka 1949, alongside Chaitra Navratri Ghatasthapana.",
			hi: "हिन्दू नववर्ष, विक्रम संवत २०८४ का शुभारंभ एवं चैत्र नवरात्र घटस्थापना का पावन दिन।",
			mr: "महाराष्ट्राचे नववर्ष, विजयाची गुढी उभारण्याचा दिवस आणि चैत्र नवरात्र घटस्थापना.",
			gu: "ચૈત્રી નવરાત્રીનો પ્રથમ દિવસ અને ઘટસ્થાપના પૂજા.",
			te: "తెలుగు వారి నూతన సంవత్సరాది ఉగాది. షడ్రుచుల ఉగాది పచ్చడి మరియు పంచాంగ శ్రవణం ముఖ్యమైనవి.",
			ta: "புதிய ஆண்டின் தொடக்கம் மற்றும் வசந்த நவராத்திரியின் முதல் நாள்.",
			kn: "ಕನ್ನಡಿಗರ ಹೊಸ ವರ್ಷ ಯುಗಾದಿ. ಬೇವು-ಬೆಲ್ಲ ಸವಿದು ಹೊಸ ಸಂವತ್ಸರವನ್ನು ಸ್ವಾಗತಿಸಲಾಗುತ್ತದೆ.",
			ml: "നവവത്സര ആരംഭവും ചൈത്ര നവരാത്രി ഘടസ്ഥാപനയും.",
			bn: "চৈত্র নবরাত্রির ঘটস্থাপনা ও সনাতন নববর্ষের শুভ সূচনা।",
			or: "ଚୈତ୍ର ନବରାତ୍ରି ଘଟସ୍ଥାପନାର ପବିତ୍ର ଦିନ।",
			pa: "ਨਵੇਂ ਸਾਲ ਦਾ ਆਗਾਜ਼ ਅਤੇ ਚੇਤ ਦੇ ਨਰਾਤਿਆਂ ਦੀ ਘਟ ਸਥਾਪਨਾ।",
			as: "চৈত্র নৱৰাত্ৰিৰ পৱিত্ৰ ঘটস্থাপনা আৰু নৱবৰ্ষ।"
		}
	},
	"ram-navami-2027": {
		name: {
			en: "Ram Navami",
			hi: "श्री राम नवमी",
			mr: "श्रीराम नवमी",
			gu: "શ્રી રામ નવમી",
			te: "శ్రీరామ నవమి",
			ta: "ஸ்ரீ ராம நவமி",
			kn: "ಶ್ರೀ ರಾಮ ನವಮಿ",
			ml: "ശ്രീരാമ നവമി",
			bn: "শ্রী রাম নবমী",
			or: "ଶ୍ରୀ ରାମ ନବମୀ",
			pa: "ਸ਼੍ਰੀ ਰਾਮ ਨੌਮੀ",
			as: "শ্ৰী ৰাম নৱমী"
		},
		summary: {
			en: "The appearance day of Maryada Purushottam Bhagwan Shri Rama at midday in Ayodhya.",
			hi: "मर्यादा पुरुषोत्तम भगवान श्री राम का पावन जन्मोत्सव। दोपहर १२:०० बजे मध्याह्न में जन्मोत्सव मनाया जाता है।",
			mr: "मर्यादा पुरुषोत्तम प्रभू श्रीरामांचा जन्मसोहळा. दुपारी १२ वाजता पाळणा गाऊन श्रीराम जन्मोत्सव साजरा होतो.",
			gu: "મર્યાદા પુરુષોત્તમ ભગવાન શ્રી રામચંદ્રજીનો પ્રાગટ્ય મહોત્સવ.",
			te: "అయోధ్య రాముని జన్మదినం మరియు సీతారాముల కల్యాణ మహోత్సవం అత్యంత వైభవంగా జరుగుతుంది.",
			ta: "ஸ்ரீ ராமபிரானின் அவதார திருநாள், அறநெறியின் வெற்றியை உணர்த்தும் நாள்.",
			kn: "ಮರ್ಯಾದಾ ಪುರುಷೋತ್ತಮ ಶ್ರೀರಾಮಚಂದ್ರನ ಜನ್ಮದಿನೋತ್ಸವ ಮತ್ತು ಕಲ್ಯಾಣೋತ್ಸವ.",
			ml: "ധർമ്മ സംരക്ഷകനായ ശ്രീരാമ ഭഗവാന്റെ തിരുപ്പിറവി ദിനം.",
			bn: "মর্যাদা পুরুষোত্তম ভগবান শ্রী রামের শুভ আবির্ভাব তিথি।",
			or: "ପ୍ରଭୁ ଶ୍ରୀରାମଚନ୍ଦ୍ରଙ୍କ ପବିତ୍ର ଜନ୍ମୋତ୍ସବ।",
			pa: "ਮਰਿਆਦਾ ਪੁਰਸ਼ੋਤਮ ਭਗਵਾਨ ਸ਼੍ਰੀ ਰਾਮ ਜੀ ਦਾ ਪ੍ਰਕਾਸ਼ ਦਿਹਾੜਾ।",
			as: "মৰ্যাদা পুৰুষোত্তম ভগৱান শ্ৰীৰামৰ পৱিত্ৰ জন্মোৎসৱ।"
		}
	},
	"akshaya-tritiya-2027": {
		name: {
			en: "Akshaya Tritiya (Akha Teej)",
			hi: "अक्षय तृतीया (आखा तीज)",
			mr: "अक्षय्य तृतीया (आखा तीज)",
			gu: "અક્ષય તૃતીયા (અખા ત્રીજ)",
			te: "అక్షయ తృతీయ",
			ta: "அட்சய திருதியை",
			kn: "ಅಕ್ಷಯ ತೃತೀಯ",
			ml: "അക്ഷയ തൃതീയ",
			bn: "অক্ষয় তৃতীয়া",
			or: "ଅକ୍ଷୟ ତୃତୀୟା (ଚନ୍ଦନ ଯାତ୍ରା)",
			pa: "ਅਕਸ਼ੈ ਤ੍ਰਿਤੀਆ",
			as: "অক্ষয় তৃতীয়া"
		},
		summary: {
			en: "An all-auspicious day for starting ventures, buying gold, and giving charity with unending spiritual merits.",
			hi: "सर्वसिद्ध अबूझ मुहूर्त। इस दिन किया गया दान, जप एवं स्वर्ण क्रय अनंत फलदायी होता है।",
			mr: "अतिशय शुभ साडेतीन मुहूर्तांपैकी एक. या दिवशी दानधर्म व सोने खरेदी अत्यंत फलदायी मानली जाते.",
			gu: "વણજોયું મુહૂર્ત. સુવર્ણ ખરીદી અને દાન-પુણ્ય માટે સર્વોત્તમ દિવસ.",
			te: "ఎటువంటి ముహూర్తం చూడకుండానే శుభకార్యాలు, బంగారం కొనుగోలు చేయడానికి అత్యంత శ్రేష్టమైన తిథి.",
			ta: "செல்வமும் நன்மைகளும் பெருகும் அட்சய திருதியை திருநாள்.",
			kn: "ಅನಂತ ಪುಣ್ಯ ನೀಡುವ ಸ್ವಯಂಸಿದ್ಧ ಮುಹೂರ್ತ ಮತ್ತು ಬಂಗಾರ ಖರೀದಿ ದಿನ.",
			ml: "സമ്പത്തും ഐശ്വര്യവും വർദ്ധിക്കുന്ന അക്ഷയ തൃതീയ.",
			bn: "অনন্ত পুণ্য প্রদানকারী অক্ষয় তৃতীয়া ও হালখাতা উৎসব।",
			or: "ଅକ୍ଷୟ ତୃତୀୟା - ପୁରୀ ଶ୍ରୀମନ୍ଦିର ରଥ ନିର୍ମାଣ ଅନୁକୂଳ ଓ ଚନ୍ଦନ ଯାତ୍ରା ଆରମ୍ଭ।",
			pa: "ਅਟੁੱਟ ਬਰਕਤਾਂ ਅਤੇ ਸੋਨਾ ਖਰੀਦਣ ਦਾ ਸ਼ੁਭ ਦਿਹਾੜਾ।",
			as: "অনন্ত পুণ্য আৰু সোণ ক্ৰয়ৰ সৰ্বশ্ৰেষ্ঠ দিন।"
		}
	},
	"raksha-bandhan-2027": {
		name: {
			en: "Raksha Bandhan",
			hi: "रक्षाबंधन",
			mr: "रक्षाबंधन (राखी / नारळी पौर्णिमा)",
			gu: "રક્ષાબંધન (બળેવ)",
			te: "రాఖీ పౌర్ణమి (రక్షాబంధన్)",
			ta: "ரக்ஷா பந்தன் / ஆவணி அவிட்டம்",
			kn: "ರಕ್ಷಾ ಬಂಧನ (ರಾಖಿ ಹುಣ್ಣಿಮೆ)",
			ml: "രക്ഷാബന്ധൻ",
			bn: "রাখীবন্ধন / ঝুলনযাত্রা সমাপ্তি",
			or: "ରାକ୍ଷୀ ପୂର୍ଣ୍ଣିମା (ଗହ୍ମା ପୂର୍ଣ୍ଣିମା)",
			pa: "ਰੱਖੜੀ (ਰਕਸ਼ਾ ਬੰਧਨ)",
			as: "ৰাখীবন্ধন"
		},
		summary: {
			en: "The celebration of sacred sibling love and protection, also observed as Narali Purnima.",
			hi: "भाई-बहन के पवित्र प्रेम और रक्षा के संकल्प का महापर्व।",
			mr: "भाऊ-बहिणीच्या अतूट प्रेमाचा सण आणि कोळी बांधवांची नारळी पौर्णिमा.",
			gu: "ભાઈ-બહેનના પવિત્ર સ્નેહનું બંધન એટલે રક્ષાબંધન.",
			te: "అన్నాచెల్లెళ్ల, అక్కాతమ్ముళ్ల అనురాగానికి ప్రతీక అయిన రాఖీ పండుగ.",
			ta: "சகோதரத்துவத்தையும் பாசத்தையும் போற்றும் புனித விழா.",
			kn: "ಸಹೋದರ-ಸಹೋದರಿಯರ ಪ್ರೀತಿಯ ಸಂಕೇತವಾದ ರಕ್ಷಾಬಂಧನ.",
			ml: "സഹോദര സ്നേഹത്തിന്റെ പവിത്രമായ രക്ഷാബന്ധൻ ദിനം.",
			bn: "ভাই-বোনের অটুট স্নেহের প্রতীক রাখীবন্ধন উৎসব।",
			or: "ଭାଇ-ଭଉଣୀର ପବିତ୍ର ସମ୍ପର୍କର ପର୍ବ ରାକ୍ଷୀ ପୂର୍ଣ୍ଣିମା ଓ ବଳଭଦ୍ର ଜନ୍ମ।",
			pa: "ਭੈਣ-ਭਰਾ ਦੇ ਪਵਿੱਤਰ ਪਿਆਰ ਦਾ ਪ੍ਰਤੀਕ ਰੱਖੜੀ ਦਾ ਤਿਉਹਾਰ।",
			as: "ভাই-ভনীৰ পৱিত্ৰ মৰম আৰু প্ৰেমৰ প্ৰতীক ৰাখীবন্ধন।"
		}
	},
	"krishna-janmashtami-2027": {
		name: {
			en: "Krishna Janmashtami",
			hi: "श्री कृष्ण जन्माष्टमी",
			mr: "गोकुळाष्टमी / श्रीकृष्ण जन्माष्टमी",
			gu: "શ્રીકૃષ્ણ જન્માષ્ટમી",
			te: "శ్రీ కృష్ణాష్టమి (గోకులాష్టమి)",
			ta: "ஸ்ரீ கிருஷ்ண ஜெயந்தி (கோகுலாஷ்டமி)",
			kn: "ಶ್ರೀ ಕೃಷ್ಣ ಜನ್ಮಾಷ್ಟಮಿ",
			ml: "ശ്രീകൃഷ്ണ ജയന്തി (അഷ്ടമി രോഹിണി)",
			bn: "শ্রীকৃষ্ণ জন্মাষ্টমী",
			or: "ଶ୍ରୀକୃଷ୍ଣ ଜନ୍ମାଷ୍ଟମୀ",
			pa: "ਸ਼੍ਰੀ ਕ੍ਰਿਸ਼ਨ ਜਨਮ ਅਸ਼ਟਮੀ",
			as: "শ্ৰীকৃষ্ণ জন্মাষ্টমী"
		},
		summary: {
			en: "The midnight birth celebration of Bhagwan Shri Krishna with fasting and Dahi Handi.",
			hi: "भगवान श्री कृष्ण का मध्यरात्रि जन्मोत्सव, व्रत, माखन-मिश्री भोग एवं दही हांडी उत्सव।",
			mr: "भगवान श्रीकृष्णांचा मध्यरात्रीचा जन्मोत्सव आणि दुसऱ्या दिवशी दहीहंडीचा जल्लोष.",
			gu: "ભગવાન શ્રીકૃષ્ણનો જન્મોત્સવ, મટકી ફોડ અને હર્ષોલ્લાસનો પર્વ.",
			te: "శ్రీకృష్ణ పరమాత్ముని దివ్య జన్మదిన వేడుకలు మరియు ఉట్లు కొట్టే సంబరాలు.",
			ta: "குழந்தை கண்ணனின் பாதங்களை வரைந்து வெണ്ണை நிவேதனம் செய்து கொண்டாடும் நாள்.",
			kn: "ಬಾಲಗೋಪಾಲ ಶ್ರೀಕೃಷ್ಣನ ಜನ್ಮದಿನೋತ್ಸವ ಮತ್ತು ಮೊಸರುಕುಡಿಕೆ ಉತ್ಸವ.",
			ml: "ശ്രീകൃഷ്ണ ഭഗവാന്റെ ദിവ്യ ജന്മദിനമായ അഷ്ടമി രോഹിണി ആഘോഷം.",
			bn: "ভগবান শ্রীকৃষ্ণের পরম পবিত্র জন্মাষ্টমী ব্রত ও মধ্যরাত্রির পুজো।",
			or: "ପ୍ରଭୁ ଶ୍ରୀକୃଷ୍ଣଙ୍କ ଜନ୍ମୋତ୍ସବ ଓ ନନ୍ଦୋତ୍ସବ।",
			pa: "ਭਗਵਾਨ ਸ਼੍ਰੀ ਕ੍ਰਿਸ਼ਨ ਜੀ ਦਾ ਜਨਮ ਉਤਸਵ ਅਤੇ ਵਰਤ।",
			as: "ভগৱান শ্ৰীকৃষ্ণৰ পৱিত্ৰ জন্ম তিথি আৰু নন্দোৎসৱ।"
		}
	},
	"ganesh-chaturthi-2027": {
		name: {
			en: "Ganesh Chaturthi (Vinayaka Chavithi)",
			hi: "गणेश चतुर्थी (विनायक चतुर्थी)",
			mr: "गणेश चतुर्थी (गणेशोत्सव प्रारंभ)",
			gu: "ગણેશ ચતુર્થી (વિનાયક ચતુર્થી)",
			te: "వినాయక చవితి (గణేశ చతుర్థి)",
			ta: "விநாயகர் சதுர்த்தி",
			kn: "ಗಣೇಶ ಚತುರ್ಥಿ (ವಿನಾಯಕ ಚೌತಿ)",
			ml: "വിനായക ചതുർത്ഥി",
			bn: "গণেশ চতুর্থী",
			or: "ଗଣେଶ ଚତୁର୍ଥୀ",
			pa: "ਗਣੇਸ਼ ਚਤੁਰਥੀ",
			as: "গণেশ চতুৰ্থী"
		},
		summary: {
			en: "The 10-day festival welcoming Lord Ganesha, the remover of obstacles and lord of wisdom.",
			hi: "विघ्नहर्ता भगवान श्री गणेश की स्थापना, मोदक भोग एवं १० दिवसीय गणेशोत्सव का पावन शुभारंभ।",
			mr: "लाडक्या गणपती बाप्पाचे आगमन, मोदकांचा नैवेद्य आणि १० दिवसांचा भव्य गणेशोत्सव.",
			gu: "વિઘ્નહર્તા ગણપતિ બાપ્પાની સ્થાપના અને મોદક અર્પણ કરવાનો મહોત્સવ.",
			te: "విఘ్నాలు తొలగించే వినాయకుని మట్టి ప్రతిమలను ప్రతిష్టించి పూజించే మహోత్సవం.",
			ta: "விநாயகப் பெருமானை கொழுக்கட்டை படைத்து வழிபடும் உன்னத நாள்.",
			kn: "ವಿಘ್ನನಿವಾರಕ ಗೌರಿ-ಗಣೇಶನ ಪ್ರತಿಷ್ಠಾಪನೆ ಮತ್ತು ಮೋದಕ ನೈವೇದ್ಯ ಹಬ್ಬ.",
			ml: "വിഘ്നങ്ങൾ അകറ്റുന്ന ഗണപതി ഭഗവാന്റെ തിരുനാൾ.",
			bn: "সিদ্ধিদাতা গণেশের আরাধনা ও মহা সমারোহে উৎসব উদযাপন।",
			or: "ବିଦ୍ୟାଦାତା ପ୍ରଭୁ ଗଣେଶଙ୍କ ପୂଜାର୍ଚ୍ଚନା।",
			pa: "ਵਿਘਨਹਰਤਾ ਗਣੇਸ਼ ਜੀ ਦੀ ਪੂਜਾ ਅਤੇ ਸਥਾਪਨਾ ਦਾ ਦਿਹਾੜਾ।",
			as: "বিঘ্নহৰ্তা ভগৱান গণেশৰ মহা পূজা।"
		}
	},
	"sharad-navratri-2027": {
		name: {
			en: "Sharad Navratri (Day 1 - Ghatasthapana)",
			hi: "शारदीय नवरात्रि (घटस्थापना)",
			mr: "शारदीय नवरात्रोत्सव (घटस्थापना)",
			gu: "શારદીય નવરાત્રી (ગરબા પ્રારંભ)",
			te: "శరన్నవరాత్రులు (దేవి నవరాత్రుల ప్రారంభం)",
			ta: "சாரதா நவராத்திரி தொடக்கம்",
			kn: "ಶರನ್ನವರಾತ್ರಿ ಆರಂಭ (ದಸರಾ ಹಬ್ಬ)",
			ml: "ശാരദീയ നവരാത്രി ആരംഭം",
			bn: "শারদীয়া দুর্গাপূজা / মহালয়া উত্তর ঘটস্থাপন",
			or: "ଶାରଦୀୟ ଦୁର୍ଗାପୂଜା ଆରମ୍ଭ",
			pa: "ਸ਼ਾਰਦੀਆ ਨਰਾਤੇ",
			as: "শাৰদীয় দুৰ্গোৎসৱ আৰম্ভণি"
		},
		summary: {
			en: "The 9-night festival honoring the 9 forms of Maa Durga, with Garba and Durga Puja celebrations.",
			hi: "माँ दुर्गा के नौ रूपों की उपासना, अखंड ज्योति, उपवास एवं गरबा-डांडिया का महापर्व।",
			mr: "आदिशक्ती कुलस्वामिनीचा ९ दिवसांचा उत्सव, घटस्थापना आणि दांडिया-गरबा.",
			gu: "માં અંબાની ભક્તિ અને વિશ્વપ્રસિદ્ધ ગરબા-દાંડિયાનો નવરાત્રી મહોત્સવ.",
			te: "దుర్గాదేవి తొమ్మిది అవతారాలను పూజించే తొమ్మిది రాత్రుల దేవీ శరన్నవరాత్రులు.",
			ta: "துர்க்கை, லட்சுமி, சரஸ்வதி ஆகிய முப்பெரும் தேவிகளை வழிபடும் நவராத்திரி.",
			kn: "ತಾಯಿ ಚಾಮುಂಡೇಶ್ವರಿ ಮತ್ತು ನವದುರ್ಗೆಯರ ಆರಾಧನೆಯ ನವರಾತ್ರಿ ಮಹೋತ್ಸವ.",
			ml: "ശക്തിസ്വരൂപിണിയായ ദുർഗ്ഗാദേവിയുടെ ഒമ്പത് ഭാവങ്ങളെ പൂജിക്കുന്ന നവരാത്രി.",
			bn: "মা দুর্গার বোধন ও দশভুজা মহিষাসুরমর্দিনীর আরাধনা।",
			or: "ମା' ଦୁର୍ଗାଙ୍କ ଶାରଦୀୟ ପୂଜା ଓ ଚଣ୍ଡୀପାଠ।",
			pa: "ਮਾਂ ਦੁਰਗਾ ਦੇ ਨੌਂ ਸਰੂਪਾਂ ਦੀ ਪੂਜਾ ਅਤੇ ਨਰਾਤਿਆਂ ਦੇ ਵਰਤ।",
			as: "মা দুৰ্গাৰ নৱৰূপৰ বন্দনা আৰু নৱৰাত্ৰি।"
		}
	},
	"dussehra-2027": {
		name: {
			en: "Dussehra (Vijayadashami)",
			hi: "दशहरा (विजयादशमी)",
			mr: "दसरा (विजयादशमी / सीमोल्लंघन)",
			gu: "દશેરા (વિજયાદશમી)",
			te: "విజయదశమి (దసరా)",
			ta: "விஜயதசமி / தசரா",
			kn: "ಮೈಸೂರು ದಸರಾ (ವಿಜಯದಶಮಿ)",
			ml: "വിജയദശമി (വിദ്യാരംഭം)",
			bn: "বিজয়া দশমী (সিঁদুর খেলা)",
			or: "ବିଜୟା ଦଶମୀ / ଦଶହରା",
			pa: "ਦੁਸਹਿਰਾ (ਵਿਜੈਦਸ਼ਮੀ)",
			as: "বিজয়া দশমী"
		},
		summary: {
			en: "The triumph of Lord Rama over Ravana and Maa Durga over Mahishasura; Shastra Puja day.",
			hi: "बुराई पर अच्छाई की विजय, रावण दहन, शस्त्र पूजन एवं शमी वृक्ष पूजन का पर्व।",
			mr: "आपट्याची पाने (सोने) लुटण्याचा दिवस, शस्त्रपूजा आणि सीमोल्लंघन.",
			gu: "અધર્મ પર ધર્મનો વિજય અને ફાફડા-જલેબીનો ઉત્સવ.",
			te: "రావణ సంహారం మరియు మహిషాసుర మర్దనానికి ప్రతీకగా జమీ పూజ చేసుకునే విజయదశమి.",
			ta: "தீமையை வென்று நன்மை பெற்ற வெற்றியை குறிக்கும் விஜயதசமி.",
			kn: "ಮೈಸೂರು ಅರಮನೆಯ ಭವ್ಯ ಜಂಬೂ ಸವಾರಿ ಮತ್ತು ವಿಜಯೋತ್ಸವ.",
			ml: "വിദ്യാരംഭം കുറിച്ച് കുരുന്നുകൾ അറിവിന്റെ ലോകത്തേക്ക് പ്രവേശിക്കുന്ന ദിനം.",
			bn: "মা দুর্গার বিসর্জন, সিঁদুর খেলা ও শুভ বিজয়ার শুভেচ্ছা বিনিময়।",
			or: "ରାବଣ ପୋଡ଼ି ଓ ଅପରାଜିତା ପୂଜାର ମହାପର୍ବ।",
			pa: "ਬਦੀ ਉੱਤੇ ਨੇਕੀ ਦੀ ਜਿੱਤ ਦਾ ਪ੍ਰਤੀਕ ਦੁਸਹਿਰਾ।",
			as: "অসত্যৰ ওপৰত সত্যৰ বিজয় আৰু অপৰাজিতা পূজা।"
		}
	},
	"karwa-chauth-2027": {
		name: {
			en: "Karwa Chauth",
			hi: "करवा चौथ",
			mr: "करवा चौथ",
			gu: "કરવા ચોથ",
			te: "కర్వా చౌత్",
			ta: "கர்வா சௌத்",
			kn: "ಕರ್ವಾ ಚೌತ್",
			ml: "കർവാ ചൗത്",
			bn: "করবা চৌথ",
			or: "କରୱା ଚୌଥ",
			pa: "ਕਰਵਾ ਚੌਥ",
			as: "কৰৱা চৌথ"
		},
		summary: {
			en: "Auspicious waterless fast observed by married women for the longevity and health of husbands.",
			hi: "सुहागिन महिलाओं द्वारा पति की दीर्घायु हेतु निर्जला व्रत एवं चंद्र दर्शन के बाद पारण।",
			mr: "पतीच्या दीर्घायुष्यासाठी सुवासिनींचा निर्जला उपवास व चंद्रदर्शनानंतर पूजा.",
			gu: "પતિના દીર્ઘાયુષ્ય માટે અખંડ સૌભાગ્યનું નિર્જળા વ્રત.",
			te: "భర్త దీర్ఘాయుష్షు కోసం సువాసినులు ఆచరించే పవిత్ర నిర్జల వ్రతం.",
			ta: "கணவனின் நல்வாழ்விற்காக பெண்கள் அனுஷ்டிக்கும் விரதம்.",
			kn: "ಪತಿಯ ದೀರ್ಘಾಯುಷ್ಯಕ್ಕಾಗಿ ಮುತ್ತೈದೆಯರು ಆಚರಿಸುವ ನಿರ್ಜಲ ಉಪವಾಸ.",
			ml: "ഭർത്താവിന്റെ ദീർഘായുസ്സിനായി സ്ത്രീകൾ അനുഷ്ഠിക്കുന്ന വ്രതം.",
			bn: "স্বামীর দীর্ঘায়ু কামনায় সধবা নারীদের নির্জলা উপবাস ব্রত।",
			or: "ସ୍ୱାମୀଙ୍କ ଦୀର୍ଘାୟୁ କାମନା କରି ମହିଳାମାନଙ୍କ ନିର୍ଜଳା ବ୍ରତ।",
			pa: "ਸੁਹਾਗਣਾਂ ਵੱਲੋਂ ਪਤੀ ਦੀ ਲੰਮੀ ਉਮਰ ਲਈ ਰੱਖਿਆ ਜਾਣ ਵਾਲਾ ਨਿਰਜਲਾ ਵਰਤ।",
			as: "স্বামীৰ দীৰ্ঘায়ু কামনা কৰি কৰা পৱিত্ৰ নিৰ্জলা ব্ৰত।"
		}
	},
	"diwali-2027": {
		name: {
			en: "Diwali (Deepavali & Lakshmi Puja)",
			hi: "दिवाली / दीपावली (लक्ष्मी पूजन)",
			mr: "दिवाळी (दीपावली / लक्ष्मीपूजन)",
			gu: "દિવાળી (દીપાવલી / લક્ષ્મી પૂજન)",
			te: "దీపావళి (లక్ష్మీ పూజ)",
			ta: "தீபாவளி பண்டிகை",
			kn: "ದೀಪಾವಳಿ (ಲಕ್ಷ್ಮೀ ಪೂಜೆ)",
			ml: "ദീപാവലി",
			bn: "দীপাবলি (শ্যামা পূজা / কালী পূজা)",
			or: "ଦୀପାବଳୀ (ପୟାଶ୍ରାଦ୍ଧ ଓ କାଳୀ ପୂଜା)",
			pa: "ਦੀਵਾਲੀ (ਬੰਦੀ ਛੋੜ ਦਿਵਸ)",
			as: "দীপাৱলী (লক্ষ্মী আৰু কালী পূজা)"
		},
		summary: {
			en: "The grand festival of lights celebrating the triumph of light over darkness and welcoming Goddess Lakshmi.",
			hi: "दीपों का महापर्व, भगवान श्री राम का अयोध्या आगमन एवं माता लक्ष्मी-गणेश पूजन।",
			mr: "दिव्यांचा प्रकाशोत्सव, संध्याकाळी प्रदोष काळात माता लक्ष्मी व गणपती बाप्पाचे पूजन.",
			gu: "રોશનીનો ભવ્ય તહેવાર, ચોપડા પૂજન અને માં લક્ષ્મીની કૃપા મેળવવાનો દિવસ.",
			te: "చీకటిపై వెలుగు సాధించిన విజయానికి ప్రతీకగా దీపాలు వెలిగించే దివ్య పండుగ.",
			ta: "தீபங்களை ஏற்றி இருள் நீக்கி ஒளி பரப்பும் ஆனந்தத் திருநாள்.",
			kn: "ಮನೆ-ಮನ ಬೆಳಗುವ ಬೆಳಕಿನ ಹಬ್ಬ ಮತ್ತು ಧನಲಕ್ಷ್ಮಿ ಪೂಜೆ.",
			ml: "തിന്മയുടെ മേൽ നന്മയുടെ വിജയമായി ദീപങ്ങൾ തെളിയിക്കുന്ന ഉത്സവം.",
			bn: "আলোর উৎসব দীপাবলি এবং অমাবস্যার নিশীথে মা কালীর মহাপূজা।",
			or: "ଦୀପାବଳୀ ଆଲୋକର ପର୍ବ ଏବଂ ପିତୃପୁରୁଷଙ୍କୁ ଦୀପଦାନ।",
			pa: "ਰੌਸ਼ਨੀਆਂ ਦਾ ਤਿਉਹਾਰ ਦੀਵਾਲੀ ਅਤੇ ਸਿੱਖ ਇਤਿਹਾਸ ਦਾ ਬੰਦੀ ਛੋੜ ਦਿਵਸ।",
			as: "পোহৰৰ মহা উৎসৱ দীপাৱলী আৰু দেৱী লক্ষ্মীৰ বন্দনা।"
		}
	},
	"chhath-puja-2027": {
		name: {
			en: "Chhath Puja (Surya Shashthi)",
			hi: "छठ पूजा (सूर्य षष्ठी / डाला छठ)",
			mr: "छठ पूजा (सूर्य षष्ठी)",
			gu: "છઠ પૂજા (સૂર્ય ષષ્ઠી)",
			te: "ఛఠ్ పూజ (సూర్య షష్ఠి)",
			ta: "சத் பூஜை (சூரிய ஷஷ்டி)",
			kn: "ಛಠ್ ಪೂಜೆ (ಸೂರ್ಯ ಷಷ್ಠಿ)",
			ml: "ഛത്ത് പൂജ",
			bn: "ছট পূজা (সূর্য ষষ্ঠী)",
			or: "ଛଠ ପୂଜା (ସୂର୍ଯ୍ୟ ଷଷ୍ଠୀ)",
			pa: "ਛਠ ਪੂਜਾ",
			as: "ছট পূজা (সূৰ্য ষষ্ঠী)"
		},
		summary: {
			en: "The 4-day Vedic solar festival dedicated to Sun God and Chhathi Maiya with evening and morning Arghya.",
			hi: "भगवान सूर्य एवं छठी मइया की उपासना का ४ दिवसीय महाव्रत। अस्ताचल एवं उदीयमान सूर्य को अर्घ्य दिया जाता है।",
			mr: "सूर्यदेव आणि षष्ठी देवीच्या पूजेचा ४ दिवसांचा कठीण निर्जला उपवास व नदीकाठी अर्घ्यदान.",
			gu: "સૂર્યનારાયણ અને છઠ્ઠી મૈયાની ઉપાસનાનો પવિત્ર મહાપર્વ.",
			te: "సూర్య భగవానునికి మరియు ఛఠీ మాతకు నదీ తీరాలలో సమర్పించే పవిత్ర అర్ఘ్య ప్రదానం.",
			ta: "சூரிய தேவனுக்கும் சத்தி மாயிக்கும் நன்றி செலுத்தும் புனித பெருவிழா.",
			kn: "ಸೂರ್ಯ ದೇವರಿಗೆ ಮತ್ತು ಛಠಿ ಮಾಯಿಗೆ ನದಿ ತೀರದಲ್ಲಿ ಅರ್ಘ್ಯ ಸಮರ್ಪಿಸುವ ಮಹಾವ್ರತ.",
			ml: "സൂര്യഭഗവാനെ ആരാധിക്കുന്ന നാല് ദിവസത്തെ ഛത്ത് പൂജ.",
			bn: "সূর্যদেব ও ষষ্ঠী মাতার পরম ভক্তিময় ব্রত ও নদীঘাটে সান্ধ্য ও প্রাতঃ অর্ঘ্য প্রদান।",
			or: "ସୂର୍ଯ୍ୟ ଦେବତା ଓ ଛଠୀ ମାତାଙ୍କ ପବିତ୍ର ଅର୍ଘ୍ୟଦାନ ପର୍ବ।",
			pa: "ਭਗਵਾਨ ਸੂਰਜ ਦੀ ਅਰਾਧਨਾ ਅਤੇ ਅਰਘ ਦੇਣ ਦਾ ਮਹਾਵਰਤ।",
			as: "ভগৱান সূৰ্যদেৱ আৰু ষষ্ঠী দেৱীৰ পৱিত্ৰ অৰ্ঘ্যদান উৎসৱ।"
		}
	}
};
var MUHURAT_TRANSLATIONS = {
	marriage: {
		title: {
			en: "Marriage Muhurat 2027 (Shubh Vivah Dates)",
			hi: "विवाह मुहूर्त २०२७ (शुभ विवाह लग्न तिथियां)",
			mr: "विवाह मुहूर्त २०२७ (शुभ विवाह लग्न व शुभ तारखा)",
			gu: "વિવાહ મુહૂર્ત ૨૦૨૭ (શુભ લગ્ન તારીખો)",
			te: "వివాహ ముహూర్తాలు 2027 (శుభ వివాహ లగ్నాలు)",
			ta: "திருமண முகூர்த்த நாட்கள் 2027 (சுப முகூர்த்தம்)",
			kn: "ವಿವಾಹ ಮುಹೂರ್ತ 2027 (ಶುಭ ಲಗ್ನ ದಿನಾಂಕಗಳು)",
			ml: "വിവാഹ മുഹൂർത്തങ്ങൾ 2027 (ശുഭ വിവാഹ തീയതികൾ)",
			bn: "বিবাহ মুহূর্ত ২০২৭ (শুভ বিবাহ লগ্ন ও দিনপঞ্জি)",
			or: "ବିବାହ ମୁହୂର୍ତ୍ତ ୨୦୨୭ (ଶୁଭ ବିବାହ ଲଗ୍ନ ତାରିଖ)",
			pa: "ਵਿਆਹ ਮੁਹੂਰਤ ੨੦੨੭ (ਸ਼ੁਭ ਵਿਆਹ ਲਗਨ)",
			as: "বিবাহৰ শুভ মুহূৰ্ত ২০২৭ (শুভ বিবাহ লগ্ন)"
		},
		subtitle: {
			en: "Auspicious Vedic Wedding Dates & Lagna Timings for 2027",
			hi: "वर्ष २०२७ के सम्पूर्ण शुभ विवाह लग्न, नक्षत्र एवं फेरों का समय",
			mr: "वर्ष २०२७ मधील सर्व शुभ विवाह तिथी, नक्षत्र व लग्न घटिका",
			gu: "વિક્રમ સંવત અને ૨૦૨૭ ના શ્રેષ્ઠ લગ્ન મુહૂર્ત અને તારીખો",
			te: "2027 లో అత్యంత శ్రేష్టమైన పెళ్లి ముహూర్తాలు మరియు తిథులు",
			ta: "2027 ஆம் ஆண்டின் சுப திருமண முகூர்த்த தினங்கள் மற்றும் நேரங்கள்",
			kn: "2027 ರ ಮಂಗಳಕರ ವಿವಾಹ ಲಗ್ನಗಳು ಮತ್ತು ಮುಹೂರ್ತ ಸಮಯ",
			ml: "2027 ലെ ഏറ്റവും അനുയോജ്യമായ വിവാഹ മുഹൂർത്തങ്ങൾ",
			bn: "২০২৭ সালের নির্ভুল বৈদিক বিবাহ লগ্ন ও শুভ দিনপঞ্জি",
			or: "୨୦୨୭ ର ଶୁଭ ବିବାହ ଯୋଗ, ନକ୍ଷତ୍ର ଓ ଲଗ୍ନ ସମୟ",
			pa: "੨੦੨੭ ਦੇ ਸਾਰੇ ਸ਼ੁਭ ਵਿਆਹ ਦਿਨ ਅਤੇ ਲਗਨ ਵੇਲੇ",
			as: "২০২৭ বৰ্ষৰ সকলো শুভ বিবাহৰ দিন আৰু লগ্ন"
		},
		description: {
			en: "Calculated using Guru and Shukra Tara Udaya, avoiding combust periods (Tara Astha), Kharmas, and Chaturmas. Prime auspicious months are January, February, April, May, June, November, and December.",
			hi: "गुरु एवं शुक्र तारा के उदित रहने पर आधारित। मलमास, खरमास और चातुर्मास का त्याग कर शुद्ध लग्न तिथियां निर्धारित की गई हैं।",
			mr: "गुरु आणि शुक्र तारा उदित असताना काढलेले शास्त्रोक्त मुहूर्त. चातुर्मास व खरमास वगळून शुद्ध विवाह तारखा.",
			gu: "ગુરુ અને શુક્ર તારાના ઉદય અનુસાર ગણતરી કરેલ. કમૂરતા અને ચાતુર્માસ સિવાયના સર્વશ્રેષ્ઠ મુહૂર્ત.",
			te: "గురు, శుక్ర మూఢమిలు లేకుండా మరియు చాతుర్మాస్య దోషాలు లేని నిర్దుష్టమైన వివాహ లగ్నాలు.",
			ta: "குரு மற்றும் சுக்கிரன் சுப பலம் பெற்றுள்ள நன்னாட்களில் அமைக்கப்பட்ட திருமண தேதிகள்.",
			kn: "ಗುರು-ಶುಕ್ರ ಅಸ್ತವಿಲ್ಲದ ಮತ್ತು ಚಾತುರ್ಮಾಸವಿಲ್ಲದ ಶುದ್ಧ ವೈದಿಕ ವಿವಾಹ ದಿನಾಂಕಗಳು.",
			ml: "ഗുരു, ശുക്ര അസ്തമയങ്ങൾ ഒഴിവാക്കി നിർണ്ണയിച്ച ഉത്തമ വിവാഹ മുഹൂർത്തങ്ങൾ.",
			bn: "বৃহস্পতি ও শুক্রের শুভ উদয়কালে মলমাস ও চাতুর্মাস বাদ দিয়ে নির্ধারিত শুভ বিবাহ লগ্ন।",
			or: "ଗୁରୁ ଓ ଶୁକ୍ର ଉଦୟ ଥିବା ଶୁଦ୍ଧ ବିବାହ ଲଗ୍ନ ତାରିଖ।",
			pa: "ਗੁਰੂ ਅਤੇ ਸ਼ੁੱਕਰ ਤਾਰੇ ਦੀ ਸ਼ੁਭ ਸਥਿਤੀ ਅਨੁਸਾਰ ਤਿਆਰ ਕੀਤੇ ਵਿਆਹ ਮੁਹੂਰਤ।",
			as: "গুৰু আৰু শুক্ৰ তৰাৰ শুভ উদয় অনুসৰি নিৰ্ধাৰিত বিবাহ লগ্ন।"
		},
		rules: {
			en: [
				"Ensure Jupiter (Guru) and Venus (Shukra) are not combust (Astha).",
				"Avoid solar/lunar eclipse shadow periods and Bhadra.",
				"Match boy and girl horoscopes through 36 Guna Ashta-Koota Milan.",
				"Select fixed or movable auspicious Lagna like Vrishabha, Mithuna, Kanya, Dhanu, or Meena."
			],
			hi: [
				"गुरु और शुक्र तारा का अस्त (तारा अस्त) न होना सुनिश्चित करें।",
				"सूर्य/चंद्र ग्रहण काल और भद्रा में विवाह संस्कार वर्जित है।",
				"वर-वधू की जन्म कुंडलियों का ३६ गुण अष्टकूट मिलान अवश्य करें।",
				"शुभ लग्न (वृषभ, मिथुन, कन्या, तुला, धनु, मीन) में फेरे संपन्न करें।"
			],
			mr: [
				"गुरु आणि शुक्र तारा अस्त नसण्याची खात्री करा.",
				"ग्रहण काळ, भद्रा आणि क्षय तिथीमध्ये विवाह टाळावा.",
				"वर-वधूच्या ३६ गुणांचे अष्टकूट मिलन करून योग्य तिथी निवडा.",
				"शुभ लग्न घटिकेत (वृषभ, मिथुन, कन्या, धनु, मीन) विवाह विधी संपन्न करा."
			],
			gu: [
				"ગુરુ અને શુક્ર તારા અસ્ત ન હોવા જોઈએ.",
				"ગ્રહણ અને ભદ્રા કાળમાં લગ્ન વર્જિત છે.",
				"વર અને કન્યાની કુંડળીનું ૩૬ ગુણ મિલન કરો.",
				"શુભ લગ્ન અને ચોઘડિયામાં ફેરા લેવા."
			],
			te: [
				"గురు, శుక్ర మౌఢ్యమిలు లేని కాలాలను ఎంచుకోండి.",
				"గ్రహణ సమయాలు మరియు వర్జ్యం, దుర్ముహూర్తాలలో వివాహం చేయకూడదు.",
				"వధూవరుల 36 గుణ అష్టకూట మేళనం తప్పనిసరిగా చూడండి.",
				"శుభ లగ్నంలో మాంగల్యధారణ మరియు సప్తపది జరపాలి."
			],
			ta: [
				"குரு மற்றும் சுக்கிரன் அஸ்தமனம் இல்லாத சுப காலத்தை தேர்ந்தெடுக்கவும்.",
				"ராகு காலம், எமகண்டம் மற்றும் கிரகண காலங்களை தவிர்க்கவும்.",
				"மணமக்கள் ஜாதக பொருத்தத்தை 36 குணங்கள் மூலம் ஆராயவும்.",
				"சுப லக்னத்தில் தாலி கட்டும் நிகழ்வை நடத்தவும்."
			],
			kn: [
				"ಗುರು ಮತ್ತು ಶುಕ್ರ ಮೌಢ್ಯವಿಲ್ಲದ ದಿನಗಳನ್ನು ಆಯ್ಕೆ ಮಾಡಿ.",
				"ರಾಹುಕಾಲ, ಯಮಗಂಡ ಮತ್ತು ಗ್ರಹಣ ಕಾಲಗಳನ್ನು ತ್ಯಜಿಸಿ.",
				"ವರ-ವಧು 36 ಗುಣ ಅಷ್ಟಕೂಟ ಹೊಂದಾಣಿಕೆ ಪರೀಕ್ಷಿಸಿ.",
				"ಶುಭ ಲಗ್ನ ಮುಹೂರ್ತದಲ್ಲಿ ಸಪ್ತಪದಿ ನೆರವೇರಿಸಿ."
			],
			ml: [
				"ഗുരു-ശുക്ര മൗഢ്യം ഇല്ലാത്ത ശുഭദിനങ്ങൾ തിരഞ്ഞെടുക്കുക.",
				"രാഹുകാലവും ഗ്രഹണ സമയങ്ങളും പൂർണ്ണമായി ഒഴിവാക്കുക.",
				"വരന്റെയും വധുവിന്റെയും 36 ഗുണ പൊരുത്തം നോക്കുക.",
				"ഉത്തമ ലഗ്നത്തിൽ താലികെട്ട് നടത്തുക."
			],
			bn: [
				"বৃহস্পতি ও শুক্রের অস্তকাল বর্জনীয়।",
				"গ্রহণ এবং ভদ্রাকালে বিবাহ সম্পূর্ণ নিষিদ্ধ।",
				"বর-কন্যার ৩৬ গুণের অষ্টকূট কোষ্ঠী মিলন যাচাই করুন।",
				"শুভ লগ্ন ও প্রদোষে সাতপাকে বাঁধা পড়ার অনুষ্ঠান সম্পন্ন করুন।"
			],
			or: [
				"ଗୁରୁ ଓ ଶୁକ୍ର ଅସ୍ତ ନଥିବା ଶୁଭ ଦିନ ବାଛନ୍ତୁ।",
				"ରାହୁକାଳ ଓ ଭଦ୍ରା ସମୟରେ ବିବାହ ବର୍ଜନୀୟ।",
				"ବର-କନ୍ୟାଙ୍କ ୩୬ ଗୁଣ ମିଳନ ଯାଞ୍ଚ କରନ୍ତୁ।",
				"ଶୁଭ ଲଗ୍ନରେ ହସ୍ତଗଣ୍ଠି ପକାନ୍ତୁ।"
			],
			pa: [
				"ਗੁਰੂ ਅਤੇ ਸ਼ੁੱਕਰ ਅਸਤ ਦੇ ਦਿਨਾਂ ਤੋਂ ਬਚੋ।",
				"ਰਾਹੂ ਕਾਲ ਅਤੇ ਗ੍ਰਹਿਣ ਵੇਲੇ ਵਿਆਹ ਨਾ ਕਰੋ।",
				"ਵਰ ਅਤੇ ਕੰਨਿਆ ਦਾ ੩੬ ਗੁਣ ਮਿਲਾਨ ਕਰਵਾਓ।",
				"ਸ਼ੁਭ ਲਗਨ ਵਿੱਚ ਲਾਵਾਂ-ਫੇਰੇ ਸੰਪੰਨ ਕਰੋ।"
			],
			as: [
				"গুৰু আৰু শুক্ৰ অস্ত নোহোৱা দিন বাছক।",
				"গ্ৰহণ আৰু ভদ্ৰা কালত বিবাহ নিষিদ্ধ।",
				"দৰা-কইনাৰ ৩৬ গুণ মিলন পৰীক্ষা কৰক।",
				"শুভ লগ্নত বিবাহ অনুষ্ঠান সম্পন্ন কৰক।"
			]
		}
	},
	"griha-pravesh": {
		title: {
			en: "Griha Pravesh Muhurat 2027 (Housewarming Dates)",
			hi: "गृह प्रवेश मुहूर्त २०२७ (वास्तु शांति एवं नवीन गृह प्रवेश)",
			mr: "गृह प्रवेश मुहूर्त २०२७ (वास्तू शांती व नवीन घर प्रवेश)",
			gu: "ગૃહ પ્રવેશ મુહૂર્ત ૨૦૨૭ (નવા ઘરમાં પ્રવેશ / વાસ્તુ પૂજન)",
			te: "గృహ ప్రవేశం ముహూర్తాలు 2027 (వాస్తు శాంతి)",
			ta: "கிரகப்பிரவேச முகூர்த்தம் 2027 (புதுமனை புகுவிழா)",
			kn: "ಗೃಹ ಪ್ರವೇಶ ಮುಹೂರ್ತ 2027 (ವಾಸ್ತು ಶಾಂತಿ)",
			ml: "ഗൃഹപ്രവേശം മുഹൂർത്തങ്ങൾ 2027 (പാലുകാച്ചൽ)",
			bn: "গৃহপ্রবেশ মুহূর্ত ২০২৭ (বাস্তু শান্তি ও গৃহপ্রবেশ)",
			or: "ଗୃହ ପ୍ରବେଶ ମୁହୂର୍ତ୍ତ ୨୦୨୭ (ବାସ୍ତୁ ପୂଜା)",
			pa: "ਗ੍ਰਹਿ ਪ੍ਰਵੇਸ਼ ਮੁਹੂਰਤ ੨੦੨੭ (ਨਵੇਂ ਘਰ ਪ੍ਰਵੇਸ਼)",
			as: "গৃহ প্ৰৱেশৰ শুভ মুহূৰ্ত ২০২৭ (বাস্তু শান্তি)"
		},
		subtitle: {
			en: "Auspicious Timings for Entering a New Home in 2027",
			hi: "नवीन निर्मित या क्रय किए गए मकान में प्रवेश की शुभ तिथियां",
			mr: "नवीन फ्लॅट, घर किंवा जागेत वास्तू पूजनासाठी शुभ तिथी",
			gu: "નવા મકાનમાં વાસ્તુ પૂજા અને કળશ પ્રવેશની શ્રેષ્ઠ તારીખો",
			te: "నూతన గృహ ప్రవేశానికి మరియు వాస్తు హోమానికి శుభ ముహూర్తాలు",
			ta: "புதிய வீட்டில் குடிபுகுவதற்கான மங்களகரமான சுப தினங்கள்",
			kn: "ಹೊಸ ಮನೆ ಪ್ರವೇಶ ಮತ್ತು ವಾಸ್ತು ಪೂಜೆಯ ಶುಭ ದಿನಗಳು",
			ml: "പുതിയ വീട്ടിലേക്ക് താമസം തുടങ്ങാൻ അനുയോജ്യമായ തീയതികൾ",
			bn: "নতুন বাড়িতে প্রবেশ ও বাস্তু শান্তির শ্রেষ্ঠ বৈদিক তিথি",
			or: "ନୂତନ ଗୃହ ପ୍ରବେଶ ଓ କଳସ ସ୍ଥାପନାର ଶୁଭ ବେଳା",
			pa: "ਨਵੇਂ ਘਰ ਵਿੱਚ ਪ੍ਰਵੇਸ਼ ਅਤੇ ਵਾਸਤੂ ਸ਼ਾਂਤੀ ਦਾ ਸਮਾਂ",
			as: "নতুন ঘৰত প্ৰৱেশ আৰু বাস্তু পূজাৰ বাবে শুভ সময়"
		},
		description: {
			en: "Vastu Shastra recommends entering a new home during Uttarayana, in auspicious tithis (Dwitiya, Tritiya, Panchami, Saptami, Dashami, Ekadashi, Trayodashi) and fixed lagna.",
			hi: "उत्तरायण, शुक्ल पक्ष एवं स्थिर लग्न में गृह प्रवेश अत्यंत कल्याणकारी होता है। वास्तु शांति एवं नवग्रह हवन के साथ प्रवेश करें।",
			mr: "उत्तरायण, शुक्ल पक्ष आणि स्थिर लग्नात गृहप्रवेश केल्यास घरात सुख-समृद्धी नांदते.",
			gu: "વાસ્તુ શાસ્ત્ર મુજબ ઉત્તરાયણ અને શુભ તિથિઓમાં નવા ઘરમાં પ્રવેશ મંગલકારી છે.",
			te: "ఉత్తరాయణం, శుక్ల పక్షం మరియు స్థిర లగ్నాలలో గృహ ప్రవేశం చేయడం వల్ల అష్టైశ్వర్యాలు సిద్ధిస్తాయి.",
			ta: "உத்தராயண காலத்தில் வளர்பிறை நாட்களில் புதுமனை புகுவது சர்வ மங்களங்களை தரும்.",
			kn: "ಉತ್ತರಾಯಣ ಕಾಲದಲ್ಲಿ ವಾಸ್ತು ಶಾಂತಿ ಮಾಡಿ ಹೊಸ ಮನೆ ಪ್ರವೇಶಿಸುವುದು ಅತ್ಯಂತ ಮಂಗಳಕರ.",
			ml: "ഉത്തരായന കാലത്ത് നടത്തുന്ന ഗൃഹപ്രവേശം കുടുംബത്തിൽ ഐശ്വര്യം നിറയ്ക്കും.",
			bn: "উত্তরায়ণ ও শুক্লপক্ষের স্থির লগ্নে গৃহপ্রবেশ করলে সুখ-সমৃদ্ধি বৃদ্ধি পায়।",
			or: "ଉତ୍ତରାୟଣ ଓ ଶୁକ୍ଲ ପକ୍ଷରେ ଗୃହ ପ୍ରବେଶ ସୁଖଶାନ୍ତି ପ୍ରଦାନ କରେ।",
			pa: "ਉੱਤਰਾਯਣ ਅਤੇ ਸ਼ੁਭ ਤਿਥੀਆਂ ਵਿੱਚ ਗ੍ਰਹਿ ਪ੍ਰਵੇਸ਼ ਕਰਨ ਨਾਲ ਬਰਕਤ ਰਹਿੰਦੀ ਹੈ।",
			as: "উত্তৰায়ণ আৰু শুক্লপক্ষত গৃহ প্ৰৱেশ কৰিলে পৰিয়ালত সমৃদ্ধি বাঢ়ে।"
		},
		rules: {
			en: [
				"Boil fresh milk in a new vessel until it overflows to the right, signifying abundance.",
				"Carry a copper Kalash filled with sacred water, mango leaves, and coconut across threshold.",
				"Enter with the right foot forward while chanting auspicious mantras.",
				"Perform Vastu Shanti, Ganesha Puja, and Navagraha Havan before staying overnight."
			],
			hi: [
				"नए बर्तन में दूध उबालें और उसे दाहिनी ओर उफनने दें (समृद्धि का प्रतीक)।",
				"तांबे के कलश में गंगाजल, आम के पत्ते और नारियल रखकर दाहिना पैर आगे रखकर प्रवेश करें।",
				"गृह प्रवेश से पूर्व वास्तु शांति एवं नवग्रह शांति हवन संपन्न करें।",
				"प्रवेश के दिन घर को खाली न छोड़ें, उसी रात वहां शयन करें।"
			],
			mr: [
				"नवीन पात्रात दूध उकळवा आणि ते उजव्या बाजूला उतू जाऊ द्या.",
				"तांब्याच्या कलशात पाणी, आंब्याची पाने व नारळ ठेवून उजवा पाय पुढे टाकून प्रवेश करा.",
				"घरात प्रथम गणपती पूजन, वास्तू शांती व नवग्रह हवन करा.",
				"गृहप्रवेशाच्या दिवशी घर रिकामे ठेवू नये, रात्री तिथेच मुक्काम करावा."
			],
			gu: [
				"નવા વાસણમાં દૂધ ઉકાળી લક્ષ્મીજીનું સ્વાગત કરવું.",
				"તાંબાના કળશમાં ગંગાજળ, આંબાના પાન અને નાળિયેર રાખી જમણો પગ મૂકી પ્રવેશ કરવો.",
				"વાસ્તુ શાંતિ અને ગણેશ હવન અવશ્ય કરાવવો."
			],
			te: [
				"కొత్త పాత్రలో పాలు పొంగించి ఇష్టదైవానికి నైవేద్యం పెట్టాలి.",
				"తామ్ర కలశంలో గంగాజలం, మామిడి ఆకులు, కొబ్బరికాయతో కుడికాలు ముందుంచి ప్రవేశించాలి.",
				"వాస్తు శాంతి, నవగ్రహ హోమం తప్పనిసరిగా చేయాలి."
			],
			ta: [
				"புதிய பாத்திரத்தில் பால் காய்ச்சி பொங்க விட வேண்டும்.",
				"மங்கல கலசத்தை கையில் ஏந்தி வலது காலை முன்வைத்து நுழைய வேண்டும்.",
				"வாஸ்து சாந்தி மற்றும் கணபதி ஹோமம் செய்தல் அவசியம்."
			],
			kn: [
				"ಹೊಸ ಪಾತ್ರೆಯಲ್ಲಿ ಹಾಲು ಉಕ್ಕಿಸಿ ದೇವರಿಗೆ ಅರ್ಪಿಸಿ.",
				"ಕಲಶ ಹೊತ್ತು ಬಲಗಾಲಿಟ್ಟು ಮನೆ ಪ್ರವೇಶಿಸಬೇಕು.",
				"ವಾಸ್ತು ಶಾಂತಿ ಹಾಗೂ ನವಗ್ರಹ ಹೋಮ ಮಾಡಬೇಕು."
			],
			ml: [
				"പുതിയ പാത്രത്തിൽ പാൽ തിളപ്പിച്ച് ഐശ്വര്യം വരുത്തുക.",
				"പൂർണ്ണകുംഭം ഏന്തി വലതുകാൽ വെച്ച് ഗൃഹത്തിലേക്ക് പ്രവേശിക്കുക.",
				"വാസ്തുപൂജയും ഗണപതിഹോമവും നടത്തുക."
			],
			bn: [
				"নতুন পাত্রে দুধ উথলিয়ে লক্ষ্মীর আগমন প্রার্থনা করুন।",
				"তামার কলসে গঙ্গাজল ও নারকেল নিয়ে ডান পা আগে রেখে গৃহে প্রবেশ করুন।",
				"বাস্তু শান্তি ও নবগ্রহ হোম সম্পন্ন করুন।"
			],
			or: [
				"ନୂଆ ପାତ୍ରରେ କ୍ଷୀର ଉତୁରାଇ ଠାକୁରଙ୍କୁ ଅର୍ପଣ କରନ୍ତୁ।",
				"ପୂର୍ଣ୍ଣ କଳସ ନେଇ ଡାହାଣ ଗୋଡ଼ ଆଗରେ ରଖି ପ୍ରବେଶ କରନ୍ତୁ।",
				"ବାସ୍ତୁ ଶାନ୍ତି ଯଜ୍ଞ ସମ୍ପନ୍ନ କରନ୍ତୁ।"
			],
			pa: [
				"ਨਵੇਂ ਭਾਂਡੇ ਵਿੱਚ ਦੁੱਧ ਉਬਾਲ ਕੇ ਸ਼ੁਭ ਸ਼ੁਰੂਆਤ ਕਰੋ।",
				"ਕਲਸ਼ ਲੈ ਕੇ ਸੱਜਾ ਪੈਰ ਅੱਗੇ ਰੱਖ ਕੇ ਘਰ ਵੜੋ।",
				"ਵਾਸਤੂ ਸ਼ਾਂਤੀ ਅਤੇ ਹਵਨ ਕਰਵਾਓ।"
			],
			as: [
				"নতুন পাত্ৰত গাখীৰ উতলাই মংগল কামনা কৰক।",
				"কলহ লৈ সোঁ ভৰি আগবঢ়াই ঘৰত প্ৰৱেশ কৰক।",
				"বাস্তু শান্তি আৰু গণেশ পূজা সম্পন্ন কৰক।"
			]
		}
	},
	"vehicle-purchase": {
		title: {
			en: "Vehicle Purchase Muhurat 2027 (Vahan Kharid)",
			hi: "वाहन क्रय मुहूर्त २०२७ (कार, बाइक एवं नए वाहन खरीदने की शुभ तिथियां)",
			mr: "वाहन खरेदी मुहूर्त २०२७ (कार, बाईक व नवीन वाहन खरेदीसाठी शुभ वेळ)",
			gu: "વાહન ખરીદી મુહૂર્ત ૨૦૨૭ (કાર, બાઇક અને નવું વાહન ખરીદવાની શુભ તારીખો)",
			te: "వాహన కొనుగోలు ముహూర్తాలు 2027 (కారు, బైక్ శుభ దినాలు)",
			ta: "வாகனம் வாங்கும் சுப முகூர்த்தம் 2027 (கார், பைக் வாங்க)",
			kn: "ವಾಹನ ಖರೀದಿ ಮುಹೂರ್ತ 2027 (ಕಾರು, ಬೈಕ್ ಖರೀದಿ ದಿನಾಂಕ)",
			ml: "വാഹനം വാങ്ങാൻ ശുഭ മുഹൂർത്തങ്ങൾ 2027",
			bn: "গাড়ি ও যানবাহন ক্রয় মুহূর্ত ২০২৭",
			or: "ଯାନବାହନ କ୍ରୟ ମୁହୂର୍ତ୍ତ ୨୦୨୭ (ଗାଡ଼ି କିଣିବା ଶୁଭ ଦିନ)",
			pa: "ਵਾਹਨ ਖਰੀਦ ਮੁਹੂਰਤ ੨੦੨੭ (ਕਾਰ, ਬਾਈਕ ਖਰੀਦਣ ਦੇ ਦਿਨ)",
			as: "বাহন ক্ৰয়ৰ শুভ মুহূৰ্ত ২০২৭"
		},
		subtitle: {
			en: "Auspicious Dates to Buy Car, Bike & Commercial Vehicles in 2027",
			hi: "लाभ, अमृत एवं शुभ चौघड़िया में वाहन क्रय हेतु सर्वोत्तम दिन",
			mr: "शुभ, लाभ आणि अमृत चौघडियामध्ये वाहन घरी आणण्यासाठी शुभ तारखा",
			gu: "શુભ ચોઘડિયા અને નક્ષત્રમાં નવું વાહન ખરીદવાની યાદી",
			te: "శుభ, లాభ, అమృత చోఘడియాలలో వాహనాలు కొనుగోలు చేయడానికి మంచి రోజులు",
			ta: "சுப காரியங்களுக்கும் வாகன சேர்க்கைக்கும் ஏற்ற உன்னத நாட்கள்",
			kn: "ಲಾಭ, ಶುಭ, ಅಮೃತ ಚೌಘಡಿಯಾದಲ್ಲಿ ವಾಹನ ಖರೀದಿ ದಿನಗಳು",
			ml: "പുതിയ വാഹനം വാങ്ങാൻ ഏറ്റവും അനുകൂലമായ ദിവസങ്ങൾ",
			bn: "শুভ ও অমৃত চৌঘড়িয়ায় গাড়ি বা বাইক কেনার প্রশস্ত দিন",
			or: "ଶୁଭ ଚୌଘଡ଼ିଆରେ ନୂଆ ଗାଡ଼ି କିଣିବାର ତାରିଖ",
			pa: "ਸ਼ੁਭ ਚੌਘੜੀਏ ਵਿੱਚ ਨਵੀਂ ਗੱਡੀ ਜਾਂ ਸਕੂਟਰ ਖਰੀਦਣ ਦੇ ਦਿਨ",
			as: "শুভ সময়ত নতুন গাড়ী ক্ৰয়ৰ দিনপঞ্জী"
		},
		description: {
			en: "Purchasing a vehicle under beneficial Choghadiya (Shubh, Labh, Amrit) and auspicious nakshatras protects against mechanical issues and travel mishaps.",
			hi: "शुभ नक्षत्र एवं अमृत चौघड़िया में वाहन क्रय करने से यात्रा सुरक्षित रहती है एवं वाहन की दीर्घायु सुनिश्चित होती है।",
			mr: "शुभ नक्षत्रात व चौघडियात वाहन खरेदी केल्याने अपघात टळतात आणि प्रवास सुखकर होतो.",
			gu: "શુભ ચોઘડિયામાં વાહન ખરીદવાથી યાત્રા મંગલમય અને સુરક્ષિત બને છે.",
			te: "శుభ నక్షత్రాలలో వాహనం కొనడం వల్ల ప్రయాణాలు సురక్షితంగా సాగుతాయి.",
			ta: "சுப நக்ஷத்திரங்களில் வாகனம் வாங்குவது பயணங்களை பாதுகாப்பாக மாற்றும்.",
			kn: "ಶುಭ ಮುಹೂರ್ತದಲ್ಲಿ ವಾಹನ ತಂದರೆ ಪ್ರಯಾಣ ಸುಖಕರವಾಗಿರುತ್ತದೆ.",
			ml: "ശുഭ മുഹൂർത്തത്തിൽ വാഹനം വാങ്ങുന്നത് സുരക്ഷിത യാത്ര ഉറപ്പാക്കുന്നു.",
			bn: "শুভ নক্ষত্রে যানবাহন কিনলে পথ নিরাপদ ও যাত্রা মঙ্গলময় হয়।",
			or: "ଶୁଭ ଯୋଗରେ ଗାଡ଼ି କିଣିଲେ ଦୁର୍ଘଟଣା ଏଡ଼ାଯାଇପାରେ।",
			pa: "ਸ਼ੁਭ ਮਹੂਰਤ ਵਿੱਚ ਗੱਡੀ ਖਰੀਦਣ ਨਾਲ ਸਫਰ ਸੁਰੱਖਿਅਤ ਰਹਿੰਦਾ ਹੈ।",
			as: "শুভ নক্ষত্ৰত বাহন ক্ৰয় কৰিলে যাত্ৰা নিৰাপদ হয়।"
		},
		rules: {
			en: [
				"Draw a Swastika with vermilion (sindoor) and cow ghee on the hood.",
				"Break a coconut in front of the vehicle and distribute kernel as prasad.",
				"Place fresh lemons beneath all tires before driving home for the first time.",
				"Perform Vahan Puja at a Hanuman or Ganesha temple."
			],
			hi: [
				"वाहन के बोनट पर सिंदूर और घी से ॐ या स्वास्तिक चिन्ह बनाएं।",
				"वाहन के आगे नारियल फोड़ें और प्रसाद वितरित करें।",
				"सर्वप्रथम चलाते समय टायरों के नीचे नींबू रखें।",
				"हनुमान मंदिर या गणेश मंदिर में वाहन पूजा करवाएं।"
			],
			mr: [
				"वाहनाच्या बॉनेटवर कुंकू आणि तुपाने स्वस्तिक काढा.",
				"वाहनासमोर नारळ फोडून प्रसाद वाटावा.",
				"गाडी पहिल्यांदा चालवताना चारही चाकांखाली लिंबू ठेवावे.",
				"मारुती किंवा गणपती मंदिरात नेऊन वाहन पूजा करावी."
			],
			gu: [
				"વાહન પર સિંદૂરથી સ્વસ્તિક બનાવો અને નાળિયેર વધેરો.",
				"ગાડીના ટાયર નીચે લીંબુ રાખી શુભ પ્રસ્થાન કરવું.",
				"હનુમાનજી અથવા ગણેશ મંદિરે પૂજા કરાવવી."
			],
			te: [
				"వాహనంపై కుంకుమతో స్వస్తిక గుర్తు వేసి కొబ్బరికాయ కొట్టాలి.",
				"చక్రాల కింద నిమ్మకాయలు ఉంచి ముందుకు నడపాలి.",
				"హనుమాన్ లేదా వినాయకుని గుడిలో వాహన పూజ చేయించాలి."
			],
			ta: [
				"வாகனத்தின் முன்பகுதியில் சந்தனம், குங்குமத்தால் சுவஸ்திக் வரையவும்.",
				"தேங்காய் உடைத்து சக்கரங்களின் கீழ் எலுமிச்சம்பழம் வைத்து எடுக்கவும்.",
				"விநாயகர் அல்லது ஆஞ்சநேயர் கோவிலில் பூஜை செய்யவும்."
			],
			kn: [
				"ವಾಹನದ ಮೇಲೆ ಕುಂಕುಮದಿಂದ ಸ್ವಸ್ತಿಕ ಬರೆದು ತೆಂಗಿನಕಾಯಿ ಒಡೆಯಿರಿ.",
				"ಟೈರ್‌ಗಳ ಕೆಳಗೆ ನಿಂಬೆಹಣ್ಣು ಇರಿಸಿ ಚಲಾಯಿಸಿ.",
				"ಆಂಜನೇಯ ಅಥವಾ ಗಣೇಶ ದೇವಸ್ಥಾನದಲ್ಲಿ ವಾಹನ ಪೂಜೆ ಮಾಡಿಸಿ."
			],
			ml: [
				"വാഹനത്തിൽ ചന്ദനവും കുങ്കുമവും ചാർത്തി നാളികേരം ഉടയ്ക്കുക.",
				"ടയറുകൾക്ക് താഴെ ചെറുനാരങ്ങ വെച്ച് വാഹനം മുന്നോട്ട് എടുക്കുക.",
				"ക്ഷേത്രത്തിൽ വെച്ച് വാഹനപൂജ നടത്തുക."
			],
			bn: [
				"গাড়ির বনেটে সিঁদুর ও ঘি দিয়ে স্বস্তিক আঁকুন ও নারকেল ভাঙুন।",
				"চার চাকার নিচে লেবু রেখে প্রথম যাত্রা শুরু করুন।",
				"হনুমানজি বা গণেশ মন্দিরে গাড়ি পূজা করান।"
			],
			or: [
				"ଗାଡ଼ି ଆଗରେ ସିନ୍ଦୂରରେ ସ୍ୱସ୍ତିକ ଆଙ୍କି ନଡ଼ିଆ ଭାଙ୍ଗନ୍ତୁ।",
				"ଚକ ତଳେ ଲେମ୍ବୁ ରଖି ଗାଡ଼ି ଆଗକୁ ବଢ଼ାନ୍ତୁ।",
				"ହନୁମାନ ମନ୍ଦିରରେ ବାହନ ପୂଜା କରାନ୍ତୁ।"
			],
			pa: [
				"ਗੱਡੀ ਉੱਤੇ ਸਿੰਦੂਰ ਨਾਲ ਸਵਾਸਤਿਕ ਬਣਾਓ ਅਤੇ ਨਾਰੀਅਲ ਭੰਨੋ।",
				"ਟਾਇਰਾਂ ਥੱਲੇ ਨਿੰਬੂ ਰੱਖ ਕੇ ਸ਼ੁਭ ਸ਼ੁਰੂਆਤ ਕਰੋ।",
				"ਮੰਦਰ ਵਿੱਚ ਜਾ ਕੇ ਵਾਹਨ ਪੂਜਾ ਕਰਵਾਓ।"
			],
			as: [
				"গাড়ীৰ ওপৰত সেন্দূৰেৰে স্বস্তিক আঁকক আৰু নাৰিকল ভাঙক।",
				"চকৰিৰ তলত নেমু ৰাখি প্ৰথম যাত্ৰা আৰম্ভ কৰক।",
				"মন্দিৰত বাহন পূজা সম্পন্ন কৰক।"
			]
		}
	},
	"property-purchase": {
		title: {
			en: "Property Purchase Muhurat 2027 (Land & Flat Registry)",
			hi: "संपत्ति क्रय एवं रजिस्ट्री मुहूर्त २०२७ (भूमि, प्लॉट एवं मकान रजिस्ट्री)",
			mr: "मालमत्ता खरेदी व नोंदणी मुहूर्त २०२७ (जमीन, घर व फ्लॅट खरेदी)",
			gu: "મિલકત ખરીદી અને દસ્તાવેજ મુહૂર્ત ૨૦૨૭ (જમીન, મકાન, પ્લોટ)",
			te: "ఆస్తి కొనుగోలు మరియు రిజిస్ట్రేషన్ ముహూర్తాలు 2027",
			ta: "சொத்து மற்றும் நிலம் வாங்கும் சுப முகூர்த்தம் 2027",
			kn: "ಆಸ್ತಿ ಖರೀದಿ ಮತ್ತು ನೋಂದಣಿ ಮುಹೂರ್ತ 2027 (ಜಮೀನು, ಮನೆ)",
			ml: "സ്ഥലവും വീടും വാങ്ങാൻ ഉത്തമ മുഹൂർത്തങ്ങൾ 2027",
			bn: "জমি ও সম্পত্তি রেজিস্ট্রি শুভ মুহূর্ত ২০২৭",
			or: "ଜମି ଓ ସମ୍ପତ୍ତି କ୍ରୟ-ରେଜିଷ୍ଟ୍ରି ମୁହୂର୍ତ୍ତ ୨୦୨୭",
			pa: "ਜ਼ਮੀਨ-ਜਾਇਦਾਦ ਰਜਿਸਟਰੀ ਮੁਹੂਰਤ ੨੦੨੭",
			as: "ভূমি আৰু সম্পত্তি ক্ৰয়ৰ শুভ মুহূৰ্ত ২০২৭"
		},
		subtitle: {
			en: "Plot, Flat & Land Registry Auspicious Timings in 2027",
			hi: "प्लॉट, फ्लैट एवं भूमि क्रय-विक्रय व बैनामा कराने की शुभ तिथियां",
			mr: "प्लॉट, जागा किंवा सदनिकेचा खरेदीखत व नोंदणी करण्यासाठी शुभ वेळ",
			gu: "જમીન દસ્તાવેજ, ફ્લેટ બુકિંગ અને ટોકન આપવાની શુભ તારીખો",
			te: "ప్లాట్లు, ఫ్లాట్లు మరియు భూముల రిజిస్ట్రేషన్ల కోసం మంచి రోజులు",
			ta: "நிலம் பத்திரம் பதிவு செய்யவும் அட்வான்ஸ் கொடுக்கவும் சிறந்த நாட்கள்",
			kn: "ಸ್ಥಿರಾಸ್ತಿ ಖರೀದಿ ಮತ್ತು ಪತ್ರ ನೋಂದಣಿಗೆ ಪ್ರಶಸ್ತ ದಿನಗಳು",
			ml: "ഭൂമി രജിസ്ട്രേഷനും അഡ്വാൻസ് നൽകാനും ഉള്ള ശുഭദിനങ്ങൾ",
			bn: "জমি, বাড়ি বা ফ্ল্যাট বায়না ও দলিলের শুভ তারিখ",
			or: "ପ୍ଲଟ, ଫ୍ଲାଟ୍ କିଣିବା ଓ ଦସ୍ତାବିଜ୍ ଲେଖିବାର ଶୁଭ ସମୟ",
			pa: "ਪਲਾਟ ਅਤੇ ਮਕਾਨ ਦੀ ਰਜਿਸਟਰੀ ਕਰਵਾਉਣ ਦੇ ਸ਼ੁਭ ਦਿਨ",
			as: "মাটি, ফ্লেট আদি ক্ৰয় আৰু ৰেজিষ্ট্ৰীৰ শুভ সময়"
		},
		description: {
			en: "Ideal dates for signing land deeds, plot registry, flat booking, and structural foundation laying according to Vedic astrology.",
			hi: "भूमि पूजन, रजिस्ट्री एवं संपत्ति के अनुबंध हस्ताक्षर हेतु स्थिर लग्न एवं शुभ नक्षत्रों का चयन किया गया है।",
			mr: "स्थिर लग्न आणि शुभ नक्षत्रात जमीन किंवा फ्लॅटची नोंदणी केल्यास मालमत्तेत भरभराट होते.",
			gu: "જમીન ખરીદી અને દસ્તાવેજ માટે સ્થિર લગ્ન શ્રેષ્ઠ ફળ આપે છે.",
			te: "స్థిర లగ్నాలలో భూమి రిజిస్ట్రేషన్ చేసుకోవడం వల్ల సంపద స్థిరంగా ఉంటుంది.",
			ta: "ஸ்திர லக்னத்தில் நிலம் வாங்குவது பரம்பரை சொத்தாக நிலைத்து நிற்கும்.",
			kn: "ಸ್ಥಿರ ಲಗ್ನದಲ್ಲಿ ಆಸ್ತಿ ನೋಂದಣಿ ಮಾಡಿಸುವುದು ಅತ್ಯಂತ ಶುಭ.",
			ml: "സ്ഥിര ലഗ്നങ്ങളിൽ സ്ഥലം രജിസ്റ്റർ ചെയ്യുന്നത് ദീർഘകാല ഐശ്വര്യം നൽകും.",
			bn: "স্থির লগ্নে জমি বা ফ্ল্যাট রেজিস্ট্রি করলে স্থাবর সম্পত্তির শ্রীবৃদ্ধি ঘটে।",
			or: "ସ୍ଥିର ଲଗ୍ନରେ ଜମି କିଣିଲେ ସମ୍ପତ୍ତି ବୃଦ୍ଧି ପାଏ।",
			pa: "ਸਥਿਰ ਲਗਨ ਵਿੱਚ ਜ਼ਮੀਨ ਖਰੀਦਣ ਨਾਲ ਬਰਕਤ ਆਉਂਦੀ ਹੈ।",
			as: "স্থিৰ লগ্নত ভূমি ক্ৰয় কৰিলে স্থায়ী সমৃদ্ধি লাভ হয়।"
		},
		rules: {
			en: ["Select fixed signs (Vrishabha, Simha, Vrishchika, Kumbha) for enduring asset stability.", "Avoid signing deeds on Saturdays during Rahu Kaal or Vishti (Bhadra) Karana."],
			hi: ["स्थिर राशि (वृषभ, सिंह, वृश्चिक, कुंभ) में रजिस्ट्री कराने से संपत्ति स्थिर रहती है।", "भद्रा काल, राहु काल एवं ग्रहण के दिन बैनामा या अनुबंध न करें।"],
			mr: ["स्थिर राशीत (वृषभ, सिंह, वृश्चिक, कुंभ) नोंदणी केल्यास वास्तू चिरकाल टिकते.", "भद्रा आणि राहू काळात खरेदीखतावर सह्या करणे टाळावे."],
			gu: ["સ્થિર રાશિઓમાં દસ્તાવેજ કરવાથી મિલકત કાયમ રહે છે.", "ભદ્રા અને રાહુ કાળમાં સહી-સિક્કા ન કરવા."],
			te: ["వృషభ, సింహ, వృశ్చిక, కుంభ స్థిర రాశులలో రిజిస్ట్రేషన్ చేయాలి.", "భద్ర మరియు రాహుకాలాలలో సంతకాలు చేయకూడదు."],
			ta: ["ரிஷபம், சிம்மம், விருச்சிகம், கும்பம் போன்ற ஸ்திர ராசிகளில் பத்திரப்பதிவு செய்யவும்.", "ராகு காலம் மற்றும் பத்ரா நேரத்தில் கையெழுத்திட வேண்டாம்."],
			kn: ["ಸ್ಥಿರ ರಾಶಿಗಳಲ್ಲಿ ಆಸ್ತಿ ನೋಂದಣಿ ಮಾಡಿಸಿ.", "ರಾಹುಕಾಲ ಹಾಗೂ ಭದ್ರಾ ಸಮಯದಲ್ಲಿ ಸಹಿ ಮಾಡಬೇಡಿ."],
			ml: ["സ്ഥിര രാശികളിൽ പത്രമെഴുത്ത് നടത്തുക.", "രാഹുകാലവും ഭദ്രയും ഒഴിവാക്കുക."],
			bn: ["বৃষ, সিংহ, বৃশ্চিক, কুম্ভের ন্যায় স্থির রাশিতে দলিল সম্পাদন করুন।", "ভদ্রা ও রাহুকাল এড়িয়ে চলুন।"],
			or: ["ସ୍ଥିର ରାଶିରେ ଜମି ରେଜିଷ୍ଟ୍ରି କରନ୍ତୁ।", "ରାହୁକାଳରେ ଦସ୍ତଖତ କରନ୍ତୁ ନାହିଁ।"],
			pa: ["ਸਥਿਰ ਰਾਸ਼ੀਆਂ ਵਿੱਚ ਰਜਿਸਟਰੀ ਕਰਵਾਓ।", "ਰਾਹੂ ਕਾਲ ਅਤੇ ਭਦਰਾ ਵੇਲੇ ਦਸਤਖਤ ਨਾ ਕਰੋ।"],
			as: ["স্থিৰ ৰাশিত দলিল সম্পাদন কৰক।", "ৰাহুকালত চহী কৰাৰ পৰা বিৰত থাকক।"]
		}
	},
	namkaran: {
		title: {
			en: "Namkaran Muhurat 2027 (Baby Naming Ceremony)",
			hi: "नामकरण संस्कार मुहूर्त २०२७ (शिशु नामकरण की शुभ तिथियां)",
			mr: "बारसे व नामकरण मुहूर्त २०२७ (बाळाच्या नामकरणासाठी शुभ वेळ)",
			gu: "નામકરણ સંસ્કાર મુહૂર્ત ૨૦૨૭ (બાળકનું નામ રાખવાની શુભ તારીખો)",
			te: "నామకరణం ముహూర్తాలు 2027 (పిల్లల పేర్లు పెట్టే శుభ దినాలు)",
			ta: "பெயர் சூட்டு விழா முகூர்த்தம் 2027 (நாமகரணம்)",
			kn: "ನಾಮಕರಣ ಮುಹೂರ್ತ 2027 (ಮಗುವಿಗೆ ಹೆಸರಿಡುವ ಶುಭ ದಿನಗಳು)",
			ml: "നാമകരണം മുഹൂർത്തങ്ങൾ 2027 (പേരിടൽ ചടങ്ങ്)",
			bn: "নামকরণ সংস্কার মুহূর্ত ২০২৭ (শিশুর নামকরণ)",
			or: "ନାମକରଣ ସଂସ୍କାର ମୁହୂର୍ତ୍ତ ୨୦୨୭ (ଶିଶୁ ନାମକରଣ ତାରିଖ)",
			pa: "ਨਾਮਕਰਣ ਸੰਸਕਾਰ ਮੁਹੂਰਤ ੨੦੨੭ (ਬੱਚੇ ਦਾ ਨਾਮ ਰੱਖਣ ਦੇ ਦਿਨ)",
			as: "নামকৰণ সংস্কাৰৰ শুভ মুহূৰ্ত ২০২৭"
		},
		subtitle: {
			en: "Auspicious Days for Naming Newborns in 2027",
			hi: "शिशु के जन्म नक्षत्र एवं चरण अनुसार शुभ नामकरण तिथियां",
			mr: "बाळाच्या जन्म नक्षत्रानुसार बारशाचे मंगल मुहूर्त",
			gu: "બાળકના જન્મ નક્ષત્ર અનુસાર શુભ નામકરણ મુહૂર્ત",
			te: "శిశువు జన్మ నక్షత్రం ఆధారంగా నామకరణం చేయడానికి శ్రేష్టమైన రోజులు",
			ta: "குழந்தையின் ஜன்ம நக்ஷத்திரத்திற்கு ஏற்ப பெயர் சூட்டும் சுப தினங்கள்",
			kn: "ಮಗುವಿನ ಜನ್ಮ ನಕ್ಷತ್ರದ ಪ್ರಕಾರ ನಾಮಕರಣ ಮಾಡಲು ಉತ್ತಮ ದಿನಗಳು",
			ml: "കുഞ്ഞിന്റെ ജന്മനക്ഷത്ര പ്രകാരം പേരിടാനുള്ള ഉത്തമ തീയതികൾ",
			bn: "শিশুর জন্ম নক্ষত্র অনুসারে শুভ নামকরণের তিথি",
			or: "ଶିଶୁର ଜନ୍ମ ନକ୍ଷତ୍ର ଅନୁସାରେ ନାମକରଣ ବେଳା",
			pa: "ਬੱਚੇ ਦੇ ਜਨਮ ਨਛੱਤਰ ਅਨੁਸਾਰ ਨਾਮਕਰਣ ਦੇ ਸ਼ੁਭ ਦਿਨ",
			as: "শিশুৰ জন্ম নক্ষত্ৰ অনুসৰি নামকৰণৰ দিন"
		},
		description: {
			en: "Namkaran Sanskar is traditionally performed on the 11th, 12th, or 16th day after birth, or on an auspicious nakshatra day.",
			hi: "जन्म के ११वें, १२वें या १६वें दिन अथवा शुभ नक्षत्र में नामकरण संस्कार करने से शिशु का आयुष्य एवं यश बढ़ता है।",
			mr: "जन्मानंतर ११ व्या, १२ व्या किंवा १६ व्या दिवशी बारसे करणे शास्त्रसंमत आहे.",
			gu: "જન્મના ૧૧મા કે ૧૨મા દિવસે નામકરણ સંસ્કાર કરવો શ્રેષ્ઠ છે.",
			te: "జన్మించిన 11వ లేదా 21వ రోజున నామకరణ సంస్కారం చేయడం సనాతన సంప్రదాయం.",
			ta: "பிறந்த 11, 12 அல்லது 16 ஆம் நாளில் பெயர் சூட்டுவது சிறப்பு.",
			kn: "ಜನಿಸಿದ 11ನೇ ಅಥವಾ 12ನೇ ದಿನ ನಾಮಕರಣ ಮಾಡುವುದು ಶ್ರೇಷ್ಠ.",
			ml: "കുഞ്ഞ് ജനിച്ച് 11 അല്ലെങ്കിൽ 28-ാം ദിവസം പേരിടൽ ചടങ്ങ് നടത്തുന്നു.",
			bn: "জন্মের একাদশ বা দ্বাদশ দিনে শুভ নক্ষত্রে নামকরণ সংস্কার কর্তব্য।",
			or: "ଜନ୍ମର ୧୧ଶ ବା ୨୧ଶ ଦିନରେ ଶିଶୁ ନାମକରଣ ବିଧି କରାଯାଏ।",
			pa: "ਜਨਮ ਦੇ ੧੧ਵੇਂ ਜਾਂ ੨੧ਵੇਂ ਦਿਨ ਬੱਚੇ ਦਾ ਨਾਮ ਰੱਖਿਆ ਜਾਂਦਾ ਹੈ।",
			as: "জন্মৰ ১১ বা ১২ দিনত নামকৰণ সংস্কাৰ কৰা হয়।"
		},
		rules: {
			en: ["Determine the child's Janma Rashi and Janma Nakshatra syllable (Charan).", "Father or elder whispers the sacred name into the baby's right ear first."],
			hi: ["शिशु की जन्म राशि एवं नक्षत्र चरण के नामाक्षर अनुसार नाम का चयन करें।", "पिता या कुल के वृद्ध सदस्य शिशु के दाहिने कान में प्रथम बार नाम का उच्चारण करें।"],
			mr: ["बाळाच्या जन्म नक्षत्र व चरणानुसार नामाक्षर निवडावे.", "वडिलांनी बाळाच्या उजव्या कानात हळूच नाव सांगावे."],
			gu: ["બાળકના જન્મ અક્ષર પરથી નામ રાખવું.", "પિતાએ બાળકના જમણા કાનમાં નામ ઉચ્ચારવું."],
			te: ["జన్మ నక్షత్ర పాదాన్ని బట్టి వచ్చే అక్షరంతో పేరు నిర్ణయించాలి.", "తండ్రి శిశువు కుడి చెవిలో మూడుసార్లు పేరు చెప్పాలి."],
			ta: ["ஜன்ம நக்ஷத்திர எழுத்தின்படி பெயர் தேர்ந்தெடுக்க வேண்டும்.", "தந்தை குழந்தையின் வலது காதில் பெயரை மும்முறை கூற வேண்டும்."],
			kn: ["ಜನ್ಮ ನಕ್ಷತ್ರದ ಅಕ್ಷರದಿಂದ ಹೆಸರು ಆಯ್ಕೆ ಮಾಡಿ.", "ತಂದೆ ಮಗುವಿನ ಬಲಕಿವಿಯಲ್ಲಿ ಹೆಸರನ್ನು ಪಿಸುಗುಟ್ಟಬೇಕು."],
			ml: ["ജന്മനക്ഷത്ര അക്ഷരത്തിൽ പേര് തിരഞ്ഞെടുക്കുക.", "അച്ഛൻ കുഞ്ഞിന്റെ വലതുചെവിയിൽ പേര് ചൊല്ലി വിളിക്കുക."],
			bn: ["জন্ম নক্ষত্রের চরণাক্ষর অনুযায়ী শুভ নাম নির্বাচন করুন।", "পিতা শিশুর ডান কানে প্রথমে নামটি উচ্চারণ করবেন।"],
			or: ["ଜନ୍ମ ନକ୍ଷତ୍ରର ଅକ୍ଷର ଅନୁସାରେ ନାମ ରଖନ୍ତୁ।", "ପିତା ଶିଶୁର ଡାହାଣ କାନରେ ନାମ କୁହନ୍ତୁ।"],
			pa: ["ਜਨਮ ਨਛੱਤਰ ਦੇ ਅੱਖਰ ਅਨੁਸਾਰ ਨਾਮ ਚੁਣੋ।", "ਪਿਤਾ ਬੱਚੇ ਦੇ ਸੱਜੇ ਕੰਨ ਵਿੱਚ ਨਾਮ ਬੋਲੇ।"],
			as: ["জন্ম নক্ষত্ৰৰ আখৰ অনুসৰি নাম নিৰ্বাচন কৰক।", "পিতাৰ দ্বাৰা শিশুৰ সোঁ কাণত নাম উচ্চাৰণ কৰক।"]
		}
	},
	"business-opening": {
		title: {
			en: "Business Opening Muhurat 2027 (Shop & Venture Dates)",
			hi: "व्यापार एवं प्रतिष्ठान उद्घाटन मुहूर्त २०२७ (दुकान, ऑफिस एवं नवीन व्यवसाय)",
			mr: "नवीन व्यवसाय व दुकान उद्घाटन मुहूर्त २०२७ (दुकान, ऑफिस व नवीन उपक्रम)",
			gu: "વેપાર અને દુકાન ઉદ્ઘાટન મુહૂર્ત ૨૦૨૭ (નવો ધંધો, ઓફિસ શરૂ કરવાની તારીખો)",
			te: "వ్యాపార ప్రారంభం ముహూర్తాలు 2027 (షాపు, ఆఫీస్ ఓపెనింగ్)",
			ta: "தொழில் மற்றும் கடை திறப்பு சுப முகூர்த்தம் 2027",
			kn: "ಹೊಸ ವ್ಯಾಪಾರ ಮತ್ತು ಮಳಿಗೆ ಆರಂಭ ಮುಹೂರ್ತ 2027",
			ml: "വ്യാപാര സ്ഥാപനങ്ങൾ തുടങ്ങാൻ ഉത്തമ മുഹൂർത്തങ്ങൾ 2027",
			bn: "নতুন ব্যবসা ও দোকান উদ্বোধন শুভ মুহূর্ত ২০২৭",
			or: "ନୂତନ ବ୍ୟବସାୟ ଓ ଦୋକାନ ଶୁଭାରମ୍ଭ ମୁହୂର୍ତ୍ତ ୨୦୨୭",
			pa: "ਨਵਾਂ ਕਾਰੋਬਾਰ ਅਤੇ ਦੁਕਾਨ ਸ਼ੁਰੂ ਕਰਨ ਦੇ ਮੁਹੂਰਤ ੨੦੨੭",
			as: "ব্যৱসায় আৰু দোকান উদ্বোধনৰ শুভ মুহূৰ্ত ২০২৭"
		},
		subtitle: {
			en: "Shop Opening, Office Inauguration & New Venture Dates in 2027",
			hi: "व्यापार में लाभ, स्थायी वृद्धि एवं ग्राहकों के विश्वास हेतु शुभ मुहूर्त",
			mr: "दुकानात लक्ष्मीची अखंड कृपा व आर्थिक प्रगतीसाठी शुभ मुहूर्त",
			gu: "નવો વેપાર, સ્ટાર્ટઅપ કે ફેક્ટરી શરૂ કરવા માટે સર્વોત્તમ તારીખો",
			te: "వ్యాపారాభివృద్ధి మరియు ధన లాభాల కోసం కొత్త దుకాణం తెరిచే శుభ దినాలు",
			ta: "தொழில் விருத்தி மற்றும் செல்வ செழிப்பு தரும் கடை திறப்பு சுப தினங்கள்",
			kn: "ವ್ಯಾಪಾರದಲ್ಲಿ ನಿರಂತರ ಲಾಭ ಮತ್ತು ಅಭಿವೃದ್ಧಿಗಾಗಿ ಶುಭ ಮುಹೂರ್ತಗಳು",
			ml: "വ്യാപാര അഭിവൃദ്ധിക്കായി പുതിയ സംരംഭങ്ങൾ തുടങ്ങാനുള്ള ദിനങ്ങൾ",
			bn: "ব্যবসা ও প্রতিষ্ঠানে লক্ষ্মীর কৃপা এবং আর্থিক উন্নতির শুভ দিন",
			or: "ଦୋକାନ ଓ ବ୍ୟବସାୟରେ ଲାଭ ଏବଂ ଉନ୍ନତିର ଶୁଭ ବେଳା",
			pa: "ਕਾਰੋਬਾਰ ਵਿੱਚ ਵਾਧੇ ਅਤੇ ਬਰਕਤ ਲਈ ਦੁਕਾਨ ਖੋਲ੍ਹਣ ਦੇ ਸ਼ੁਭ ਦਿਨ",
			as: "ব্যৱসায়ত লক্ষ্মীৰ কৃপা আৰু উন্নতিৰ শুভ সময়"
		},
		description: {
			en: "Starting a commercial venture during Labh, Shubh, or Amrit Choghadiya fosters financial expansion and enduring customer trust.",
			hi: "लाभ, शुभ अथवा अमृत चौघड़िया में प्रतिष्ठान का उद्घाटन करने से व्यवसाय में निरंतर वृद्धि एवं समृद्धि होती है।",
			mr: "लाभ, शुभ किंवा अमृत चौघडियामध्ये दुकानाचे उद्घाटन केल्यास व्यवसायात भरभराट होते.",
			gu: "લાભ અને અમૃત ચોઘડિયામાં મુહૂર્ત કરવાથી ધંધામાં અખૂટ લક્ષ્મી આવે છે.",
			te: "లాభ, శుభ, అమృత చోఘడియాలలో వ్యాపారం ప్రారంభిస్తే లాభాలు గడిస్తారు.",
			ta: "லாபம் மற்றும் சுப சோகடியாவில் தொழில் தொடங்குவது பணவரவை பெருக்கும்.",
			kn: "ಲಾಭ-ಅಮೃತ ಮುಹೂರ್ತದಲ್ಲಿ ವ್ಯಾಪಾರ ಆರಂಭಿಸಿದರೆ ಧನಲಾಭವಾಗುತ್ತದೆ.",
			ml: "ലാഭ, അമൃത മുഹൂർത്തങ്ങളിൽ കട തുടങ്ങുന്നത് ഐശ്വര്യം നൽകും.",
			bn: "লাভ বা অমৃত চৌঘড়িয়ায় ব্যবসার শুভারম্ভ করলে ধনবৃদ্ধি সুনিশ্চিত হয়।",
			or: "ଲାଭ ଓ ଶୁଭ ଚୌଘଡ଼ିଆରେ ବ୍ୟବସାୟ ଆରମ୍ଭ କଲେ ସଫଳତା ମିଳେ।",
			pa: "ਲਾਭ ਅਤੇ ਅੰਮ੍ਰਿਤ ਚੌਘੜੀਏ ਵਿੱਚ ਕੰਮ ਸ਼ੁਰੂ ਕਰਨ ਨਾਲ ਤਰੱਕੀ ਹੁੰਦੀ ਹੈ।",
			as: "লাভ আৰু অমৃত সময়ত ব্যৱসায় আৰম্ভ কৰিলে উন্নতি হয়।"
		},
		rules: {
			en: ["Place idols of Maa Lakshmi and Lord Ganesha facing North or East.", "Perform Ganesha puja, break coconut at the doorway, and make first sale to an elder."],
			hi: ["माँ लक्ष्मी एवं भगवान गणेश की प्रतिमा उत्तर या पूर्व दिशा की ओर स्थापित करें।", "मुख्य द्वार पर नारियल फोड़ें एवं प्रथम बिक्री किसी सम्मानीय वरिष्ठ व्यक्ति को करें।"],
			mr: ["माता लक्ष्मी आणि गणपती बाप्पाची मूर्ती उत्तर किंवा पूर्व दिशेला ठेवावी.", "दारावर नारळ फोडून पहिली विक्री एखाद्या ज्येष्ठ व्यक्तीला करावी."],
			gu: ["ગણેશજી અને લક્ષ્મીજીની સ્થાપના ઉત્તર કે પૂર્વ દિશામાં કરવી.", "ઉંબરે નાળિયેર વધેરી પ્રથમ બોણી વડીલ વ્યક્તિ સાથે કરવી."],
			te: ["లక్ష్మీదేవి, గణపతి విగ్రహాలను ఉత్తరం లేదా తూర్పు ముఖంగా ఉంచాలి.", "గుమ్మానికి కొబ్బరికాయ కొట్టి మొదటి అమ్మకం పెద్దవారికి చేయాలి."],
			ta: ["மகாலட்சுமி மற்றும் விநாயகரை வடக்கு அல்லது கிழக்கு நோக்கி வைக்கவும்.", "வாசலில் தேங்காய் உடைத்து முதல் வியாபாரத்தை தொடங்கவும்."],
			kn: ["ಲಕ್ಷ್ಮೀ-ಗಣೇಶ ವಿಗ್ರಹಗಳನ್ನು ಉತ್ತರ ಅಥವಾ ಪೂರ್ವಕ್ಕೆ ಮುಖ ಮಾಡಿ ಇರಿಸಿ.", "ದ್ವಾರದಲ್ಲಿ ತೆಂಗಿನಕಾಯಿ ಒಡೆದು ಮೊದಲ ಮಾರಾಟ ಮಾಡಿ."],
			ml: ["ഗണപതിയെയും ലക്ഷ്മീദേവിയെയും വടക്കോട്ടോ കിഴക്കോട്ടോ ദർശനമായി വെക്കുക.", "പൂജ കഴിഞ്ഞ് നാളികേരം ഉടച്ച് ആദ്യ വ്യാപാരം നടത്തുക."],
			bn: ["মা লক্ষ্মী ও গণেশের মূর্তি উত্তর বা পূর্বমুখী করে স্থাপন করুন।", "দরজায় নারকেল ভেঙে শুভ সূচনা করুন।"],
			or: ["ମା' ଲକ୍ଷ୍ମୀ ଓ ଗଣେଶଙ୍କ ମୂର୍ତ୍ତି ଉତ୍ତର ବା ପୂର୍ବ ମୁହଁ କରି ରଖନ୍ତୁ।", "ଦୁଆରେ ନଡ଼ିଆ ଭାଙ୍ଗି ପ୍ରଥମ ବିକ୍ରି କରନ୍ତୁ।"],
			pa: ["ਗਣੇਸ਼ ਜੀ ਅਤੇ ਲਕਸ਼ਮੀ ਮਾਤਾ ਦੀ ਪੂਜਾ ਕਰੋ।", "ਦਰਵਾਜ਼ੇ ਤੇ ਨਾਰੀਅਲ ਭੰਨ ਕੇ ਪਹਿਲਾ ਸੌਦਾ ਕਰੋ।"],
			as: ["মা লক্ষ্মী আৰু গণেশৰ মূৰ্তি উত্তৰ বা পূব দিশত স্থাপন কৰক।", "দুৱাৰমুখত নাৰিকল ভাঙি শুভ আৰম্ভণি কৰক।"]
		}
	}
};
var TITHI_TRANSLATIONS = {
	Pratipada: {
		en: "Pratipada",
		hi: "प्रतिपदा",
		mr: "प्रतिपदा",
		gu: "પડવો",
		te: "పాడ్యమి",
		ta: "பிரதமை",
		kn: "ಪಾಡ್ಯ",
		ml: "പ്രഥമ",
		bn: "প্রতিপদ",
		or: "ପ୍ରତିପଦା",
		pa: "ਪ੍ਰਤਿਪਦਾ",
		as: "প্ৰতিপদ"
	},
	Dwitiya: {
		en: "Dwitiya",
		hi: "द्वितीया",
		mr: "द्वितीया",
		gu: "બીજ",
		te: "విదియ",
		ta: "துவிதியை",
		kn: "ಬಿದಿಗೆ",
		ml: "ദ്വിതീയ",
		bn: "দ্বিতীয়া",
		or: "ଦ୍ୱିତୀୟା",
		pa: "ਦੂਜ",
		as: "দ্বিতীয়া"
	},
	Tritiya: {
		en: "Tritiya",
		hi: "तृतीया",
		mr: "तृतीया",
		gu: "ત્રીજ",
		te: "తదియ",
		ta: "திருதியை",
		kn: "ತದಿಗೆ",
		ml: "തൃതീയ",
		bn: "তৃতীয়া",
		or: "ତୃତୀୟା",
		pa: "ਤੀਜ",
		as: "তৃতীয়া"
	},
	Chaturthi: {
		en: "Chaturthi",
		hi: "चतुर्थी",
		mr: "चतुर्थी",
		gu: "ચોથ",
		te: "చవితి",
		ta: "சதுர்த்தி",
		kn: "ಚೌತಿ",
		ml: "ചതുർത്ഥി",
		bn: "চতুর্থী",
		or: "ଚତୁର୍ଥୀ",
		pa: "ਚੌਥ",
		as: "চতুৰ্থী"
	},
	Panchami: {
		en: "Panchami",
		hi: "पंचमी",
		mr: "पंचमी",
		gu: "પાંચમ",
		te: "పంచమి",
		ta: "பஞ்சமி",
		kn: "ಪಂಚಮಿ",
		ml: "പഞ്ചമി",
		bn: "পঞ্চমী",
		or: "ପଞ୍ଚମୀ",
		pa: "ਪੰਚਮੀ",
		as: "পঞ্চমী"
	},
	Shashthi: {
		en: "Shashthi",
		hi: "षष्ठी",
		mr: "षष्ठी",
		gu: "છઠ્ઠ",
		te: "షష్ఠి",
		ta: "சஷ்டி",
		kn: "ಷಷ್ಠಿ",
		ml: "ഷഷ്ഠി",
		bn: "ষষ্ঠী",
		or: "ଷଷ୍ଠୀ",
		pa: "ਛੱਠ",
		as: "ষষ্ঠী"
	},
	Saptami: {
		en: "Saptami",
		hi: "सप्तमी",
		mr: "सप्तमी",
		gu: "સાતમ",
		te: "సప్తమి",
		ta: "சப்தமி",
		kn: "ಸಪ್ತಮಿ",
		ml: "സപ്തമി",
		bn: "সপ্তমী",
		or: "ସପ୍ତମୀ",
		pa: "ਸੱਤਮੀ",
		as: "সপ্তমী"
	},
	Ashtami: {
		en: "Ashtami",
		hi: "अष्टमी",
		mr: "अष्टमी",
		gu: "આઠમ",
		te: "అష్టమి",
		ta: "அஷ்டமி",
		kn: "ಅಷ್ಟಮಿ",
		ml: "അഷ്ടമി",
		bn: "অষ্টমী",
		or: "ଅଷ୍ଟମୀ",
		pa: "ਅਸ਼ਟਮੀ",
		as: "অষ্টমী"
	},
	Navami: {
		en: "Navami",
		hi: "नवमी",
		mr: "नवमी",
		gu: "નોમ",
		te: "నవమి",
		ta: "நவமி",
		kn: "ನವಮಿ",
		ml: "നവമി",
		bn: "নবমী",
		or: "ନବମୀ",
		pa: "ਨੌਮੀ",
		as: "নৱমী"
	},
	Dashami: {
		en: "Dashami",
		hi: "दशमी",
		mr: "दशमी",
		gu: "દસમ",
		te: "దశమి",
		ta: "தசமி",
		kn: "ದಶಮಿ",
		ml: "ദശമി",
		bn: "দশমী",
		or: "ଦଶମୀ",
		pa: "ਦਸਮੀ",
		as: "দশমী"
	},
	Ekadashi: {
		en: "Ekadashi",
		hi: "एकादशी",
		mr: "एकादशी",
		gu: "અગિયારસ",
		te: "ఏకాదశి",
		ta: "ஏகாதசி",
		kn: "ಏಕಾದಶಿ",
		ml: "ഏകാദശി",
		bn: "একাদশী",
		or: "ଏକାଦଶୀ",
		pa: "ਇਕਾਦਸ਼ੀ",
		as: "একাদশী"
	},
	Dwadashi: {
		en: "Dwadashi",
		hi: "द्वादशी",
		mr: "द्वादशी",
		gu: "બારસ",
		te: "ద్వాదశి",
		ta: "துவாதசி",
		kn: "ದ್ವಾದಶಿ",
		ml: "ദ്വാദശി",
		bn: "দ্বাদশী",
		or: "ଦ୍ୱାଦଶୀ",
		pa: "ਦੁਆਦਸ਼ੀ",
		as: "দ্বাদশী"
	},
	Trayodashi: {
		en: "Trayodashi",
		hi: "त्रयोदशी",
		mr: "त्रयोदशी",
		gu: "તેરસ",
		te: "త్రయోదశి",
		ta: "திரயோதசி",
		kn: "ತ್ರಯೋದಶಿ",
		ml: "ത്രയോദശി",
		bn: "ত্রয়োদশী",
		or: "ତ୍ରୟୋଦଶୀ",
		pa: "ਤੇਰਸ",
		as: "ত্ৰয়োদশী"
	},
	Chaturdashi: {
		en: "Chaturdashi",
		hi: "चतुर्दशी",
		mr: "चतुर्दशी",
		gu: "ચૌદશ",
		te: "చతుర్దశి",
		ta: "சதுর্দசி",
		kn: "ಚತುರ್ದಶಿ",
		ml: "ചതുർദ്ദശി",
		bn: "চতুর্দশী",
		or: "ଚତୁର୍ଦ୍ଦଶୀ",
		pa: "ਚੌਦਸ",
		as: "চতুৰ্দ্দশী"
	},
	Purnima: {
		en: "Purnima",
		hi: "पूर्णिमा",
		mr: "पौर्णिमा",
		gu: "પૂનમ",
		te: "పౌర్ణమి",
		ta: "பௌர்ணமி",
		kn: "ಹುಣ್ಣಿಮೆ",
		ml: "പൗർണ്ണമി",
		bn: "পূর্ণিমা",
		or: "ପୂର୍ଣ୍ଣିମା",
		pa: "ਪੂਰਨਮਾਸ਼ੀ",
		as: "পূৰ্ণিমা"
	},
	Amavasya: {
		en: "Amavasya",
		hi: "अमावस्या",
		mr: "अमावास्या",
		gu: "અમાસ",
		te: "అమావాస్య",
		ta: "அமாவாசை",
		kn: "ಅಮಾವಾಸ್ಯೆ",
		ml: "അമാവാസി",
		bn: "অমাবস্যা",
		or: "ଅମାବାସ୍ୟା",
		pa: "ਮੱਸਿਆ",
		as: "অমাৱস্যা"
	}
};
var NAKSHATRA_TRANSLATIONS = {
	Ashwini: {
		en: "Ashwini",
		hi: "अश्विनी",
		mr: "अश्विनी",
		gu: "અશ્વિની",
		te: "అశ్విని",
		ta: "அசுவினி",
		kn: "ಅಶ್ವಿನಿ",
		ml: "അശ്വതി",
		bn: "অশ্বিনী",
		or: "ଅଶ୍ୱିନୀ",
		pa: "ਅਸ਼ਵਿਨੀ",
		as: "অশ্বিনী"
	},
	Bharani: {
		en: "Bharani",
		hi: "भरणी",
		mr: "भरणी",
		gu: "ભરણી",
		te: "భరణి",
		ta: "பரணி",
		kn: "ಭರಣಿ",
		ml: "ഭരണി",
		bn: "ভরণী",
		or: "ଭରଣୀ",
		pa: "ਭਰਣੀ",
		as: "ভৰণী"
	},
	Krittika: {
		en: "Krittika",
		hi: "कृत्तिका",
		mr: "कृतिका",
		gu: "કૃતિકા",
		te: "కృత్తిక",
		ta: "கார்த்திகை",
		kn: "ಕೃತಿಕಾ",
		ml: "കാർത്തിക",
		bn: "কৃত্তিকা",
		or: "କୃତ୍ତିକା",
		pa: "ਕ੍ਰਿਤਿਕਾ",
		as: "কৃত্তিকা"
	},
	Rohini: {
		en: "Rohini",
		hi: "रोहिणी",
		mr: "रोहिणी",
		gu: "રોહિણી",
		te: "రోహిణి",
		ta: "ரோகிணி",
		kn: "ರೋಹಿಣಿ",
		ml: "രോഹിണി",
		bn: "রোহিণী",
		or: "ରୋହିଣୀ",
		pa: "ਰੋਹਿਣੀ",
		as: "ৰোহিণী"
	},
	Mrigashirsha: {
		en: "Mrigashirsha",
		hi: "मृगशिरा",
		mr: "मृगशीर्ष",
		gu: "મૃગશીર્ષ",
		te: "మృగశిర",
		ta: "மிருகசீரிடம்",
		kn: "ಮೃಗಶಿರ",
		ml: "മകയിരം",
		bn: "মৃগশিরা",
		or: "ମୃଗଶିରା",
		pa: "ਮ੍ਰਿਗਸ਼ਿਰਾ",
		as: "মৃগশিৰা"
	},
	Ardra: {
		en: "Ardra",
		hi: "आर्द्रा",
		mr: "आर्द्रा",
		gu: "આર્દ્રા",
		te: "ఆర్ద్ర",
		ta: "திருவாதிரை",
		kn: "ಆರಿದ್ರಾ",
		ml: "തിരുവാതിര",
		bn: "আর্দ্রা",
		or: "ଆର୍ଦ୍ରା",
		pa: "ਆਰਦਰਾ",
		as: "আৰ্দ্ৰা"
	},
	Punarvasu: {
		en: "Punarvasu",
		hi: "पुनर्वसु",
		mr: "पुनर्वसु",
		gu: "પુનર્વસુ",
		te: "పునర్వసు",
		ta: "புனர்பூசம்",
		kn: "ಪುನರ್ವಸು",
		ml: "പുണർതം",
		bn: "পুনর্বসু",
		or: "ପୁନର୍ବସୁ",
		pa: "ਪੁਨਰਵਸੂ",
		as: "পুনৰ্বসু"
	},
	Pushya: {
		en: "Pushya",
		hi: "पुष्य",
		mr: "पुष्य",
		gu: "પુષ્ય",
		te: "పుష్యమి",
		ta: "பூசம்",
		kn: "ಪುಷ್ಯ",
		ml: "പൂയം",
		bn: "পুষ্যা",
		or: "ପୁଷ୍ୟା",
		pa: "ਪੁੱਖ",
		as: "পুষ্যা"
	},
	Ashlesha: {
		en: "Ashlesha",
		hi: "आश्लेषा",
		mr: "आश्लेषा",
		gu: "આશ્લેષા",
		te: "ఆశ్లేష",
		ta: "ஆயில்யம்",
		kn: "ಆಶ್ಲೇಷಾ",
		ml: "ആയില്യം",
		bn: "অশ্লেষা",
		or: "ଅଶ୍ଳେଷା",
		pa: "ਅਸ਼ਲੇਸ਼ਾ",
		as: "অশ্লেষা"
	},
	Magha: {
		en: "Magha",
		hi: "मघा",
		mr: "मघा",
		gu: "મઘા",
		te: "మఖ",
		ta: "மகம்",
		kn: "ಮಘಾ",
		ml: "മകം",
		bn: "মঘা",
		or: "ମଘା",
		pa: "ਮਘਾ",
		as: "মঘা"
	},
	"Purva Phalguni": {
		en: "Purva Phalguni",
		hi: "पूर्वाफाल्गुनी",
		mr: "पूर्वा फाल्गुनी",
		gu: "પૂર્વા ફાલ્ગુની",
		te: "పూర్వ ఫల్గుణి",
		ta: "பூரம்",
		kn: "ಪೂರ್ವ ಫಲ್ಗುಣಿ",
		ml: "പൂരം",
		bn: "পূর্ব ফল্গুনী",
		or: "ପୂର୍ବ ଫାଲ୍ଗୁନୀ",
		pa: "ਪੂਰਵਾ ਫਾਲਗੁਨੀ",
		as: "পূৰ্ব ফাল্গুনী"
	},
	"Uttara Phalguni": {
		en: "Uttara Phalguni",
		hi: "उत्तराफाल्गुनी",
		mr: "उत्तरा फाल्गुनी",
		gu: "ઉત્તરા ફાલ્ગુની",
		te: "ఉత్తర ఫల్గుణి",
		ta: "உத்திரம்",
		kn: "ಉತ್ತರ ಫಲ್ಗುಣಿ",
		ml: "ഉത്രം",
		bn: "উত্তর ফল্গুনী",
		or: "ଉତ୍ତର ଫାଲ୍ଗୁନୀ",
		pa: "ਉੱਤਰਾ ਫਾਲਗੁਨੀ",
		as: "উত্তৰ ফাল্গুনী"
	},
	Hasta: {
		en: "Hasta",
		hi: "हस्त",
		mr: "हस्त",
		gu: "હસ્ત",
		te: "హస్త",
		ta: "அஸ்தம்",
		kn: "ಹಸ್ತ",
		ml: "അത്തം",
		bn: "হস্ত",
		or: "ହସ୍ତା",
		pa: "ਹਸਤ",
		as: "হস্ত"
	},
	Chitra: {
		en: "Chitra",
		hi: "चित्रा",
		mr: "चित्रा",
		gu: "ચિત્રા",
		te: "చిత్త",
		ta: "சித்திரை",
		kn: "ಚಿತ್ತಾ",
		ml: "ചിത്തിര",
		bn: "চিত্রা",
		or: "ଚିତ୍ରା",
		pa: "ਚਿੱਤਰਾ",
		as: "চিত্ৰা"
	},
	Swati: {
		en: "Swati",
		hi: "स्वाति",
		mr: "स्वाती",
		gu: "સ્વાતિ",
		te: "స్వాతి",
		ta: "சுவாதி",
		kn: "ಸ್ವಾತಿ",
		ml: "ചോതി",
		bn: "স্বাতী",
		or: "ସ୍ୱାତୀ",
		pa: "ਸਵਾਤੀ",
		as: "স্বাতী"
	},
	Vishakha: {
		en: "Vishakha",
		hi: "विशाखा",
		mr: "विशाखा",
		gu: "વિશાખા",
		te: "విశాఖ",
		ta: "விசாகம்",
		kn: "ವಿಶಾಖಾ",
		ml: "വിശാഖം",
		bn: "বিশাখা",
		or: "ବିଶାଖା",
		pa: "ਵਿਸ਼ਾਖਾ",
		as: "বিশাখা"
	},
	Anuradha: {
		en: "Anuradha",
		hi: "अनुराधा",
		mr: "अनुराधा",
		gu: "અનુરાધા",
		te: "అనూరాధ",
		ta: "அனுஷம்",
		kn: "ಅನುರಾಧಾ",
		ml: "അനിഴം",
		bn: "অনুরাধা",
		or: "ଅନୁରାଧା",
		pa: "ਅਨੁਰਾਧਾ",
		as: "অনুৰাধা"
	},
	Jyeshtha: {
		en: "Jyeshtha",
		hi: "ज्येष्ठा",
		mr: "ज्येष्ठा",
		gu: "જ્યેષ્ઠા",
		te: "జ్యేష్ఠ",
		ta: "கேட்டை",
		kn: "ಜ್ಯೇಷ್ಠಾ",
		ml: "തൃക്കേട്ട",
		bn: "জ্যেষ্ঠা",
		or: "ଜ୍ୟେଷ୍ଠା",
		pa: "ਜੇਠਾ",
		as: "জ্যেষ্ঠা"
	},
	Mula: {
		en: "Mula",
		hi: "मूल",
		mr: "मूळ",
		gu: "મૂળ",
		te: "మూల",
		ta: "மூலம்",
		kn: "ಮೂಲಾ",
		ml: "മൂലം",
		bn: "মূলা",
		or: "ମୂଳା",
		pa: "ਮੂਲ",
		as: "মূলা"
	},
	"Purva Ashadha": {
		en: "Purva Ashadha",
		hi: "पूर्वाषाढ़ा",
		mr: "पूर्वाषाढा",
		gu: "પૂર્વાષાઢા",
		te: "పూర్వాషాఢ",
		ta: "பூராடம்",
		kn: "ಪೂರ್ವಾಷಾಢ",
		ml: "പൂരാടം",
		bn: "পূর্বাষাঢ়া",
		or: "ପୂର୍ବାଷାଢ଼ା",
		pa: "ਪੂਰਵਾਸ਼ਾੜਾ",
		as: "পূৰ্বাষাঢ়া"
	},
	"Uttara Ashadha": {
		en: "Uttara Ashadha",
		hi: "उत्तराषाढ़ा",
		mr: "उत्तराषाढा",
		gu: "ઉત્તરાષાઢા",
		te: "ఉత్తరాషాఢ",
		ta: "உத்திராடம்",
		kn: "ಉತ್ತರಾಷಾಢ",
		ml: "ഉത്രാടം",
		bn: "উত্তরাষাঢ়া",
		or: "ଉତ୍ତରାଷାଢ଼ା",
		pa: "ਉੱਤਰਾਸ਼ਾੜਾ",
		as: "উত্তৰাষাঢ়া"
	},
	Shravana: {
		en: "Shravana",
		hi: "श्रवण",
		mr: "श्रवण",
		gu: "શ્રવણ",
		te: "శ్రవణం",
		ta: "திருவோணம்",
		kn: "ಶ್ರವಣ",
		ml: "തിരുവോണം",
		bn: "শ্রবণা",
		or: "ଶ୍ରବଣା",
		pa: "ਸ਼੍ਰਵਣ",
		as: "শ্ৰৱণা"
	},
	Dhanishta: {
		en: "Dhanishta",
		hi: "धनिष्ठा",
		mr: "धनिष्ठा",
		gu: "ધનિષ્ઠા",
		te: "ధనిష్ఠ",
		ta: "அவிட்டம்",
		kn: "ಧನಿಷ್ಠಾ",
		ml: "അവിട്ടം",
		bn: "ধনিষ্ঠা",
		or: "ଧନିଷ୍ଠା",
		pa: "ਧਨਿਸ਼ਠਾ",
		as: "ধনিষ্ঠা"
	},
	Shatabhisha: {
		en: "Shatabhisha",
		hi: "शतभिषा",
		mr: "शततारका",
		gu: "શતભિષા",
		te: "శతభిషం",
		ta: "சதയം",
		kn: "ಶತಭಿಷಾ",
		ml: "ചതയം",
		bn: "শতভিষা",
		or: "ଶତଭିଷା",
		pa: "ਸ਼ਤਭਿਸ਼ਾ",
		as: "শতভিষা"
	},
	"Purva Bhadrapada": {
		en: "Purva Bhadrapada",
		hi: "पूर्वाभाद्रपद",
		mr: "पूर्वा भाद्रपदा",
		gu: "પૂર્વા ભાદ્રપદ",
		te: "పూర్ವಾభాద్ర",
		ta: "பூரட்டாதி",
		kn: "ಪೂರ್ವಾಭಾದ್ರ",
		ml: "പൂരുരുട്ടാതി",
		bn: "পূর্বভাদ্রপদ",
		or: "ପୂର୍ବ ଭାଦ୍ରପଦ",
		pa: "ਪੂਰਵਾ ਭਾਦਰਪਦ",
		as: "পূৰ্বভাদ্ৰপদ"
	},
	"Uttara Bhadrapada": {
		en: "Uttara Bhadrapada",
		hi: "उत्तराभाद्रपद",
		mr: "उत्तरा भाद्रपदा",
		gu: "ઉત્તરા ભાદ્રપદ",
		te: "ఉత్తరాభాద్ర",
		ta: "உத்திரட்டாதி",
		kn: "ಉತ್ತರಾಭಾದ್ರ",
		ml: "ഉത്രട്ടാതി",
		bn: "উত্তরভাদ্রপদ",
		or: "ଉତ୍ତର ଭାଦ୍ରପଦ",
		pa: "ਉੱਤਰਾ ਭਾਦਰਪਦ",
		as: "উত্তৰভাদ্ৰপদ"
	},
	Revati: {
		en: "Revati",
		hi: "रेवती",
		mr: "रेवती",
		gu: "રેવતી",
		te: "రేవతి",
		ta: "ரேவதி",
		kn: "ರೇವತಿ",
		ml: "രേവതി",
		bn: "রেবতী",
		or: "ରେବତୀ",
		pa: "ਰੇਵਤੀ",
		as: "ৰেৱতী"
	},
	Aswini: {
		en: "Ashwini",
		hi: "अश्विनी",
		mr: "अश्विनी",
		gu: "અશ્વિની",
		te: "అశ్విని",
		ta: "அசுவினி",
		kn: "ಅಶ್ವಿನಿ",
		ml: "അശ്വതി",
		bn: "অশ্বিনী",
		or: "ଅଶ୍ୱିନୀ",
		pa: "ਅਸ਼ਵਿਨੀ",
		as: "অশ্বিনী"
	}
};
function getFestivalName(festOrId, lang) {
	const id = typeof festOrId === "string" ? festOrId : festOrId.id || festOrId.slug;
	const match = FESTIVAL_TRANSLATIONS[id];
	if (match && match.name[lang]) return match.name[lang];
	if (typeof festOrId !== "string") {
		if (festOrId.nameRegional && festOrId.nameRegional[lang]) return festOrId.nameRegional[lang];
		if ((lang === "hi" || lang === "mr") && festOrId.nameHi) return festOrId.nameHi;
		return festOrId.name;
	}
	return id;
}
function getFestivalSummary(festOrId, lang) {
	const match = FESTIVAL_TRANSLATIONS[typeof festOrId === "string" ? festOrId : festOrId.id || festOrId.slug];
	if (match && match.summary[lang]) return match.summary[lang];
	if (typeof festOrId !== "string") return festOrId.summary;
	return "";
}
function getFestivalShubhMuhurat(festOrId, lang) {
	const match = FESTIVAL_TRANSLATIONS[typeof festOrId === "string" ? festOrId : festOrId.id || festOrId.slug];
	if (match && match.shubhMuhurat && match.shubhMuhurat[lang]) return match.shubhMuhurat[lang];
	if (typeof festOrId !== "string") return festOrId.shubhMuhurat || "";
	return "";
}
function getMuhuratTitle(catId, lang) {
	const match = MUHURAT_TRANSLATIONS[catId];
	if (match && match.title[lang]) return match.title[lang];
	return catId;
}
function getMuhuratSubtitle(catId, lang) {
	const match = MUHURAT_TRANSLATIONS[catId];
	if (match && match.subtitle[lang]) return match.subtitle[lang];
	return "";
}
function getMuhuratDescription(catId, lang) {
	const match = MUHURAT_TRANSLATIONS[catId];
	if (match && match.description[lang]) return match.description[lang];
	return "";
}
function getMuhuratRules(catId, lang) {
	const match = MUHURAT_TRANSLATIONS[catId];
	if (match && match.rules[lang]) return match.rules[lang];
	return match?.rules.en || [];
}
function getLocalizedTithiName(rawTithi, lang) {
	if (!rawTithi) return "";
	if (lang === "en") return rawTithi;
	for (const [key, fest] of Object.entries(FESTIVAL_TRANSLATIONS)) if (rawTithi.toLowerCase().includes(fest.name.en.toLowerCase())) return fest.name[lang] || rawTithi;
	let result = rawTithi;
	const isShukla = rawTithi.includes("Shukla");
	const isKrishna = rawTithi.includes("Krishna");
	for (const [tithiKey, trans] of Object.entries(TITHI_TRANSLATIONS)) if (rawTithi.includes(tithiKey)) {
		const translatedTithi = trans[lang] || tithiKey;
		if (isShukla) return `${lang === "hi" || lang === "mr" ? "शुक्ल" : lang === "gu" ? "શુક્લ" : lang === "te" ? "శుక్ల" : lang === "ta" ? "சுக்ல" : lang === "kn" ? "ಶುಕ್ಲ" : lang === "ml" ? "ശുക്ല" : lang === "bn" ? "শুক্ল" : lang === "or" ? "ଶୁକ୍ଳ" : lang === "pa" ? "ਸ਼ੁਕਲ" : lang === "as" ? "শুক্ল" : "Shukla"} ${translatedTithi}`;
		if (isKrishna) return `${lang === "hi" || lang === "mr" ? "कृष्ण" : lang === "gu" ? "કૃષ્ણ" : lang === "te" ? "కృష్ణ" : lang === "ta" ? "கிருஷ்ண" : lang === "kn" ? "ಕೃಷ್ಣ" : lang === "ml" ? "കൃഷ്ണ" : lang === "bn" ? "কৃষ্ণ" : lang === "or" ? "କୃଷ୍ଣ" : lang === "pa" ? "ਕ੍ਰਿਸ਼ਨ" : lang === "as" ? "কৃষ্ণ" : "Krishna"} ${translatedTithi}`;
		return translatedTithi;
	}
	return result;
}
function getLocalizedNakshatraName(rawNakshatra, lang) {
	if (!rawNakshatra) return "";
	if (lang === "en") return rawNakshatra;
	const match = NAKSHATRA_TRANSLATIONS[rawNakshatra];
	if (match && match[lang]) return match[lang];
	for (const [key, trans] of Object.entries(NAKSHATRA_TRANSLATIONS)) if (rawNakshatra.includes(key)) return trans[lang] || key;
	return rawNakshatra;
}
function getLocalizedTimeWindow(timeWindow, lang) {
	if (!timeWindow || lang === "en") return timeWindow;
	let localized = timeWindow;
	if (lang === "hi" || lang === "mr") localized = localized.replace(/AM/g, "सुबह / प्रातः").replace(/PM/g, "दोपहर / सायं").replace(/to/g, "से").replace(/\(Overnight\)/g, "(रात्रि पर्यंत)").replace(/All Day/g, "संपूर्ण दिवस (अभिजीत)");
	else if (lang === "gu") localized = localized.replace(/AM/g, "સવારે").replace(/PM/g, "બપોરે / સાંજે").replace(/to/g, "થી").replace(/\(Overnight\)/g, "(રાત્રિ પર્યંત)");
	else if (lang === "te") localized = localized.replace(/AM/g, "ఉదయం").replace(/PM/g, "సాయంత్రం").replace(/to/g, "నుండి");
	else if (lang === "ta") localized = localized.replace(/AM/g, "காலை").replace(/PM/g, "மாலை").replace(/to/g, "முதல்");
	else if (lang === "bn") localized = localized.replace(/AM/g, "সকাল").replace(/PM/g, "বিকাল/সন্ধ্যা").replace(/to/g, "থেকে");
	return localized;
}
// src/data/deityVratsData.ts
var SANKASHTI_CHATURTHI = {
	id: "sankashti-chaturthi",
	name: "Sankashti Chaturthi (Lord Vinayaka)",
	nameHi: "संकष्टी चतुर्थी (भगवान श्री गणेश)",
	nameRegional: {
		mr: "संकष्टी चतुर्थी",
		te: "సంకష్టహర చతుర్థి",
		ta: "சங்கடஹர சதுர்த்தி"
	},
	category: "chaturthi",
	deity: "Lord Vinayaka (Ganesha)",
	frequency: "Monthly (Krishna Paksha Chaturthi)",
	significance: "Dispels all obstacles (Sankat Haran), fulfills deep aspirations, and brings divine wisdom and peace. When it falls on a Tuesday, it is known as Angarki Chaturthi, carrying 1,000 times greater merit.",
	fastingType: "Phalahar or Nirjala until Moonrise",
	rituals: [
		"Observe fast throughout the day from sunrise",
		"Perform Ganesha puja with Modak, Durva grass, and red hibiscus flowers",
		"Recite the Sankata Nashanam Ganesha Stotram and Atharvashirsha",
		"Offer Arghya to the rising Moon (Chandra Arghya) with milk, water, and chandan before breaking fast"
	],
	pujaVidhi: "Bathe during Brahma Muhurat, set up idol of Lord Ganesha on red cloth, offer 21 blades of Durva grass, light a cow-ghee diya, offer laddoos/modaks, and break fast strictly after viewing the Moon and offering Arghya.",
	mantra: "ॐ गं गणपतये नमः | ॐ एकदन्ताय विद्महे वक्रतुण्डाय धीमहि तन्नो दन्तिः प्रचोदयात्॥",
	dates2027: [
		{
			date: "2027-01-26",
			day: "Tuesday (Angarki)",
			tithiOrOccasion: "Magha Krishna Chaturthi",
			timingOrMoonrise: "Moonrise: 09:28 PM"
		},
		{
			date: "2027-02-24",
			day: "Wednesday",
			tithiOrOccasion: "Phalguna Krishna Chaturthi",
			timingOrMoonrise: "Moonrise: 09:35 PM"
		},
		{
			date: "2027-03-26",
			day: "Friday",
			tithiOrOccasion: "Chaitra Krishna Chaturthi",
			timingOrMoonrise: "Moonrise: 10:12 PM"
		},
		{
			date: "2027-04-24",
			day: "Saturday",
			tithiOrOccasion: "Vaishakha Krishna Chaturthi",
			timingOrMoonrise: "Moonrise: 10:48 PM"
		},
		{
			date: "2027-05-24",
			day: "Monday",
			tithiOrOccasion: "Jyeshtha Krishna Chaturthi",
			timingOrMoonrise: "Moonrise: 11:22 PM"
		},
		{
			date: "2027-06-22",
			day: "Tuesday (Angarki)",
			tithiOrOccasion: "Ashadha Krishna Chaturthi",
			timingOrMoonrise: "Moonrise: 10:55 PM"
		},
		{
			date: "2027-07-22",
			day: "Thursday",
			tithiOrOccasion: "Shravana Krishna Chaturthi",
			timingOrMoonrise: "Moonrise: 09:40 PM"
		},
		{
			date: "2027-08-20",
			day: "Friday",
			tithiOrOccasion: "Bhadrapada Krishna Chaturthi",
			timingOrMoonrise: "Moonrise: 08:52 PM"
		},
		{
			date: "2027-09-19",
			day: "Sunday",
			tithiOrOccasion: "Ashvina Krishna Chaturthi",
			timingOrMoonrise: "Moonrise: 08:14 PM"
		},
		{
			date: "2027-10-19",
			day: "Tuesday (Karwa Chauth Angarki)",
			tithiOrOccasion: "Kartika Krishna Chaturthi",
			timingOrMoonrise: "Moonrise: 08:15 PM"
		},
		{
			date: "2027-11-17",
			day: "Wednesday",
			tithiOrOccasion: "Margashirsha Krishna Chaturthi",
			timingOrMoonrise: "Moonrise: 08:48 PM"
		},
		{
			date: "2027-12-17",
			day: "Friday",
			tithiOrOccasion: "Pausha Krishna Chaturthi",
			timingOrMoonrise: "Moonrise: 09:20 PM"
		}
	]
};
var VINAYAKA_CHATURTHI = {
	id: "vinayaka-chaturthi",
	name: "Vinayaka Chaturthi (Lord Vinayaka)",
	nameHi: "विनायक चतुर्थी (शुक्ल पक्ष)",
	nameRegional: {
		te: "వినాయక చవితి",
		ta: "விநாயகர் சதுர்த்தி",
		mr: "विनायक चतुर्थी"
	},
	category: "chaturthi",
	deity: "Lord Vinayaka (Ganesha)",
	frequency: "Monthly (Shukla Paksha Chaturthi)",
	significance: "Worship of Lord Ganesha during Madhyahna (midday). Bestows intellect, memory, family auspiciousness, and removes impediments from all undertakings.",
	fastingType: "Ekabhukta / Phalahar until Midday Puja",
	rituals: [
		"Madhyahna Ganesha worship at midday",
		"Offering 21 Modaks and red flowers",
		"Avoid sighting the moon on Bhadrapada Vinayaka Chaturthi (Mithya Kalank prevention)",
		"Recitation of Ganesha Suktam"
	],
	pujaVidhi: "Perform shodashopachara puja at midday (11:00 AM to 01:30 PM), offer Durva and Modak, chant Ganesha Gayatri.",
	mantra: "ॐ वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ। निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥",
	dates2027: [
		{
			date: "2027-01-11",
			day: "Monday",
			tithiOrOccasion: "Pausha Shukla Chaturthi",
			timingOrMoonrise: "Madhyahna: 11:30 AM - 01:35 PM"
		},
		{
			date: "2027-02-10",
			day: "Wednesday (Ganesh Jayanti)",
			tithiOrOccasion: "Magha Shukla Chaturthi",
			timingOrMoonrise: "Madhyahna: 11:28 AM - 01:38 PM"
		},
		{
			date: "2027-03-12",
			day: "Friday",
			tithiOrOccasion: "Phalguna Shukla Chaturthi",
			timingOrMoonrise: "Madhyahna: 11:20 AM - 01:32 PM"
		},
		{
			date: "2027-04-10",
			day: "Saturday",
			tithiOrOccasion: "Chaitra Shukla Chaturthi",
			timingOrMoonrise: "Madhyahna: 11:10 AM - 01:25 PM"
		},
		{
			date: "2027-05-09",
			day: "Sunday",
			tithiOrOccasion: "Vaishakha Shukla Chaturthi",
			timingOrMoonrise: "Madhyahna: 11:02 AM - 01:20 PM"
		},
		{
			date: "2027-06-08",
			day: "Tuesday",
			tithiOrOccasion: "Jyeshtha Shukla Chaturthi",
			timingOrMoonrise: "Madhyahna: 11:01 AM - 01:22 PM"
		},
		{
			date: "2027-07-07",
			day: "Wednesday",
			tithiOrOccasion: "Ashadha Shukla Chaturthi",
			timingOrMoonrise: "Madhyahna: 11:05 AM - 01:26 PM"
		},
		{
			date: "2027-08-06",
			day: "Friday",
			tithiOrOccasion: "Shravana Shukla Chaturthi",
			timingOrMoonrise: "Madhyahna: 11:08 AM - 01:28 PM"
		},
		{
			date: "2027-09-05",
			day: "Sunday (Maha Ganesh Chaturthi)",
			tithiOrOccasion: "Bhadrapada Shukla Chaturthi",
			timingOrMoonrise: "Madhyahna: 11:04 AM - 01:30 PM"
		},
		{
			date: "2027-10-04",
			day: "Monday",
			tithiOrOccasion: "Ashvina Shukla Chaturthi",
			timingOrMoonrise: "Madhyahna: 11:00 AM - 01:22 PM"
		},
		{
			date: "2027-11-03",
			day: "Wednesday",
			tithiOrOccasion: "Kartika Shukla Chaturthi",
			timingOrMoonrise: "Madhyahna: 10:58 AM - 01:18 PM"
		},
		{
			date: "2027-12-02",
			day: "Thursday",
			tithiOrOccasion: "Margashirsha Shukla Chaturthi",
			timingOrMoonrise: "Madhyahna: 11:05 AM - 01:20 PM"
		}
	]
};
var PRADOSHAM_DATES = {
	id: "pradosham-dates",
	name: "Pradosham Dates (Lord Shiva)",
	nameHi: "प्रदोष व्रत (भगवान शिव)",
	nameRegional: {
		ta: "பிரதோஷம்",
		te: "ప్రదోషం",
		mr: "प्रदोष व्रत"
	},
	category: "pradosh",
	deity: "Lord Shiva & Devi Parvati",
	frequency: "Twice Monthly (Trayodashi Tithi during Twilight)",
	significance: "Observed during the 1.5-hour sunset twilight window (Pradosha Kaal). Lord Shiva is said to perform the Ananda Tandava on Mount Kailash. Shani Pradosham (on Saturday) mitigates chronic Saturn afflictions; Soma Pradosham (Monday) brings mental bliss.",
	fastingType: "Phalahar or Fast until Evening Pradosha Puja",
	rituals: [
		"Evening bath before sunset",
		"Abhishekam with milk, curd, honey, sugarcane juice, tender coconut water, and sandalwood",
		"Offering Bilva Patra (Bel leaves), Dhatura flowers, and Bhasma",
		"Pradakshina (circumambulation) of Nandi and Shiva Lingam"
	],
	pujaVidhi: "During the 90 minutes around sunset, perform Shivalinga Abhishek, light cow-ghee lamp, chant Maha Mrityunjaya mantra, and offer Prasadam to Nandi first.",
	mantra: "ॐ त्र्यम्बकं यजामहे सुगन्धिं पुष्टिवर्धनम्। उर्वारुकमिव बन्धनान्मृत्य pushyāmṛtāt॥ ॐ नमः शिवाय॥",
	dates2027: [
		{
			date: "2027-01-05",
			day: "Tuesday (Bhauma Pradosh)",
			tithiOrOccasion: "Pausha Krishna Trayodashi",
			timingOrMoonrise: "Pradosha Kaal: 05:42 PM - 08:22 PM"
		},
		{
			date: "2027-01-20",
			day: "Wednesday",
			tithiOrOccasion: "Pausha Shukla Trayodashi",
			timingOrMoonrise: "Pradosha Kaal: 05:51 PM - 08:30 PM"
		},
		{
			date: "2027-02-03",
			day: "Wednesday",
			tithiOrOccasion: "Magha Krishna Trayodashi",
			timingOrMoonrise: "Pradosha Kaal: 06:02 PM - 08:38 PM"
		},
		{
			date: "2027-02-18",
			day: "Thursday",
			tithiOrOccasion: "Magha Shukla Trayodashi",
			timingOrMoonrise: "Pradosha Kaal: 06:12 PM - 08:45 PM"
		},
		{
			date: "2027-03-05",
			day: "Friday",
			tithiOrOccasion: "Phalguna Krishna Trayodashi",
			timingOrMoonrise: "Pradosha Kaal: 06:22 PM - 08:52 PM"
		},
		{
			date: "2027-03-20",
			day: "Saturday (Shani Pradosh)",
			tithiOrOccasion: "Phalguna Shukla Trayodashi",
			timingOrMoonrise: "Pradosha Kaal: 06:31 PM - 08:58 PM"
		},
		{
			date: "2027-04-04",
			day: "Sunday",
			tithiOrOccasion: "Chaitra Krishna Trayodashi",
			timingOrMoonrise: "Pradosha Kaal: 06:40 PM - 09:05 PM"
		},
		{
			date: "2027-04-18",
			day: "Sunday",
			tithiOrOccasion: "Chaitra Shukla Trayodashi",
			timingOrMoonrise: "Pradosha Kaal: 06:48 PM - 09:12 PM"
		},
		{
			date: "2027-05-03",
			day: "Monday (Soma Pradosh)",
			tithiOrOccasion: "Vaishakha Krishna Trayodashi",
			timingOrMoonrise: "Pradosha Kaal: 06:56 PM - 09:18 PM"
		},
		{
			date: "2027-05-18",
			day: "Tuesday (Bhauma Pradosh)",
			tithiOrOccasion: "Vaishakha Shukla Trayodashi",
			timingOrMoonrise: "Pradosha Kaal: 07:05 PM - 09:25 PM"
		},
		{
			date: "2027-06-02",
			day: "Wednesday",
			tithiOrOccasion: "Jyeshtha Krishna Trayodashi",
			timingOrMoonrise: "Pradosha Kaal: 07:12 PM - 09:30 PM"
		},
		{
			date: "2027-06-16",
			day: "Wednesday",
			tithiOrOccasion: "Jyeshtha Shukla Trayodashi",
			timingOrMoonrise: "Pradosha Kaal: 07:18 PM - 09:34 PM"
		},
		{
			date: "2027-07-01",
			day: "Thursday",
			tithiOrOccasion: "Ashadha Krishna Trayodashi",
			timingOrMoonrise: "Pradosha Kaal: 07:22 PM - 09:36 PM"
		},
		{
			date: "2027-07-16",
			day: "Friday",
			tithiOrOccasion: "Ashadha Shukla Trayodashi",
			timingOrMoonrise: "Pradosha Kaal: 07:20 PM - 09:32 PM"
		},
		{
			date: "2027-07-31",
			day: "Saturday (Shani Pradosh in Sawan)",
			tithiOrOccasion: "Shravana Krishna Trayodashi",
			timingOrMoonrise: "Pradosha Kaal: 07:12 PM - 09:25 PM"
		},
		{
			date: "2027-08-14",
			day: "Saturday (Shani Pradosh in Sawan)",
			tithiOrOccasion: "Shravana Shukla Trayodashi",
			timingOrMoonrise: "Pradosha Kaal: 07:01 PM - 09:15 PM"
		},
		{
			date: "2027-08-29",
			day: "Sunday",
			tithiOrOccasion: "Bhadrapada Krishna Trayodashi",
			timingOrMoonrise: "Pradosha Kaal: 06:48 PM - 09:04 PM"
		},
		{
			date: "2027-09-13",
			day: "Monday (Soma Pradosh)",
			tithiOrOccasion: "Bhadrapada Shukla Trayodashi",
			timingOrMoonrise: "Pradosha Kaal: 06:32 PM - 08:50 PM"
		},
		{
			date: "2027-09-28",
			day: "Tuesday (Bhauma Pradosh)",
			tithiOrOccasion: "Ashvina Krishna Trayodashi",
			timingOrMoonrise: "Pradosha Kaal: 06:15 PM - 08:38 PM"
		},
		{
			date: "2027-10-13",
			day: "Wednesday",
			tithiOrOccasion: "Ashvina Shukla Trayodashi",
			timingOrMoonrise: "Pradosha Kaal: 05:58 PM - 08:24 PM"
		},
		{
			date: "2027-10-27",
			day: "Wednesday",
			tithiOrOccasion: "Kartika Krishna Trayodashi (Dhanteras Pradosh)",
			timingOrMoonrise: "Pradosha Kaal: 05:44 PM - 08:12 PM"
		},
		{
			date: "2027-11-11",
			day: "Thursday",
			tithiOrOccasion: "Kartika Shukla Trayodashi",
			timingOrMoonrise: "Pradosha Kaal: 05:34 PM - 08:05 PM"
		},
		{
			date: "2027-11-26",
			day: "Friday",
			tithiOrOccasion: "Margashirsha Krishna Trayodashi",
			timingOrMoonrise: "Pradosha Kaal: 05:30 PM - 08:02 PM"
		},
		{
			date: "2027-12-11",
			day: "Saturday (Shani Pradosh)",
			tithiOrOccasion: "Margashirsha Shukla Trayodashi",
			timingOrMoonrise: "Pradosha Kaal: 05:32 PM - 08:04 PM"
		},
		{
			date: "2027-12-25",
			day: "Saturday (Shani Pradosh)",
			tithiOrOccasion: "Pausha Krishna Trayodashi",
			timingOrMoonrise: "Pradosha Kaal: 05:38 PM - 08:10 PM"
		}
	]
};
var DWADASHI_MAHADWADASHI = {
	id: "dwadashi-mahadwadashi",
	name: "Dwadashi Dates & Mahadwadashi (Lord Vishnu on Garuda)",
	nameHi: "द्वादशी तिथियां एवं महाद्वादशी (गरुड़ारूढ़ श्री विष्णु)",
	nameRegional: {
		te: "ద్వాదశి & మహాద్వాదశి",
		ta: "துவாதசி",
		mr: "द्वादशी व महाद्वादशी"
	},
	category: "dwadashi",
	deity: "Lord Vishnu on Garuda (Vaikunthanatha)",
	frequency: "Post-Ekadashi Parana Day & Special Astronomical Alignments",
	significance: "Dwadashi is the culmination of Ekadashi penance where fast breaking (Parana) takes place within Harivasara rules. The Shastras describe 8 types of Mahadwadashi (Unmilani, Vyanjuli, Trisprisha, Pakshavardhini, Jaya, Vijaya, Jayanti, Papanashini) that yield equivalent merit to 1,000 Ekadashis.",
	fastingType: "Ekabhukta / Satvik Parana Meal",
	rituals: [
		"Worship of Lord Vishnu seated on Garuda with yellow flowers and Tulsi leaves",
		"Observing Parana strictly before Dwadashi tithi terminates and after Harivasara quarter passes",
		"Charity of food, gold, cows, or water pots to Brahmins and the poor",
		"Consuming sacred Charanamrit and Tulsi leaf to conclude fast"
	],
	pujaVidhi: "Meditate on Lord Vishnu riding Garuda holding Shankha, Chakra, Gada, Padma. Light ghee lamp, chant Vishnu Sahasranama, and offer food charity prior to self-consumption.",
	mantra: "ॐ गरुडध्वजाय विद्महे पक्षिराजाय धीमहि तन्नो गरुडः प्रचोदयात्॥ ॐ नमो नारायणाय॥",
	dates2027: [
		{
			date: "2027-01-19",
			day: "Tuesday",
			tithiOrOccasion: "Pausha Shukla Dwadashi (Putrada Parana)",
			timingOrMoonrise: "Parana: 07:15 AM - 09:22 AM"
		},
		{
			date: "2027-02-03",
			day: "Wednesday",
			tithiOrOccasion: "Magha Krishna Dwadashi (Shattila Parana / Trisprisha Mahadwadashi)",
			timingOrMoonrise: "Parana: 07:08 AM - 09:18 AM"
		},
		{
			date: "2027-02-18",
			day: "Thursday",
			tithiOrOccasion: "Magha Shukla Dwadashi (Bhaimi Dwadashi / Jaya Parana)",
			timingOrMoonrise: "Parana: 07:01 AM - 09:12 AM"
		},
		{
			date: "2027-03-05",
			day: "Friday",
			tithiOrOccasion: "Phalguna Krishna Dwadashi (Vijaya Parana / Vijaya Mahadwadashi)",
			timingOrMoonrise: "Parana: 06:48 AM - 09:04 AM"
		},
		{
			date: "2027-03-20",
			day: "Saturday",
			tithiOrOccasion: "Phalguna Shukla Dwadashi (Govinda Dwadashi / Amalaki Parana)",
			timingOrMoonrise: "Parana: 06:31 AM - 08:52 AM"
		},
		{
			date: "2027-04-04",
			day: "Sunday",
			tithiOrOccasion: "Chaitra Krishna Dwadashi (Papmochani Parana)",
			timingOrMoonrise: "Parana: 06:14 AM - 08:38 AM"
		},
		{
			date: "2027-04-19",
			day: "Monday",
			tithiOrOccasion: "Chaitra Shukla Dwadashi (Kamada Parana / Pakshavardhini Mahadwadashi)",
			timingOrMoonrise: "Parana: 06:03 AM - 08:26 AM"
		},
		{
			date: "2027-05-18",
			day: "Tuesday",
			tithiOrOccasion: "Vaishakha Shukla Dwadashi (Mohini Parana)",
			timingOrMoonrise: "Parana: 05:35 AM - 08:15 AM"
		},
		{
			date: "2027-06-16",
			day: "Wednesday",
			tithiOrOccasion: "Jyeshtha Shukla Dwadashi (Nirjala Parana / Champaka Dwadashi)",
			timingOrMoonrise: "Parana: 05:23 AM - 08:11 AM"
		},
		{
			date: "2027-07-16",
			day: "Friday",
			tithiOrOccasion: "Ashadha Shukla Dwadashi (Devshayani Parana / Vamana Jayanti Dwadashi)",
			timingOrMoonrise: "Parana: 05:35 AM - 08:20 AM"
		},
		{
			date: "2027-11-11",
			day: "Thursday",
			tithiOrOccasion: "Kartika Shukla Dwadashi (Tulsi Vivah / Prabodhini Parana)",
			timingOrMoonrise: "Parana: 06:42 AM - 08:51 AM"
		},
		{
			date: "2027-12-10",
			day: "Friday",
			tithiOrOccasion: "Margashirsha Shukla Dwadashi (Mokshada Parana / Akhanda Dwadashi)",
			timingOrMoonrise: "Parana: 07:04 AM - 09:12 AM"
		}
	]
};
var SHIVA_VRAT_CALENDAR = {
	id: "masik-shivaratri-sawan-somwar",
	name: "Shivaratri, Masik Shivaratri & Sawan Somwar Days (Lord Shiva)",
	nameHi: "मासिक शिवरात्रि, शिव पूजा एवं सावन सोमवार (भगवान शिव)",
	nameRegional: {
		mr: "मासिक शिवरात्र व श्रावण सोमवार",
		te: "మాస శివరాత్రి & శ్రావణ సోమవారం",
		ta: "மாத சிவராத்திரி & கார்த்திகை சோமவாரம்"
	},
	category: "shivaratri",
	deity: "Lord Shiva & Devi Parvati",
	frequency: "Monthly Krishna Chaturdashi & Shravana Month Mondays",
	significance: "Masik Shivaratri occurs on the 14th day of the dark fortnight. Shiva Puja performed at Nishita Kaal (midnight) cleanses karmas and awakens kundalini. Sawan Somwars are the most cherished days for Shivalinga Jalabhishekam.",
	fastingType: "Nirjala / Phalahar with Milk and Bel Patra",
	rituals: [
		"Rudrabhishekam with Ganga water, milk, honey, sugarcane juice, and Bhasma",
		"Offering Bel Patra (Bel leaves smooth side down) with Chandan",
		"Night vigil (Jagaran) and Nishita Kaal Aradhana",
		"Recitation of Shiva Tandava Stotram and Rudrashtakam"
	],
	pujaVidhi: "Bathe in morning, take Sankalpa, fast all day, conduct Char Pahar or Nishita Kaal Shiva Lingam puja, light ghee lamp, chant \"Om Namah Shivaya\" 1008 times.",
	mantra: "ॐ नमः शिवाय। कर्पूरगौरं करुणावतारं संसारसारम् भुजगेन्द्रहारम्। सदावसन्तं हृदयारविन्दे भवं भवानीसहितं नमामि॥",
	dates2027: [
		{
			date: "2027-01-06",
			day: "Wednesday",
			tithiOrOccasion: "Pausha Masik Shivaratri",
			timingOrMoonrise: "Nishita Kaal: 12:02 AM - 12:54 AM"
		},
		{
			date: "2027-02-04",
			day: "Thursday",
			tithiOrOccasion: "Magha Masik Shivaratri",
			timingOrMoonrise: "Nishita Kaal: 12:05 AM - 12:57 AM"
		},
		{
			date: "2027-02-25",
			day: "Thursday",
			tithiOrOccasion: "MAHA SHIVRATRI 2027 (Supreme Night of Shiva)",
			timingOrMoonrise: "Nishita Kaal: 12:08 AM - 01:00 AM"
		},
		{
			date: "2027-03-06",
			day: "Saturday",
			tithiOrOccasion: "Phalguna Masik Shivaratri",
			timingOrMoonrise: "Nishita Kaal: 12:04 AM - 12:55 AM"
		},
		{
			date: "2027-04-05",
			day: "Monday (Somwar Shivaratri)",
			tithiOrOccasion: "Chaitra Masik Shivaratri",
			timingOrMoonrise: "Nishita Kaal: 11:58 PM - 12:47 AM"
		},
		{
			date: "2027-05-04",
			day: "Tuesday",
			tithiOrOccasion: "Vaishakha Masik Shivaratri",
			timingOrMoonrise: "Nishita Kaal: 11:54 PM - 12:42 AM"
		},
		{
			date: "2027-06-03",
			day: "Thursday",
			tithiOrOccasion: "Jyeshtha Masik Shivaratri",
			timingOrMoonrise: "Nishita Kaal: 11:54 PM - 12:40 AM"
		},
		{
			date: "2027-07-02",
			day: "Friday",
			tithiOrOccasion: "Ashadha Masik Shivaratri",
			timingOrMoonrise: "Nishita Kaal: 11:58 PM - 12:44 AM"
		},
		{
			date: "2027-07-26",
			day: "Monday",
			tithiOrOccasion: "FIRST SAWAN SOMWAR 2027 (पहला सावन सोमवार)",
			timingOrMoonrise: "Shravana Krishna Somwar - Rudrabhishek"
		},
		{
			date: "2027-08-01",
			day: "Sunday",
			tithiOrOccasion: "Shravana Masik Shivaratri (Sawan Shivaratri)",
			timingOrMoonrise: "Nishita Kaal: 12:03 AM - 12:48 AM"
		},
		{
			date: "2027-08-02",
			day: "Monday",
			tithiOrOccasion: "SECOND SAWAN SOMWAR 2027 (दूसरा सावन सोमवार)",
			timingOrMoonrise: "Shravana Somvati Amavasya - Mahamrityunjaya"
		},
		{
			date: "2027-08-09",
			day: "Monday",
			tithiOrOccasion: "THIRD SAWAN SOMWAR 2027 (तीसरा सावन सोमवार)",
			timingOrMoonrise: "Shravana Shukla Somwar - Bilvarchana"
		},
		{
			date: "2027-08-16",
			day: "Monday",
			tithiOrOccasion: "FOURTH SAWAN SOMWAR 2027 (चौथा सावन सोमवार)",
			timingOrMoonrise: "Shravana Shukla Somwar - Pradosh Abhishek"
		},
		{
			date: "2027-08-30",
			day: "Monday",
			tithiOrOccasion: "Bhadrapada Masik Shivaratri (Somwar Shivaratri)",
			timingOrMoonrise: "Nishita Kaal: 12:00 AM - 12:46 AM"
		},
		{
			date: "2027-09-29",
			day: "Wednesday",
			tithiOrOccasion: "Ashvina Masik Shivaratri",
			timingOrMoonrise: "Nishita Kaal: 11:52 PM - 12:40 AM"
		},
		{
			date: "2027-10-28",
			day: "Thursday",
			tithiOrOccasion: "Kartika Masik Shivaratri",
			timingOrMoonrise: "Nishita Kaal: 11:46 PM - 12:35 AM"
		},
		{
			date: "2027-11-27",
			day: "Saturday",
			tithiOrOccasion: "Margashirsha Masik Shivaratri",
			timingOrMoonrise: "Nishita Kaal: 11:47 PM - 12:38 AM"
		},
		{
			date: "2027-12-26",
			day: "Sunday",
			tithiOrOccasion: "Pausha Masik Shivaratri",
			timingOrMoonrise: "Nishita Kaal: 11:55 PM - 12:48 AM"
		}
	]
};
var SATYANARAYANA_PURNIMA_VRAT = {
	id: "satyanarayan-dvatrinshi-purnima",
	name: "Satyanarayana Vrat & Dvatrinshi Purnima Vrat Katha (Shree Satyanarayan)",
	nameHi: "सत्यनारायण व्रत एवं द्वात्रिंशी पूर्णिमा व्रत कथा (श्री सत्यनारायण)",
	nameRegional: {
		te: "శ్రీ సత్యనారాయణ వ్రతం",
		mr: "श्री सत्यनारायण पूजा व पौर्णिमा व्रत"
	},
	category: "purnima",
	deity: "Lord Shree Satyanarayan (Form of Lord Vishnu)",
	frequency: "Monthly Purnima (Full Moon)",
	significance: "Reveres Bhagwan Satyanarayan—the Lord of Truth. The Skanda Purana details the 32 sacred Purnima Vrat Kathas (Dvatrinshi Purnima) bringing health, marital harmony, business prosperity, and release from debt.",
	fastingType: "Fasting until Evening Satyanarayan Puja & Moonrise Arghya",
	rituals: [
		"Decorating Mandap with banana plant stems, mango leaves, and flowers",
		"Preparing Panchamrit and Panjiri (roasted wheat flour with sugar, banana slices, and tulsi)",
		"Reciting the 5 divine chapters of Satyanarayan Katha with family and friends",
		"Singing Satyanarayan Aarti and offering Chandra Arghya"
	],
	pujaVidhi: "Place Shaligram or photo of Lord Satyanarayan on chowki, invite Navagrahas and Lord Ganesha, recite Katha, distribute prasadam, and break fast after viewing Purnima Moon.",
	mantra: "ॐ नमो भगवते सत्यदेवाय सर्वसौख्यप्रदायिने। नमः सत्यस्वरूपाय श्रीसत्यनारायणाय ते॥",
	dates2027: [
		{
			date: "2027-01-22",
			day: "Friday",
			tithiOrOccasion: "Pausha Purnima (Shakambhari Purnima Vrat)",
			timingOrMoonrise: "Moonrise: 05:32 PM"
		},
		{
			date: "2027-02-21",
			day: "Sunday",
			tithiOrOccasion: "Magha Purnima (Maha Maghi Satyanarayan Vrat)",
			timingOrMoonrise: "Moonrise: 06:12 PM"
		},
		{
			date: "2027-03-22",
			day: "Monday",
			tithiOrOccasion: "Phalguna Purnima (Holika Dahan & Lakshmi Jayanti)",
			timingOrMoonrise: "Moonrise: 06:34 PM"
		},
		{
			date: "2027-04-21",
			day: "Wednesday",
			tithiOrOccasion: "Chaitra Purnima (Hanuman Jayanti Satyanarayan Vrat)",
			timingOrMoonrise: "Moonrise: 06:55 PM"
		},
		{
			date: "2027-05-20",
			day: "Thursday",
			tithiOrOccasion: "Vaishakha Purnima (Buddha Purnima & Kurma Jayanti)",
			timingOrMoonrise: "Moonrise: 07:22 PM"
		},
		{
			date: "2027-06-19",
			day: "Saturday",
			tithiOrOccasion: "Jyeshtha Purnima (Vat Purnima Satyanarayan Vrat)",
			timingOrMoonrise: "Moonrise: 07:48 PM"
		},
		{
			date: "2027-07-18",
			day: "Sunday",
			tithiOrOccasion: "Ashadha Purnima (Guru Purnima / Vyasa Purnima)",
			timingOrMoonrise: "Moonrise: 07:54 PM"
		},
		{
			date: "2027-08-17",
			day: "Tuesday",
			tithiOrOccasion: "Shravana Purnima (Raksha Bandhan & Narali Purnima)",
			timingOrMoonrise: "Moonrise: 07:38 PM"
		},
		{
			date: "2027-09-15",
			day: "Wednesday",
			tithiOrOccasion: "Bhadrapada Purnima (Prosthapada Purnima / Pitru Paksha Starts)",
			timingOrMoonrise: "Moonrise: 07:05 PM"
		},
		{
			date: "2027-10-15",
			day: "Friday",
			tithiOrOccasion: "Ashvina Purnima (Sharad Purnima & Kojagari Lakshmi Vrat)",
			timingOrMoonrise: "Moonrise: 06:22 PM"
		},
		{
			date: "2027-11-13",
			day: "Saturday",
			tithiOrOccasion: "Kartika Purnima (Dev Diwali & Tripurari Purnima)",
			timingOrMoonrise: "Moonrise: 05:40 PM"
		},
		{
			date: "2027-12-13",
			day: "Monday",
			tithiOrOccasion: "Margashirsha Purnima (Dattatreya Jayanti Vrat)",
			timingOrMoonrise: "Moonrise: 05:30 PM"
		}
	]
};
var NAVAGRAHA_WEEKDAYS_FASTING = {
	id: "navagraha-weekdays-fasting",
	title: "Navagraha Names & Navagraha Weekdays Fasting (नवग्रह उपवास)",
	titleHi: "नवग्रह नाम एवं नवग्रह वार व्रत",
	grahas: [
		{
			name: "Surya (Sun / सूर्य)",
			weekday: "Sunday (रविवार)",
			deity: "Lord Surya Bhagwan",
			gemstone: "Ruby (माणिक्य)",
			mantra: "ॐ ह्रीं ह्रीं सूर्याय नमः",
			fastingVidhi: "Consume food without table salt once a day before sunset. Eat wheat, milk, or jaggery porridge. Cleanses eyesight, boosts bone health and soul vitality.",
			benefits: "Fatherly harmony, government success, career authority, and solar brilliance."
		},
		{
			name: "Chandra (Moon / चन्द्र)",
			weekday: "Monday (सोमवार)",
			deity: "Lord Shiva & Chandra Dev",
			gemstone: "Pearl (मोती)",
			mantra: "ॐ श्रां श्रीं श्रौं सः चन्द्रमसे नमः",
			fastingVidhi: "Fast consuming milk, kheer, curd, or rice without salt. Worship Lord Shiva with white flowers and sandalwood paste.",
			benefits: "Mental peace, emotional stability, mother’s wellness, and relief from anxiety."
		},
		{
			name: "Mangal (Mars / मङ्गल)",
			weekday: "Tuesday (मंगलवार)",
			deity: "Lord Hanuman & Kartikeya",
			gemstone: "Red Coral (मूँगा)",
			mantra: "ॐ क्रां क्रीं क्रौं सः भौमाय नमः",
			fastingVidhi: "Consume one meal made of wheat and jaggery (Halwa/Laddoo) without salt. Recite Hanuman Chalisa or Sundarkand.",
			benefits: "Dispels Manglik Dosha, overcomes debts, fear, blood disorders, and enemies."
		},
		{
			name: "Budha (Mercury / बुध)",
			weekday: "Wednesday (बुधवार)",
			deity: "Lord Ganesha & Budha Dev",
			gemstone: "Emerald (पन्ना)",
			mantra: "ॐ ब्रां ब्रीं ब्रौं सः बुधाय नमः",
			fastingVidhi: "Wear green clothing, feed green fodder/spinach to cows, consume green moong dal after midday Ganesha puja.",
			benefits: "Sharpened intellect, business diplomacy, communication mastery, and nervous system harmony."
		},
		{
			name: "Guru / Brihaspati (Jupiter / गुरु)",
			weekday: "Thursday (गुरुवार)",
			deity: "Lord Vishnu & Brihaspati Dev",
			gemstone: "Yellow Sapphire (पुखराज)",
			mantra: "ॐ ग्रां ग्रीं ग्रौं सः गुरवे नमः",
			fastingVidhi: "Wear yellow, worship Banana tree and Lord Vishnu with Chana dal and jaggery. Do not wash hair or use soap on this day.",
			benefits: "Marital bliss, auspicious offspring, higher wisdom, wealth expansion, and Guru Kripa."
		},
		{
			name: "Shukra (Venus / शुक्र)",
			weekday: "Friday (शुक्रवार)",
			deity: "Goddess Lakshmi & Santoshi Mata",
			gemstone: "Diamond (हीरा / ओपल)",
			mantra: "ॐ द्रां द्रीं द्रौं सः शुक्राय नमः",
			fastingVidhi: "Consume white food (milk, kheer, sabudana). Strictly avoid sour foods (Khatta) on Santoshi Mata vrat.",
			benefits: "Luxuries, vehicles, marital romance, artistic talents, and financial abundance."
		},
		{
			name: "Shani (Saturn / शनि)",
			weekday: "Saturday (शनिवार)",
			deity: "Lord Shani Dev & Hanuman Ji",
			gemstone: "Blue Sapphire (नीलम)",
			mantra: "ॐ प्रां प्रीं प्रौं सः शनैश्चराय नमः",
			fastingVidhi: "Fast consuming khichdi with black sesame and mustard oil after dusk. Light mustard oil lamp under Peepal tree and donate black umbrella/iron.",
			benefits: "Mitigates Sade Sati, Dhaiya, chronic paralysis, delays, and court disputes."
		},
		{
			name: "Rahu (North Node / राहु)",
			weekday: "Saturday Evening or Tuesday Night",
			deity: "Maa Durga & Lord Bhairava",
			gemstone: "Hessonite Garnet (गोमेद)",
			mantra: "ॐ भ्रां भ्रीं भ्रौं सः राहवे नमः",
			fastingVidhi: "Fast on Saturdays with barley flour meal; feed stray black dogs and donate coconut wrapped in blue cloth into flowing water.",
			benefits: "Removes phobias, sudden accidents, black magic illusions, and Kal Sarp Dosha."
		},
		{
			name: "Ketu (South Node / केतु)",
			weekday: "Tuesday / Thursday Dawn",
			deity: "Lord Ganesha & Matsya Avatar",
			gemstone: "Cat’s Eye (लहसुनिया)",
			mantra: "ॐ स्रां स्रीं स्रौं सः केतवे नमः",
			fastingVidhi: "Offer sweet rotis to dogs, offer Durva to Ganesha, eat satvik roots and sesame.",
			benefits: "Spiritual liberation (Moksha), psychic intuition, healing skin ailments, and yogic progress."
		}
	]
};
var DEITIES_WEEKDAYS_FASTING = {
	id: "deities-weekdays-vrat-katha",
	title: "Deities Weekdays Vrat Katha & Fasting (वार व्रत कथा एवं विधि)",
	titleHi: "देवी-देवता वार व्रत कथा एवं पूजन",
	days: [
		{
			day: "Monday (सोमवार व्रत)",
			deity: "Lord Shiva & Devi Parvati",
			katha: "The holy merchant Katha who was blessed with a son through 16 Somwar fasts, curing the young boy from impending early demise through Shiva Parvati grace.",
			vidhi: "Wake during Brahma Muhurat, offer Bel Patra, water and raw milk on Shivalinga. Eat sweet wheat flour churma once a day without salt."
		},
		{
			day: "Tuesday (मंगलवार व्रत)",
			deity: "Lord Hanuman & Goddess Mangala Gauri",
			katha: "The story of an elderly Brahmin woman whose devoted son was rescued from subterranean danger by Lord Hanuman’s valor.",
			vidhi: "Wear red clothes, offer vermilion (Sindoor) and Jasmine oil to Hanuman Ji, distribute Boondi or Gur-Chana prasad. Take one sweet meal."
		},
		{
			day: "Wednesday (बुधवार व्रत)",
			deity: "Lord Ganesha & Budha Dev",
			katha: "The dialogue of Samhukta who traveled with his wife on Wednesday and met celestial blessings by pacifying Budha Dev through green moong charity.",
			vidhi: "Worship Lord Ganesha with 21 Durva blades and Modaks. Consume green moong dal preparations. Avoid harsh speech."
		},
		{
			day: "Thursday (गुरुवार / बृहस्पति व्रत)",
			deity: "Lord Vishnu & Brihaspati Dev",
			katha: "The merchant and queen who lost their immense prosperity due to disrespecting a holy mendicant, restored upon faithfully keeping Thursday Brihaspati vrat.",
			vidhi: "Wear yellow, worship Banana plant with gram dal, jaggery, turmeric. Eat yellow food (chana dal kheer, besan ladoo) without salt. Do not use soap."
		},
		{
			day: "Friday (शुक्रवार संतोषी माता / वैभव लक्ष्मी व्रत)",
			deity: "Santoshi Mata & Maa Vaibhav Lakshmi",
			katha: "The devoted daughter-in-law who endured harsh ill-treatment from in-laws, freed and elevated to queenly status through Santoshi Mata’s 16 Friday fasts.",
			vidhi: "Offer roasted gram and jaggery (Gur-Chana). STRICTLY PROHIBIT SOUR FOODS (Khatta) for everyone in the household. Recite Vaibhav Lakshmi Sri Yantra stotra."
		},
		{
			day: "Saturday (शनिवार व्रत)",
			deity: "Lord Shani Dev & Hanuman Ji",
			katha: "King Vikramaditya who tested the supremacy of the nine planets, underwent 7.5 years of trials under Shani Dev, and was ultimately restored with double honors.",
			vidhi: "Light mustard oil diya under Peepal tree, offer black sesame, chant Shani Chalisa, feed black cows, birds, and dogs. Eat Urad dal khichdi after dusk."
		},
		{
			day: "Sunday (रविवार सूर्य व्रत)",
			deity: "Lord Surya Bhagwan",
			katha: "The elderly woman who washed her courtyard with cow dung and fed on sun-blessed food, granted miraculous celestial cow that brought wealth and healed leprosy.",
			vidhi: "Offer Arghya with copper pot at sunrise, chant Aditya Hridaya Stotra, eat one salt-free meal of wheat daliya/roti with jaggery before sunset."
		}
	]
};
var SPECIAL_DEITY_VRATS = [
	{
		id: "skanda-sashti-karthigai",
		name: "Skanda Sashti & Karthigai Days (Lord Murugan)",
		nameHi: "स्कन्द षष्ठी एवं कार्तिगै दीपम् (भगवान मुरुगन / कार्तिकेय)",
		nameRegional: {
			ta: "கந்த சஷ்டி & கார்த்திகை தீபம்",
			te: "స్కంద షష్ఠి",
			kn: "ಸ್ಕಂದ ಷಷ್ಠಿ"
		},
		category: "special",
		deity: "Lord Murugan (Kartikeya / Subrahmanya)",
		frequency: "Monthly Shukla Sashti & Krittika Nakshatra Days",
		significance: "Celebrates Lord Murugan vanquishing demon Soorapadman using the divine Vel (lance). The 6-day Skanda Sashti fast and monthly Karthigai Deepam kindle divine light, destroy negative mental patterns, and bestow victory over insurmountable challenges.",
		fastingType: "Phalahar / Liquid Fast during 6-day Soorasamharam",
		rituals: [
			"Chanting Kanda Sashti Kavasam and Subrahmanya Bhujangam",
			"Abhishekam with milk, Panchamrit, and Vibhuti",
			"Lighting rows of earthen lamps on Karthigai Nakshatra evening",
			"Observing silence (Mouna) during Sashti"
		],
		pujaVidhi: "Offer red flowers, Panchamrit, and spear (Vel) worship. Fast throughout day, chanting Om Saravanabhavaya Namah.",
		mantra: "ॐ शरवणभवाय नमः। ॐ तत्पुरुषाय विद्महे महासेनाय धीमहि तन्नः षण्मुखः प्रचोदयात्॥",
		dates2027: [
			{
				date: "2027-01-13",
				day: "Wednesday",
				tithiOrOccasion: "Skanda Sashti (Pausha)",
				timingOrMoonrise: "Krittika Nakshatra Sashti"
			},
			{
				date: "2027-02-12",
				day: "Friday",
				tithiOrOccasion: "Skanda Sashti (Magha)",
				timingOrMoonrise: "Sashti Vrat"
			},
			{
				date: "2027-03-14",
				day: "Sunday",
				tithiOrOccasion: "Skanda Sashti (Phalguna)",
				timingOrMoonrise: "Karthigai Deepam"
			},
			{
				date: "2027-07-09",
				day: "Friday",
				tithiOrOccasion: "Kumara Sashti (Ashadha)",
				timingOrMoonrise: "Murugan Puja"
			},
			{
				date: "2027-11-05",
				day: "Friday",
				tithiOrOccasion: "SOORASAMHARAM (Grand Skanda Sashti Climax)",
				timingOrMoonrise: "Kartika Shukla Sashti - Triumph of Murugan"
			},
			{
				date: "2027-11-13",
				day: "Saturday",
				tithiOrOccasion: "TIRUVANNAMALAI KARTHIGAI DEEPAM 2027",
				timingOrMoonrise: "Maha Deepam lit on holy Arunachala hill"
			}
		]
	},
	{
		id: "shradh-shraddha-dates",
		name: "Shradh Ritual & Shraddha Dates (Pitru Paksha)",
		nameHi: "श्राद्ध कर्म एवं पितृ पक्ष तिथियां",
		nameRegional: {
			mr: "पितृपक्ष श्राद्ध",
			te: "పితృ పక్ష శ్రాద్ధం",
			ta: "மஹாளய பட்சம்"
		},
		category: "special",
		deity: "Pitru Devatas (Departed Ancestors) & Bhagwan Vishnu",
		frequency: "Annual 16-day Holy Fortnight (Bhadrapada Purnima to Sarva Pitru Amavasya)",
		significance: "Sacred window during which departed souls visit their families. Performing Shradh, Pind Daan, and Tarpan with black sesame and Kusha grass elevates ancestors to Pitru Loka and delivers descendants from Pitru Dosha.",
		fastingType: "Ekabhukta after feeding Brahmins, cows, crows, dogs, and ants",
		rituals: [
			"Tarpan facing South using copper vessel, water, milk, and black sesame (Kala Til)",
			"Pind Daan prepared with cooked rice, honey, ghee, and black sesame balls",
			"Pancha Bali: Offering food to Cow (Gau), Crow (Kaga), Dog (Shwan), Ants (Kitadi), and Mendicant",
			"Performing ritual during Kutup Muhurat (11:36 AM - 12:24 PM) and Rohina Muhurat"
		],
		pujaVidhi: "Wear Kusha ring on right ring finger, face south, chant Pitru Gayatri, offer water three times for each paternal and maternal ancestor, feed Brahmins with kheer-puri.",
		mantra: "ॐ देवताभ्यः पितृभ्यश्च महायोगिभ्य एव च। नमः स्वाहायै स्वधायै नित्यमेव नमो नमः॥",
		dates2027: [
			{
				date: "2027-09-15",
				day: "Wednesday",
				tithiOrOccasion: "Purnima Shraddha (Pitru Paksha Begins)",
				timingOrMoonrise: "Kutup Muhurat: 11:36 AM - 12:24 PM"
			},
			{
				date: "2027-09-16",
				day: "Thursday",
				tithiOrOccasion: "Pratipada Shraddha",
				timingOrMoonrise: "Kutup: 11:36 AM - 12:24 PM"
			},
			{
				date: "2027-09-20",
				day: "Monday",
				tithiOrOccasion: "Panchami Shraddha / Kuwara Shraddha",
				timingOrMoonrise: "Kutup: 11:35 AM - 12:23 PM"
			},
			{
				date: "2027-09-24",
				day: "Friday",
				tithiOrOccasion: "Navami Shraddha (Matri Navami - Mother’s Shradh)",
				timingOrMoonrise: "For departed mothers and grandmothers"
			},
			{
				date: "2027-09-28",
				day: "Tuesday",
				tithiOrOccasion: "Trayodashi Shraddha (Magha Shraddha / Kakbali)",
				timingOrMoonrise: "Special for deceased children"
			},
			{
				date: "2027-09-29",
				day: "Wednesday",
				tithiOrOccasion: "Chaturdashi Shraddha (Ghata Chaturdashi)",
				timingOrMoonrise: "For souls departed through sudden accidents/arms"
			},
			{
				date: "2027-09-30",
				day: "Thursday",
				tithiOrOccasion: "SARVA PITRU AMAVASYA (Mahalaya Amavasya)",
				timingOrMoonrise: "Grand Shradh for all unknown ancestors"
			}
		]
	},
	{
		id: "durgashtami-days",
		name: "Durgashtami Days (Goddess Durga)",
		nameHi: "मासिक दुर्गाष्टमी व्रत (माँ दुर्गा)",
		nameRegional: {
			bn: "মহাষ্টমী",
			mr: "दुर्गाष्टमी",
			te: "దుర్గాష్టమి"
		},
		category: "special",
		deity: "Goddess Durga / Mahishasuramardini",
		frequency: "Monthly (Shukla Paksha Ashtami)",
		significance: "Celebrates the primordial Shakti who vanquishes negative demonic energies. Bestows fearless courage, protection of children, household prosperity, and inner peace.",
		fastingType: "Phalahar / Fast until Evening Sandhya Aarti",
		rituals: [
			"Worship of Maa Durga with red chunri, red hibiscus flowers, and vermilion",
			"Recitation of Durga Saptashati or Argala Stotram and Devi Kavacham",
			"Lighting a continuous oil lamp (Akhand Diya)",
			"Feeding young virgin girls (Kanya Pujan) with halwa, puri, and chana"
		],
		pujaVidhi: "Install Durga idol on red cloth, offer 16 adornments (Solah Shringar), chant Durga Ashtakam, and offer camphor Aarti.",
		mantra: "सर्वमङ्गलमाङ्गल्ये शिवे सर्वार्थसाधिके। शरण्ये त्र्यम्बके गौरि नारायणि नमोऽस्तु ते॥",
		dates2027: [
			{
				date: "2027-01-15",
				day: "Friday",
				tithiOrOccasion: "Pausha Shukla Ashtami",
				timingOrMoonrise: "Puja: Evening Sandhya"
			},
			{
				date: "2027-02-14",
				day: "Sunday",
				tithiOrOccasion: "Magha Shukla Ashtami (Bhishma Ashtami)",
				timingOrMoonrise: "Puja: Morning & Dusk"
			},
			{
				date: "2027-03-16",
				day: "Tuesday",
				tithiOrOccasion: "Phalguna Shukla Ashtami",
				timingOrMoonrise: "Puja: Evening Sandhya"
			},
			{
				date: "2027-04-14",
				day: "Wednesday",
				tithiOrOccasion: "CHAITRA MAHA DURGASHTAMI (Chaitra Navratri 8th Day)",
				timingOrMoonrise: "Kanya Pujan & Sandhi Puja"
			},
			{
				date: "2027-05-13",
				day: "Thursday",
				tithiOrOccasion: "Vaishakha Shukla Ashtami",
				timingOrMoonrise: "Puja: Evening"
			},
			{
				date: "2027-06-12",
				day: "Saturday",
				tithiOrOccasion: "Jyeshtha Shukla Ashtami",
				timingOrMoonrise: "Puja: Evening"
			},
			{
				date: "2027-07-11",
				day: "Sunday",
				tithiOrOccasion: "Ashadha Shukla Ashtami",
				timingOrMoonrise: "Puja: Evening"
			},
			{
				date: "2027-08-10",
				day: "Tuesday",
				tithiOrOccasion: "Shravana Shukla Ashtami",
				timingOrMoonrise: "Puja: Evening"
			},
			{
				date: "2027-09-08",
				day: "Wednesday",
				tithiOrOccasion: "Bhadrapada Shukla Ashtami (Radha Ashtami)",
				timingOrMoonrise: "Puja: Midday & Dusk"
			},
			{
				date: "2027-10-08",
				day: "Friday",
				tithiOrOccasion: "SHARAD MAHA DURGASHTAMI 2027 (महाष्टमी)",
				timingOrMoonrise: "Auspicious Sandhi Puja: 06:15 PM - 07:03 PM"
			},
			{
				date: "2027-11-06",
				day: "Saturday",
				tithiOrOccasion: "Kartika Shukla Ashtami (Gopashtami)",
				timingOrMoonrise: "Puja: Morning Cow Worship"
			},
			{
				date: "2027-12-06",
				day: "Monday",
				tithiOrOccasion: "Margashirsha Shukla Ashtami",
				timingOrMoonrise: "Puja: Evening"
			}
		]
	},
	{
		id: "kalashtami-days",
		name: "Kalashtami Days (Lord Kalabhairava)",
		nameHi: "कालाष्टमी व्रत (भगवान कालभैरव)",
		nameRegional: {
			ta: "கால பைரவாஷ்டமி",
			te: "కాలాష్టమి",
			mr: "कालाष्टमी"
		},
		category: "special",
		deity: "Lord Kalabhairava (Fierce Manifestation of Lord Shiva)",
		frequency: "Monthly (Krishna Paksha Ashtami)",
		significance: "Lord Kalabhairava controls Time (Kala) and fear. Fasting on Kalashtami eradicates deep fears, nightmares, evil eyes, planetary malefic effects, and untimely death.",
		fastingType: "Phalahar / Night vigil fasting",
		rituals: [
			"Worship of Kalabhairava with mustard oil lamps, black sesame, and blue flowers",
			"Feeding black dogs with milk, sweet rotis, and mustard oil buns",
			"Chanting Kalabhairava Ashtakam composed by Adi Shankaracharya",
			"Midnight vigil and lighting 8 mustard oil lamps facing 8 directions"
		],
		pujaVidhi: "Bathe at dusk, place idol of Bhairava with Trishula and dog mount, light mustard oil lamp, chant \"Hreem Batukaya Apaduddharanaya Kuru Kuru Batukaya Hreem\", feed dogs.",
		mantra: "देवराजसेव्यमानपावनाङ्घ्रिपङ्कजं व्यालयज्ञसूत्रमिन्दुशेखरं कृपाकरम्। नारदादियोगिवृन्दवन्दितं दिगम्बरं काशिकापुराधिनाथकालभैरवं भजे॥",
		dates2027: [
			{
				date: "2027-01-30",
				day: "Saturday",
				tithiOrOccasion: "Pausha Krishna Ashtami",
				timingOrMoonrise: "Midnight Bhairav Puja"
			},
			{
				date: "2027-03-01",
				day: "Monday",
				tithiOrOccasion: "Magha Krishna Ashtami (Sita Ashtami)",
				timingOrMoonrise: "Evening Puja"
			},
			{
				date: "2027-03-30",
				day: "Tuesday",
				tithiOrOccasion: "Phalguna Krishna Ashtami",
				timingOrMoonrise: "Evening Puja"
			},
			{
				date: "2027-04-29",
				day: "Thursday",
				tithiOrOccasion: "Chaitra Krishna Ashtami",
				timingOrMoonrise: "Evening Puja"
			},
			{
				date: "2027-05-28",
				day: "Friday",
				tithiOrOccasion: "Vaishakha Krishna Ashtami",
				timingOrMoonrise: "Evening Puja"
			},
			{
				date: "2027-06-27",
				day: "Sunday",
				tithiOrOccasion: "Jyeshtha Krishna Ashtami",
				timingOrMoonrise: "Evening Puja"
			},
			{
				date: "2027-07-26",
				day: "Monday",
				tithiOrOccasion: "Ashadha Krishna Ashtami",
				timingOrMoonrise: "Evening Puja"
			},
			{
				date: "2027-08-25",
				day: "Wednesday",
				tithiOrOccasion: "Bhadrapada Krishna Ashtami (Janmashtami Kalashtami)",
				timingOrMoonrise: "Midnight Puja"
			},
			{
				date: "2027-09-23",
				day: "Thursday",
				tithiOrOccasion: "Ashvina Krishna Ashtami (Jivitputrika Kalashtami)",
				timingOrMoonrise: "Evening Puja"
			},
			{
				date: "2027-10-23",
				day: "Saturday",
				tithiOrOccasion: "Kartika Krishna Ashtami",
				timingOrMoonrise: "Evening Puja"
			},
			{
				date: "2027-11-21",
				day: "Sunday",
				tithiOrOccasion: "KALABHAIRAV JAYANTI 2027 (महाकाल भैरव जयंती)",
				timingOrMoonrise: "Auspicious Appearance Day of Lord Kalabhairava"
			},
			{
				date: "2027-12-21",
				day: "Tuesday",
				tithiOrOccasion: "Margashirsha Krishna Ashtami",
				timingOrMoonrise: "Evening Puja"
			}
		]
	},
	{
		id: "rohini-vrat-days",
		name: "Rohini Vrat Days (Jain & Vedic Fasting)",
		nameHi: "रोहिणी व्रत तिथियां",
		nameRegional: {
			gu: "રોહિણી વ્રત",
			mr: "रोहिणी व्रत"
		},
		category: "special",
		deity: "Bhagwan Vasupujya (Jainism) & Lord Krishna / Chandra",
		frequency: "Monthly when Rohini Nakshatra prevails at Sunrise",
		significance: "Observed primarily by Jain women for marital harmony, long life of spouse, peace from afflictions, and spiritual detachment. Also observed in Vedic traditions to honor Chandra and Rohini.",
		fastingType: "Ekabhukta / Complete Fast until Rohini Nakshatra concludes",
		rituals: [
			"Early morning prayer before the idol of Bhagwan Vasupujya",
			"Abstaining from all root vegetables, green leafy vegetables, and food after sunset",
			"Charity of clothes and grains to seekers"
		],
		pujaVidhi: "Offer white flowers and rice grains (Akshat) at the altar, meditate peacefully, practice forgiveness (Kshamavani).",
		mantra: "ॐ ह्रीं श्रीं अर्हं वासुपूज्य पूज्यपादाय नमः॥",
		dates2027: [
			{
				date: "2027-01-18",
				day: "Monday",
				tithiOrOccasion: "Rohini Nakshatra Day",
				timingOrMoonrise: "Full Day"
			},
			{
				date: "2027-02-14",
				day: "Sunday",
				tithiOrOccasion: "Rohini Nakshatra Day",
				timingOrMoonrise: "Full Day"
			},
			{
				date: "2027-03-14",
				day: "Sunday",
				tithiOrOccasion: "Rohini Nakshatra Day",
				timingOrMoonrise: "Full Day"
			},
			{
				date: "2027-04-10",
				day: "Saturday",
				tithiOrOccasion: "Rohini Nakshatra Day",
				timingOrMoonrise: "Full Day"
			},
			{
				date: "2027-05-07",
				day: "Friday",
				tithiOrOccasion: "Rohini Nakshatra Day",
				timingOrMoonrise: "Full Day"
			},
			{
				date: "2027-06-04",
				day: "Friday",
				tithiOrOccasion: "Rohini Nakshatra Day",
				timingOrMoonrise: "Full Day"
			},
			{
				date: "2027-07-01",
				day: "Thursday",
				tithiOrOccasion: "Rohini Nakshatra Day",
				timingOrMoonrise: "Full Day"
			},
			{
				date: "2027-07-28",
				day: "Wednesday",
				tithiOrOccasion: "Rohini Nakshatra Day",
				timingOrMoonrise: "Full Day"
			},
			{
				date: "2027-08-25",
				day: "Wednesday",
				tithiOrOccasion: "Rohini Nakshatra (Janmashtami Day)",
				timingOrMoonrise: "Midnight"
			},
			{
				date: "2027-09-21",
				day: "Tuesday",
				tithiOrOccasion: "Rohini Nakshatra Day",
				timingOrMoonrise: "Full Day"
			},
			{
				date: "2027-10-18",
				day: "Monday",
				tithiOrOccasion: "Rohini Nakshatra Day",
				timingOrMoonrise: "Full Day"
			},
			{
				date: "2027-11-15",
				day: "Monday",
				tithiOrOccasion: "Rohini Nakshatra Day",
				timingOrMoonrise: "Full Day"
			},
			{
				date: "2027-12-12",
				day: "Sunday",
				tithiOrOccasion: "Rohini Nakshatra Day",
				timingOrMoonrise: "Full Day"
			}
		]
	},
	{
		id: "sankranti-calendar",
		name: "Sankranti Calendar (Lord Surya)",
		nameHi: "संक्रांति पंचांग (भगवान सूर्य)",
		nameRegional: {
			te: "సంక్రాంతి క్యాలెండర్",
			ta: "மாத சங்கராந்தி",
			mr: "संक्रांती दिनदर्शिका"
		},
		category: "special",
		deity: "Lord Surya Bhagwan (Sun God)",
		frequency: "Monthly (Sun Entering New Zodiac Rashi)",
		significance: "Each Sankranti marks the solar transition into one of the 12 rashis. Snana and Daana during the Punya Kaal wash away sins and grant prosperity. The most auspicious are Makar Sankranti (Capricorn), Mesha (Aries), Karka (Cancer), and Tula (Libra).",
		fastingType: "Phalahar during Punya Kaal / Water charity",
		rituals: [
			"Snana in holy rivers at sunrise",
			"Arghya offering of copper kalash with red chandan, akshat, and flowers",
			"Daana of sesame, jaggery, clothing, and seasonal fruits"
		],
		pujaVidhi: "Face east, chant Surya Gayatri stotra, perform Surya Namaskar, donate food and warm blankets to the needy.",
		mantra: "ॐ आदित्याय विद्महे मार्तण्डाय धीमहि तन्नः सूर्यः प्रचोदयात्॥ ॐ घृणिः सूर्याय नमः॥",
		dates2027: [
			{
				date: "2027-01-14",
				day: "Thursday",
				tithiOrOccasion: "MAKAR SANKRANTI (Uttarayana Begins)",
				timingOrMoonrise: "Maha Punya Kaal: 07:15 AM - 09:05 AM"
			},
			{
				date: "2027-02-13",
				day: "Saturday",
				tithiOrOccasion: "Kumbha Sankranti",
				timingOrMoonrise: "Punya Kaal: 07:02 AM - 12:40 PM"
			},
			{
				date: "2027-03-15",
				day: "Monday",
				tithiOrOccasion: "Meena Sankranti (Kharmas Begins)",
				timingOrMoonrise: "Punya Kaal: 06:35 AM - 12:35 PM"
			},
			{
				date: "2027-04-14",
				day: "Wednesday",
				tithiOrOccasion: "MESHA SANKRANTI (Solar New Year / Vaisakhi)",
				timingOrMoonrise: "Punya Kaal: 06:05 AM - 12:28 PM"
			},
			{
				date: "2027-05-15",
				day: "Saturday",
				tithiOrOccasion: "Vrishabha Sankranti",
				timingOrMoonrise: "Punya Kaal: 05:35 AM - 11:58 AM"
			},
			{
				date: "2027-06-15",
				day: "Tuesday",
				tithiOrOccasion: "Mithuna Sankranti (Raja Parba)",
				timingOrMoonrise: "Punya Kaal: 05:23 AM - 11:45 AM"
			},
			{
				date: "2027-07-16",
				day: "Friday",
				tithiOrOccasion: "KARKATAKA SANKRANTI (Dakshinayana Begins)",
				timingOrMoonrise: "Punya Kaal: 05:35 AM - 12:12 PM"
			},
			{
				date: "2027-08-17",
				day: "Tuesday",
				tithiOrOccasion: "Simha Sankranti",
				timingOrMoonrise: "Punya Kaal: 05:52 AM - 12:20 PM"
			},
			{
				date: "2027-09-17",
				day: "Friday",
				tithiOrOccasion: "Kanya Sankranti (Vishwakarma Jayanti)",
				timingOrMoonrise: "Punya Kaal: 06:08 AM - 12:15 PM"
			},
			{
				date: "2027-10-17",
				day: "Sunday",
				tithiOrOccasion: "Tula Sankranti",
				timingOrMoonrise: "Punya Kaal: 06:24 AM - 12:08 PM"
			},
			{
				date: "2027-11-16",
				day: "Tuesday",
				tithiOrOccasion: "Vrischika Sankranti",
				timingOrMoonrise: "Punya Kaal: 06:45 AM - 12:10 PM"
			},
			{
				date: "2027-12-16",
				day: "Thursday",
				tithiOrOccasion: "Dhanu Sankranti (Kharmas Begins)",
				timingOrMoonrise: "Punya Kaal: 07:07 AM - 12:25 PM"
			}
		]
	},
	{
		id: "chandra-darshan-days",
		name: "Chandra Darshan Days (Lord Chandra)",
		nameHi: "चन्द्र दर्शन तिथियां (भगवान चन्द्र)",
		nameRegional: {
			te: "చంద్ర దర్శనం",
			mr: "चंद्र दर्शन",
			ta: "சந்திர தரிசனம்"
		},
		category: "special",
		deity: "Lord Chandra (Soma / Moon God)",
		frequency: "Monthly post-Amavasya Crescent Moon Sighting",
		significance: "Sighting the razor-thin crescent moon on Shukla Pratipada / Dwitiya right after New Moon brings mental tranquility, auspiciousness, cures eye diseases, and invokes Chandra Bhagwan’s blessings.",
		fastingType: "Fasting until Moon Sighting at Dusk",
		rituals: [
			"Waiting at dusk facing western horizon to sight the crescent moon",
			"Offering Arghya of milk, water, white flowers, and unbroken rice (Akshat)",
			"Touching silver coin or pearl to eyes for cooling vision"
		],
		pujaVidhi: "Offer white Chandan to Chandra Dev, recite Chandra Gayatri, take elders’ blessings.",
		mantra: "ॐ क्षीरपुत्राय विद्महे अमृततत्त्वाय धीमहि तन्नश्चन्द्रः प्रचोदयात्॥ ॐ सों सोमाय नमः॥",
		dates2027: [
			{
				date: "2027-01-09",
				day: "Saturday",
				tithiOrOccasion: "Pausha Chandra Darshan",
				timingOrMoonrise: "Dusk: 06:05 PM - 07:15 PM"
			},
			{
				date: "2027-02-07",
				day: "Sunday",
				tithiOrOccasion: "Magha Chandra Darshan",
				timingOrMoonrise: "Dusk: 06:22 PM - 07:30 PM"
			},
			{
				date: "2027-03-09",
				day: "Tuesday",
				tithiOrOccasion: "Phalguna Chandra Darshan",
				timingOrMoonrise: "Dusk: 06:38 PM - 07:48 PM"
			},
			{
				date: "2027-04-07",
				day: "Wednesday",
				tithiOrOccasion: "Chaitra Chandra Darshan (Nav Varsh Chandra)",
				timingOrMoonrise: "Dusk: 06:55 PM - 08:10 PM"
			},
			{
				date: "2027-05-07",
				day: "Friday",
				tithiOrOccasion: "Vaishakha Chandra Darshan",
				timingOrMoonrise: "Dusk: 07:12 PM - 08:25 PM"
			},
			{
				date: "2027-06-05",
				day: "Saturday",
				tithiOrOccasion: "Jyeshtha Chandra Darshan",
				timingOrMoonrise: "Dusk: 07:25 PM - 08:40 PM"
			},
			{
				date: "2027-07-05",
				day: "Monday",
				tithiOrOccasion: "Ashadha Chandra Darshan",
				timingOrMoonrise: "Dusk: 07:28 PM - 08:35 PM"
			},
			{
				date: "2027-08-03",
				day: "Tuesday",
				tithiOrOccasion: "Shravana Chandra Darshan",
				timingOrMoonrise: "Dusk: 07:18 PM - 08:20 PM"
			},
			{
				date: "2027-09-02",
				day: "Thursday",
				tithiOrOccasion: "Bhadrapada Chandra Darshan",
				timingOrMoonrise: "Dusk: 06:55 PM - 07:55 PM"
			},
			{
				date: "2027-10-01",
				day: "Friday",
				tithiOrOccasion: "Ashvina Chandra Darshan (Navratri Moon)",
				timingOrMoonrise: "Dusk: 06:35 PM - 07:35 PM"
			},
			{
				date: "2027-10-31",
				day: "Sunday",
				tithiOrOccasion: "Kartika Chandra Darshan",
				timingOrMoonrise: "Dusk: 06:12 PM - 07:15 PM"
			},
			{
				date: "2027-11-29",
				day: "Monday",
				tithiOrOccasion: "Margashirsha Chandra Darshan",
				timingOrMoonrise: "Dusk: 06:05 PM - 07:10 PM"
			},
			{
				date: "2027-12-29",
				day: "Wednesday",
				tithiOrOccasion: "Pausha Chandra Darshan",
				timingOrMoonrise: "Dusk: 06:15 PM - 07:22 PM"
			}
		]
	},
	{
		id: "mangala-gauri-days",
		name: "Mangala Gauri Days (Goddess Mangala Gauri)",
		nameHi: "मंगला गौरी व्रत (माँ मंगला गौरी)",
		nameRegional: {
			mr: "मंगळागौर व्रत",
			te: "మంగళ గౌరీ వ్రతం",
			hi: "मंगला गौरी"
		},
		category: "special",
		deity: "Goddess Mangala Gauri (Devi Parvati)",
		frequency: "Tuesdays in the holy month of Shravana (Sawan)",
		significance: "Observed by newly married Hindu brides for 5 consecutive years and unmarried women to pray for enduring Saubhagya (marital bliss), healthy progeny, and good fortune.",
		fastingType: "Single salt-free meal at sunset",
		rituals: [
			"Creating Shringar altar with 16 types of flowers, 16 leaves, and 16 glass bangles",
			"Lighting a 16-wick cow ghee lamp",
			"Reciting Mangala Gauri Vrat Katha with female relatives",
			"Traditional Mangalagaur games (Zimma, Fugadi) played by women in Maharashtra"
		],
		pujaVidhi: "Offer 16 laddoos, 16 betel leaves, 16 varieties of grains to Maa Gauri, and give 16 items of Saubhagya daan to mother-in-law or married women.",
		mantra: "सर्वमङ्गलमाङ्गल्ये शिवे सर्वार्थसाधिके। शरण्ये त्र्यम्बके गौरि नारायणि नमोऽस्तु ते॥ ॐ गौर्ये नमः॥",
		dates2027: [
			{
				date: "2027-07-27",
				day: "Tuesday",
				tithiOrOccasion: "First Shravana Mangala Gauri Vrat 2027",
				timingOrMoonrise: "Morning Puja & 16-wick Aarti"
			},
			{
				date: "2027-08-03",
				day: "Tuesday",
				tithiOrOccasion: "Second Shravana Mangala Gauri Vrat 2027",
				timingOrMoonrise: "Shodashopachara Gauri Puja"
			},
			{
				date: "2027-08-10",
				day: "Tuesday",
				tithiOrOccasion: "Third Shravana Mangala Gauri Vrat 2027",
				timingOrMoonrise: "Mangalagaur Jagaran & Stotra"
			},
			{
				date: "2027-08-17",
				day: "Tuesday",
				tithiOrOccasion: "Fourth Shravana Mangala Gauri Vrat 2027 (Udyapan)",
				timingOrMoonrise: "Culmination & Saubhagya Daan"
			}
		]
	},
	{
		id: "ishti-and-anvadhan",
		name: "Ishti and Anvadhan (Vedic Yajna Observances)",
		nameHi: "इष्टि एवं अन्वाधान (वैदिक यज्ञ वेला)",
		nameRegional: {
			te: "ఇష్టి మరియు అన్వాధానం",
			mr: "इष्टी व अन्वाधान"
		},
		category: "special",
		deity: "Lord Agni & Bhagwan Vishnu",
		frequency: "Fortnightly prior to and on Pratipada (New/Full Moon sacrificial rites)",
		significance: "Vedic rituals prescribed for Grihasthas and Sages. Anvadhan is the day of preparing the sacred firewood and taking vows; Ishti is the day of offering the primary Homa and oblations to the fire deity Agni.",
		fastingType: "Havishya (pure boiled grain without spices)",
		rituals: [
			"Lighting the Tretagni or domestic sacred fire (Aupasana)",
			"Offering oblations of ghee and Charu into the fire",
			"Observing Brahmacharya and truthfulness"
		],
		pujaVidhi: "Conducted under Vedic guidance during Shukla Pratipada and Krishna Pratipada at sunrise.",
		mantra: "ॐ अग्नये स्वाहा। इदम् अग्नये न मम। ॐ प्रजापतये स्वाहा। इदं प्रजापतये न मम॥",
		dates2027: [
			{
				date: "2027-01-08",
				day: "Friday",
				tithiOrOccasion: "Pausha Amavasya Anvadhan",
				timingOrMoonrise: "Sunrise Vow"
			},
			{
				date: "2027-01-09",
				day: "Saturday",
				tithiOrOccasion: "Pausha Shukla Ishti",
				timingOrMoonrise: "Homa Ritual"
			},
			{
				date: "2027-01-22",
				day: "Friday",
				tithiOrOccasion: "Pausha Purnima Anvadhan",
				timingOrMoonrise: "Preparation"
			},
			{
				date: "2027-01-23",
				day: "Saturday",
				tithiOrOccasion: "Magha Krishna Ishti",
				timingOrMoonrise: "Full Moon Homa"
			},
			{
				date: "2027-02-06",
				day: "Saturday",
				tithiOrOccasion: "Mauni Amavasya Anvadhan",
				timingOrMoonrise: "Sacred Vows"
			},
			{
				date: "2027-02-07",
				day: "Sunday",
				tithiOrOccasion: "Magha Shukla Ishti",
				timingOrMoonrise: "Morning Yajna"
			},
			{
				date: "2027-08-02",
				day: "Monday",
				tithiOrOccasion: "Shravana Amavasya Anvadhan",
				timingOrMoonrise: "Somvati Anvadhan"
			},
			{
				date: "2027-08-03",
				day: "Tuesday",
				tithiOrOccasion: "Shravana Shukla Ishti",
				timingOrMoonrise: "Shravana Yajna"
			}
		]
	},
	{
		id: "iskcon-ekadashi",
		name: "ISKCON Ekadashi (Goddess Ekadashi)",
		nameHi: "इस्कॉन एकादशी (गौड़ीय वैष्णव नियम)",
		nameRegional: {
			te: "ఇస్కాన్ ఏకాదశి",
			bn: "ইস্কন একাদশী"
		},
		category: "ekadashi",
		deity: "Lord Sri Krishna & Sri Chaitanya Mahaprabhu",
		frequency: "Twice Monthly (Shuddha Ekadashi calculation)",
		significance: "ISKCON (Gaudiya Vaishnava) observes Ekadashi strictly calculated via Arunodaya Vedha. If Dashami tithi touches the pre-dawn Arunodaya period (96 mins before sunrise), the fast is observed on the next day (Mahadvadashi / Shuddha Ekadashi) to protect spiritual purity.",
		fastingType: "Nirjala or Anukalpa (strictly no grains, beans, mustard, or asafoetida)",
		rituals: [
			"Chanting 25 or more rounds of Hare Krishna Mahamantra",
			"Reading Srimad Bhagavatam and Bhagavad Gita",
			"No consumption of rice, wheat, dal, beans, corn, sesame, or mustard oil",
			"Breaking fast with Charanamrit and fruits during exact Parana window"
		],
		pujaVidhi: "Offer Tulsi leaves to Radha-Krishna deities, avoid sleeping during the day, perform Mangala Aarti at 04:30 AM.",
		mantra: "हरे कृष्ण हरे कृष्ण कृष्ण कृष्ण हरे हरे। हरे राम हरे राम राम राम हरे हरे॥",
		dates2027: [
			{
				date: "2027-01-18",
				day: "Monday",
				tithiOrOccasion: "Putrada Ekadashi (ISKCON Fast)",
				timingOrMoonrise: "Parana: Jan 19, 07:15 AM - 09:22 AM"
			},
			{
				date: "2027-02-02",
				day: "Tuesday",
				tithiOrOccasion: "Shattila Ekadashi (ISKCON Fast)",
				timingOrMoonrise: "Parana: Feb 03, 07:09 AM - 09:18 AM"
			},
			{
				date: "2027-02-17",
				day: "Wednesday",
				tithiOrOccasion: "Bhaimi Ekadashi (Jaya / Varaha Dwadashi)",
				timingOrMoonrise: "Parana: Feb 18, 07:01 AM - 09:12 AM"
			},
			{
				date: "2027-03-04",
				day: "Thursday",
				tithiOrOccasion: "Vijaya Ekadashi (ISKCON Fast)",
				timingOrMoonrise: "Parana: Mar 05, 06:48 AM - 09:04 AM"
			},
			{
				date: "2027-06-15",
				day: "Tuesday",
				tithiOrOccasion: "Pandava Nirjala Ekadashi (Total Fast)",
				timingOrMoonrise: "Parana: Jun 16, 05:23 AM - 08:11 AM"
			},
			{
				date: "2027-08-13",
				day: "Friday",
				tithiOrOccasion: "Pavitropana Ekadashi (Jhulan Yatra)",
				timingOrMoonrise: "Parana: Aug 14, 05:50 AM - 08:45 AM"
			},
			{
				date: "2027-11-10",
				day: "Wednesday",
				tithiOrOccasion: "Prabodhini Ekadashi (Bhishma Panchaka Begins)",
				timingOrMoonrise: "Parana: Nov 11, 06:42 AM - 08:51 AM"
			},
			{
				date: "2027-12-09",
				day: "Thursday",
				tithiOrOccasion: "Mokshada Ekadashi (Gita Jayanti)",
				timingOrMoonrise: "Parana: Dec 10, 07:04 AM - 09:12 AM"
			}
		]
	},
	{
		id: "masik-krishna-janmashtami",
		name: "Masik Krishna Janmashtami (Lord Krishna)",
		nameHi: "मासिक कृष्ण जन्माष्टमी (भगवान श्री कृष्ण)",
		nameRegional: {
			te: "మాస కృష్ణాష్టమి",
			mr: "मासिक श्रीकृष्ण जयंती"
		},
		category: "special",
		deity: "Bhagwan Shri Krishna",
		frequency: "Monthly Krishna Ashtami (8th Day of Dark Fortnight)",
		significance: "Commemorates the divine midnight appearance of Lord Krishna in Mathura. Brings pure devotion, destroys depression, blesses issueless couples with noble children (Santan Gopal), and dissolves all material anxieties.",
		fastingType: "Phalahar until Midnight (Nishita Kaal) Abhishek",
		rituals: [
			"Midnight Panchamrit Abhishek of Laddu Gopal idol in conch shell",
			"Swinging Bal Gopal in a decorated cradle (Jhula)",
			"Offering Makhan (fresh white butter) mixed with Mishri and Tulsi",
			"Reciting Santan Gopal Stotram and Madhurashtakam"
		],
		pujaVidhi: "Decorate home temple with peacock feathers, apply chandan to Gopal idol, perform midnight Aarti, and break fast with Makhan-Mishri prasad.",
		mantra: "ॐ नमो भगवते वासुदेवाय। कृष्णाय वासुदेवाय हरये परमात्मने। प्रणतक्लेशनाशाय गोविन्दाय नमो नमः॥",
		dates2027: [
			{
				date: "2027-01-30",
				day: "Saturday",
				tithiOrOccasion: "Pausha Masik Krishna Janmashtami",
				timingOrMoonrise: "Midnight: 12:02 AM"
			},
			{
				date: "2027-02-28",
				day: "Sunday",
				tithiOrOccasion: "Magha Masik Krishna Janmashtami",
				timingOrMoonrise: "Midnight: 12:06 AM"
			},
			{
				date: "2027-03-30",
				day: "Tuesday",
				tithiOrOccasion: "Phalguna Masik Krishna Janmashtami",
				timingOrMoonrise: "Midnight: 12:03 AM"
			},
			{
				date: "2027-04-29",
				day: "Thursday",
				tithiOrOccasion: "Chaitra Masik Krishna Janmashtami",
				timingOrMoonrise: "Midnight: 11:58 PM"
			},
			{
				date: "2027-05-28",
				day: "Friday",
				tithiOrOccasion: "Vaishakha Masik Krishna Janmashtami",
				timingOrMoonrise: "Midnight: 11:54 PM"
			},
			{
				date: "2027-06-27",
				day: "Sunday",
				tithiOrOccasion: "Jyeshtha Masik Krishna Janmashtami",
				timingOrMoonrise: "Midnight: 11:55 PM"
			},
			{
				date: "2027-07-26",
				day: "Monday",
				tithiOrOccasion: "Ashadha Masik Krishna Janmashtami",
				timingOrMoonrise: "Midnight: 11:58 PM"
			},
			{
				date: "2027-08-25",
				day: "Wednesday",
				tithiOrOccasion: "SHRI KRISHNA JANMASHTAMI 2027 (Supreme Appearance Day)",
				timingOrMoonrise: "Nishita Kaal: 11:58 PM - 12:45 AM (Rohini Nakshatra)"
			},
			{
				date: "2027-09-23",
				day: "Thursday",
				tithiOrOccasion: "Bhadrapada Masik Krishna Janmashtami",
				timingOrMoonrise: "Midnight: 11:52 PM"
			},
			{
				date: "2027-10-23",
				day: "Saturday",
				tithiOrOccasion: "Ashvina Masik Krishna Janmashtami",
				timingOrMoonrise: "Midnight: 11:46 PM"
			},
			{
				date: "2027-11-21",
				day: "Sunday",
				tithiOrOccasion: "Kartika Masik Krishna Janmashtami",
				timingOrMoonrise: "Midnight: 11:47 PM"
			},
			{
				date: "2027-12-21",
				day: "Tuesday",
				tithiOrOccasion: "Margashirsha Masik Krishna Janmashtami",
				timingOrMoonrise: "Midnight: 11:53 PM"
			}
		]
	},
	{
		id: "dashavatara-vrat",
		name: "Dashavatara Vrat (Lord Vishnu 10 Incarnations)",
		nameHi: "दशावतार व्रत (भगवान श्री विष्णु के १० पावन अवतार)",
		nameRegional: {
			te: "దశావతార వ్రతం",
			mr: "दशावतार जयंती"
		},
		category: "special",
		deity: "Bhagwan Maha Vishnu (10 Avatars)",
		frequency: "Celebrated on specific tithis across the year",
		significance: "Honors the 10 cosmic descents of Lord Vishnu for cosmic balance: Matsya (Fish), Kurma (Tortoise), Varaha (Boar), Narasimha (Man-Lion), Vamana (Dwarf), Parashurama (Warrior Sage), Rama (Ideal King), Krishna/Balarama, Buddha, and Kalki (Future Destroyer of Ignorance).",
		fastingType: "Phalahar on respective Jayanti days",
		rituals: [
			"Worship of specific Avatara with yellow flowers and Tulsi Dal",
			"Reading from Srimad Bhagavata Purana relevant cantos",
			"Reciting Jayadeva Goswami’s Gita Govinda Dashavatara Stotra: \"Pralaya Payodhi Jale Dhritavanasi Vedam...\""
		],
		pujaVidhi: "Perform panchamrit abhishek, chant Dashavatara stotram, and distribute sattvic prasadam.",
		mantra: "मत्स्यः कूर्मो वराहश्च नारसिंहश्च वामनः। रामो रामश्च कृष्णश्च बुद्धः कल्किश्च ते दश॥",
		dates2027: [
			{
				date: "2027-02-18",
				day: "Thursday",
				tithiOrOccasion: "Varaha Jayanti (Magha Shukla Dwadashi)",
				timingOrMoonrise: "Morning Puja"
			},
			{
				date: "2027-04-16",
				day: "Friday",
				tithiOrOccasion: "RAMA NAVAMI (Lord Rama Appearance Day)",
				timingOrMoonrise: "Madhyahna: 11:15 AM - 01:30 PM"
			},
			{
				date: "2027-05-09",
				day: "Sunday",
				tithiOrOccasion: "Parashurama Jayanti (Akshaya Tritiya)",
				timingOrMoonrise: "Pradosh Kaal"
			},
			{
				date: "2027-05-19",
				day: "Wednesday",
				tithiOrOccasion: "Narasimha Jayanti (Vaishakha Shukla Chaturdashi)",
				timingOrMoonrise: "Sunset Sayan Sandhya"
			},
			{
				date: "2027-05-20",
				day: "Thursday",
				tithiOrOccasion: "Kurma Jayanti (Vaishakha Purnima)",
				timingOrMoonrise: "Full Moon"
			},
			{
				date: "2027-08-25",
				day: "Wednesday",
				tithiOrOccasion: "KRISHNA JANMASHTAMI & Balarama Jayanti",
				timingOrMoonrise: "Midnight & Midday"
			},
			{
				date: "2027-09-12",
				day: "Sunday",
				tithiOrOccasion: "Vamana Jayanti (Bhadrapada Shukla Dwadashi)",
				timingOrMoonrise: "Madhyahna Puja"
			},
			{
				date: "2027-11-13",
				day: "Saturday",
				tithiOrOccasion: "Matsya Jayanti (Kartika Purnima)",
				timingOrMoonrise: "Morning Snana"
			}
		]
	},
	{
		id: "purushottam-maas",
		name: "Purushottam Maas / Adhik Maas (Lord Vishnu on Garuda)",
		nameHi: "पुरुषोत्तम मास / अधिक मास (भगवान विष्णु)",
		nameRegional: {
			gu: "પુરુષોત્તમ માસ",
			mr: "अधिक मास / धोंड्याचा महिना",
			te: "అధిక మాసం"
		},
		category: "special",
		deity: "Lord Vishnu on Garuda (Bhagwan Purushottama)",
		frequency: "Intercalary Lunar Month occurring roughly every 32.5 months",
		significance: "Adhik Maas was blessed by Lord Vishnu to bear His own supreme name, Purushottama. Every charitable act, Japa, and fast in this month yields infinite (Akshaya) merit. Ideal for reading the Purushottama Mahatmya and gifting 33 Malpua / sweets.",
		fastingType: "Ekabhukta / Ayachita / Complete satvik eating",
		rituals: [
			"Daily morning bath and offering Arghya to Lord Vishnu",
			"Continuous chanting of the Vishnu Sahasranama Stotram",
			"Donating bronze plates filled with 33 Malpuas / sweet breads to worthy Brahmins",
			"Abstaining from all Sakama karmas (weddings, house entry) to focus entirely on devotion"
		],
		pujaVidhi: "Install Shaligram or idol of Lord Vishnu with Lakshmi, light cow-ghee lamp, read daily chapter of Purushottama Mahatmya.",
		mantra: "गोवर्धनधरं वन्दे गोपालं गोपरूपिणम्। गोकुलोत्सवमीशानं गोविन्दं गोपिकाप्रियम्॥ ॐ नमो भगवते वासुदेवाय॥",
		dates2027: [{
			date: "2027-01-01",
			day: "Friday",
			tithiOrOccasion: "Shastric Adhik Maas Principle & Calculations",
			timingOrMoonrise: "Next Adhik Maas cycle follows in cosmic order"
		}]
	},
	{
		id: "chaturmasa",
		name: "Chaturmasa (Lord Vishnu 4 Months Yogic Sleep)",
		nameHi: "चातुर्मास व्रत (भगवान श्री विष्णु की योगनिद्रा)",
		nameRegional: {
			mr: "चातुर्मास व्रत",
			te: "చాతుర్మాస్యం",
			gu: "ચાતુર્માસ"
		},
		category: "special",
		deity: "Lord Vishnu & Mata Lakshmi",
		frequency: "Annual 4 Holy Months (Ashadha Shukla Ekadashi to Kartika Shukla Ekadashi)",
		significance: "Lord Vishnu enters yoga-nidra on Shesha Naga in Ksheera Sagara. Devotees take vows of physical penance, Satvik lifestyle, and scriptural study. Prescribes four specific dietary abstinences to align with digestive fire (Jatharagni) during monsoon.",
		fastingType: "Dietary Abstinence per Month:",
		rituals: [
			"1st Month (Shravana): Abstain from leafy vegetables (Shaaka Tyaga)",
			"2nd Month (Bhadrapada): Abstain from curd / yogurt (Dadhi Tyaga)",
			"3rd Month (Ashvina): Abstain from milk (Dugdha Tyaga)",
			"4th Month (Kartika): Abstain from split pulses / lentils and mustard (Dwidala Tyaga)"
		],
		pujaVidhi: "Begin on Devshayani Ekadashi by taking Sankalpa before Lord Vishnu with water and flowers; complete on Devutthana Ekadashi with Tulsi Vivah.",
		mantra: "सुप्ते त्वयि जगन्नाथ जगत् सुप्तं भवेदिदम्। विबुद्धे त्वयि बुद्धं च प्रसन्नो मे भवाच्युत॥",
		dates2027: [
			{
				date: "2027-07-15",
				day: "Thursday",
				tithiOrOccasion: "CHATURMASA BEGINS (Devshayani / Ashadhi Ekadashi)",
				timingOrMoonrise: "Taking 4-month spiritual vows"
			},
			{
				date: "2027-08-17",
				day: "Tuesday",
				tithiOrOccasion: "Second Month of Chaturmas Begins (Bhadrapada)",
				timingOrMoonrise: "Dadhi (Curd) Abstinence Begins"
			},
			{
				date: "2027-09-15",
				day: "Wednesday",
				tithiOrOccasion: "Third Month of Chaturmas Begins (Ashvina)",
				timingOrMoonrise: "Dugdha (Milk) Abstinence Begins"
			},
			{
				date: "2027-10-15",
				day: "Friday",
				tithiOrOccasion: "Fourth Month of Chaturmas Begins (Kartika)",
				timingOrMoonrise: "Dwidala (Lentil) Abstinence Begins"
			},
			{
				date: "2027-11-10",
				day: "Wednesday",
				tithiOrOccasion: "CHATURMASA CONCLUDES (Devutthana Ekadashi / Tulsi Vivah)",
				timingOrMoonrise: "Lord Vishnu awakens from Yogic Sleep"
			}
		]
	},
	{
		id: "ashoka-ashtami",
		name: "Ashoka Ashtami (Hanuman Ji Giving Mudrika to Sita Mata)",
		nameHi: "अशोक अष्टमी (हनुमान जी द्वारा सीता माता को मुद्रिका समर्पण)",
		nameRegional: {
			or: "ଅଶୋକାଷ୍ଟମୀ (ରୁକୁଣା ରଥଯାତ୍ରା)",
			bn: "অশোক অষ্টমী"
		},
		category: "special",
		deity: "Lord Hanuman, Sita Mata & Lord Shiva",
		frequency: "Annual (Chaitra Shukla Ashtami)",
		significance: "Commemorates the poignant moment in the Ramayana when Lord Hanuman reached Lanka, climbed the Ashoka tree, dropped Lord Rama’s signet ring (Mudrika) into Sita Mata’s lap, and destroyed her immense sorrow (Ashoka = without sorrow). Consuming eight buds of the Ashoka tree with water dispels all grief. Celebrated as the grand Rukuna Ratha Yatra in Odisha.",
		fastingType: "Fasting and consuming 8 Ashoka flower buds",
		rituals: [
			"Consuming 8 unopened buds of Ashoka tree (Saraca asoca) chanting the sacred mantra",
			"Worship of Lord Hanuman with Sindoor and Jasmine oil",
			"Offering prayers to Sita Mata under an Ashoka tree",
			"Pulling Lord Lingaraj’s chariot in Bhubaneswar, Odisha"
		],
		pujaVidhi: "Offer flowers to Lord Rama and Hanuman Ji, recite Sundarkand, and consume 8 Ashoka buds with water for grief-free living.",
		mantra: "त्वामशोक हराभीष्टं मधुमाससमुद्भवम्। पिबामि शोकसंतप्तो मामशोकं सदा कुरु॥",
		dates2027: [{
			date: "2027-04-14",
			day: "Wednesday",
			tithiOrOccasion: "Ashoka Ashtami (Chaitra Shukla Ashtami)",
			timingOrMoonrise: "Morning Snana & Ashoka Bud Ritual"
		}]
	},
	{
		id: "asha-dashami-vrat",
		name: "Asha Dashami Vrat (Asha Dashami)",
		nameHi: "आशा दशमी व्रत (दिशाओं की अधिष्ठात्री देवियां)",
		nameRegional: {
			hi: "आशा दशमी",
			mr: "आशा दशमी"
		},
		category: "special",
		deity: "Ten Guardian Goddesses of Directions (Dashadisha Devatas)",
		frequency: "Annual (Ashadha Shukla Dashami)",
		significance: "Dedicated to fulfilling all righteous desires and aspirations (Asha). Devotees worship the deities of all 10 cardinal and intercardinal directions, ensuring that no enterprise meets with blockage or misfortune.",
		fastingType: "Ekabhukta / Phalahar",
		rituals: [
			"Drawing symbols of the 10 directions with turmeric and rice paste",
			"Offering ten lamps, ten varieties of seasonal fruits, and fragrance",
			"Praying for fulfillment of personal ambitions and removal of directional hurdles"
		],
		pujaVidhi: "Light lamps facing North, South, East, West, NE, SE, SW, NW, Zenith, and Nadir. Chant Dashadisha Stuti.",
		mantra: "आशासु मे यशो देहि दिशासु विजयं तथा। सर्वाः कामाः समेधन्तां प्रसीदन्तु दिशः सदा॥",
		dates2027: [{
			date: "2027-07-14",
			day: "Wednesday",
			tithiOrOccasion: "Asha Dashami (Ashadha Shukla Dashami)",
			timingOrMoonrise: "Morning to Midday"
		}]
	},
	{
		id: "durva-ashtami-vrat",
		name: "Durva Ashtami Vrat (Durva Ashtami)",
		nameHi: "दूर्वा अष्टमी व्रत (भगवान शिव व गणेश)",
		nameRegional: {
			bn: "দুর্বা অষ্টমী",
			mr: "दुर्वाष्टमी"
		},
		category: "special",
		deity: "Lord Shiva, Ganesha & Sacred Durva Grass",
		frequency: "Annual (Bhadrapada Shukla Ashtami)",
		significance: "Worship of the immortal sacred Durva grass (Cynodon dactylon) which originated from the nectar drops of Samudra Manthan. Ensures enduring progeny, multi-generational prosperity, and peace of mind.",
		fastingType: "Phalahar without cutting any green grass",
		rituals: [
			"Plucking fresh Durva grass with right hand without nails",
			"Offering knots of 21 Durva blades to Lord Shiva and Lord Ganesha with raw milk and flowers",
			"Refraining from cutting grass, ploughing soil, or weeding plants on this day"
		],
		pujaVidhi: "Bathe during sunrise, offer 21 pairs of Durva blades to Lord Shiva and Ganesha chanting the Durva prayer.",
		mantra: "त्वं दूर्वेऽमृतजन्मासि वन्दितासि सुरासुरैः। सौभाग्यं सन्ततिं देहि सर्वकार्यकरी भव॥",
		dates2027: [{
			date: "2027-09-08",
			day: "Wednesday",
			tithiOrOccasion: "Durva Ashtami (Bhadrapada Shukla Ashtami)",
			timingOrMoonrise: "Morning Sunrise Puja"
		}]
	},
	{
		id: "jivitputrika-vrat",
		name: "Jivitputrika Vrat / Jitiya Vrat",
		nameHi: "जीवित्पुत्रिका व्रत (जिउतिया व्रत)",
		nameRegional: {
			hi: "जिउतिया व्रत",
			bho: "जीवतिया"
		},
		category: "special",
		deity: "Bhagwan Jimutavahana & Chil-Siyarin",
		frequency: "Annual (Ashvina Krishna Ashtami)",
		significance: "An uncompromising 24-hour Nirjala (waterless) fast observed by mothers in Bihar, Jharkhand, Eastern UP, and Nepal for the absolute safety, long life, and prosperity of their children.",
		fastingType: "Strict Nirjala (No food or water for 24+ hours)",
		rituals: [
			"Day 1 (Nahay Khay): Eating satvik gourd curry and Jhor-Bhat; Othgan pre-dawn meal",
			"Day 2 (Khar Jitiya): 24-hour waterless fast with clay idols of Chil (Eagle) and Siyar (Jackal)",
			"Listening to Jimutavahana Katha and wearing the red-yellow sacred Jitiya thread",
			"Day 3 (Parana): Breaking fast next morning after offering Arghya with Noni saag and Madua roti"
		],
		pujaVidhi: "Erect small pond replica near courtyard, place Jimutavahana image with mustard paste and vermilion, recite Katha.",
		mantra: "जीमूतवाहन पादौ प्रणम्य शिरसा मुदा। पुत्रायुष्यमवाप्नोति सर्वकल्याणकारकम्॥",
		dates2027: [
			{
				date: "2027-09-22",
				day: "Wednesday",
				tithiOrOccasion: "Nahay Khay (Purification Feast)",
				timingOrMoonrise: "Day 1 of Jitiya"
			},
			{
				date: "2027-09-23",
				day: "Thursday",
				tithiOrOccasion: "JIVITPUTRIKA VRAT (Main 24-Hour Nirjala Fast)",
				timingOrMoonrise: "Full Day & Night Waterless Vigil"
			},
			{
				date: "2027-09-24",
				day: "Friday",
				tithiOrOccasion: "Jitiya Parana (Breaking Fast)",
				timingOrMoonrise: "Morning post sunrise"
			}
		]
	},
	{
		id: "shitala-saptami",
		name: "Shitala Saptami / Basoda (Goddess Shitala)",
		nameHi: "शीतला सप्तमी / बसोड़ा (माँ शीतला)",
		nameRegional: {
			gu: "શીતળા સાતમ",
			rj: "बास्योड़ा",
			mr: "शीतला सप्तमी"
		},
		category: "special",
		deity: "Goddess Shitala (Rider on Donkey with Broom and Pot)",
		frequency: "Annual (Chaitra Krishna Saptami & Ashtami)",
		significance: "Devoted to Mata Shitala, the deity of cool health and immunity against pox, fevers, and heat-borne illnesses. No fire is lit in the kitchen on this day; the family consumes only cold, stale food (Basoda) prepared the prior evening.",
		fastingType: "Eating cold food cooked one day prior (No cooking fire allowed)",
		rituals: [
			"Cooking food (Kadhi, Meethi Bajra Roti, Puri, Pua, Gulgule) on Shashthi night",
			"Extinguishing the kitchen stove; no matchstick or gas stove is ignited all day",
			"Worshipping Goddess Shitala with cold water, curd, and stale cooked food",
			"Touching the holy water of Shitala temple to eyes and limbs for healing heat disorders"
		],
		pujaVidhi: "Offer water, curd, and stale bajra bread to Mata Shitala idol, apply haldi and kumkum, read Shitala Vrat Katha.",
		mantra: "वन्देऽहं शीतलां देवीं रासभस्थां दिगम्बराम्। मार्जनीकलशोपेतां शूर्पालङ्कृतमस्तकाम्॥",
		dates2027: [{
			date: "2027-03-29",
			day: "Monday",
			tithiOrOccasion: "Shitala Saptami (Chaitra Krishna Saptami)",
			timingOrMoonrise: "Basoda Cold Food Offering"
		}, {
			date: "2027-03-30",
			day: "Tuesday",
			tithiOrOccasion: "Shitala Ashtami (Basoda Grand Puja)",
			timingOrMoonrise: "Morning Cooling Puja"
		}]
	}
];
SPECIAL_DEITY_VRATS[0], SPECIAL_DEITY_VRATS[1], SPECIAL_DEITY_VRATS[2], SPECIAL_DEITY_VRATS[3], SPECIAL_DEITY_VRATS[4], SPECIAL_DEITY_VRATS[5], SPECIAL_DEITY_VRATS[6], SPECIAL_DEITY_VRATS[7], SPECIAL_DEITY_VRATS[8], SPECIAL_DEITY_VRATS[9], SPECIAL_DEITY_VRATS[10], SPECIAL_DEITY_VRATS[11], SPECIAL_DEITY_VRATS[12], SPECIAL_DEITY_VRATS[13], SPECIAL_DEITY_VRATS[14], SPECIAL_DEITY_VRATS[15], SPECIAL_DEITY_VRATS[16], SPECIAL_DEITY_VRATS[17], SPECIAL_DEITY_VRATS[18];
export { CITIES as $, LOCALIZED_RASHI_NAMES as A, getPakshaLocalized as B, getRegionalTithiDisplay as C, getLocalizedHoroscope as D, getVratsForMonth as E, getChoghadiyaSlotName as F, BABY_NAMES_DATA as G, getWeekdayLocalized as H, getChoghadiyaSlotNature as I, FESTIVALS_2027 as J, BANK_HOLIDAYS_2027 as K, getChoghadiyaSlotRuler as L, SUPPORTED_LANGUAGES as M, UI_TRANSLATIONS as N, getLocalizedRashiPrediction as O, getChoghadiyaSlotDesc as P, RASHIFAL_DATA as Q, getCityLocalizedName as R, getRegionalDigits as S, MONTHLY_VRATS_2027 as T, AMAVASYA_2027 as U, getUIText as V, ARTICLES_DATA as W, MUHURATS_2027 as X, HOLIDAYS_2027 as Y, PURNIMA_2027 as Z, getMuhuratRules as _, SANKASHTI_CHATURTHI as a, REGIONAL_MONTH_MAPPINGS as b, SPECIAL_DEITY_VRATS as c, getFestivalShubhMuhurat as d, getPanchangForDate as et, getFestivalSummary as f, getMuhuratDescription as g, getLocalizedTithiName as h, PRADOSHAM_DATES as i, REGIONAL_CALENDARS_INFO as j, FAMOUS_TEMPLES as k, VINAYAKA_CHATURTHI as l, getLocalizedTimeWindow as m, DWADASHI_MAHADWADASHI as n, SATYANARAYANA_PURNIMA_VRAT as o, getLocalizedNakshatraName as p, EKADASHI_2027 as q, NAVAGRAHA_WEEKDAYS_FASTING as r, SHIVA_VRAT_CALENDAR as s, DEITIES_WEEKDAYS_FASTING as t, getFestivalName as u, getMuhuratSubtitle as v, normalizeRegionKey as w, REGIONAL_WEEKDAYS as x, getMuhuratTitle as y, getLocaleCode as z };
