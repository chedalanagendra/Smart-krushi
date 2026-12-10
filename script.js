const $ = (id) => document.getElementById(id);
const translations = {
  en: {
    workspace:"WORKSPACE",overview:"Overview",weather:"Weather",marketPrices:"Current market prices",crop:"Crop advisor",soil:"Soil health",aiPlannerNav:"AI Season Planner",profit:"Profit calculator",pests:"AI Pest Analyzer",schemes:"Govt. schemes",
    grow:"Grow with confidence",growText:"Small steps today can build a healthier harvest tomorrow.",farmWorkspace:"YOUR FARM WORKSPACE",goodDay:"Good day, farmer",welcomeText:"Make informed decisions with simple tools for your farm.",seasonReady:"A BETTER WAY TO FARM",heroTitle:"Plan well. Grow more.<br>Harvest with confidence.",heroText:"Bring weather, crop planning and farm calculations together in one place.",exploreTools:"Explore farm tools",weatherStatus:"Weather status",cropPlanning:"Crop planning",planAhead:"Plan ahead",cropPlanningSub:"Find crops for your conditions",soilCheck:"Soil check",testYourSoil:"Test your soil",soilSub:"Understand pH and nutrients",farmEconomics:"Farm economics",knowYourNumbers:"Know your numbers",profitSub:"Estimate cost and returns",quickAccess:"QUICK ACCESS",farmTools:"Your farm tools",toolsNote:"Practical tools, all in one place",weatherForecast:"Weather forecast",weatherCardText:"Check local conditions",cropAdvisor:"Crop advisor",cropCardText:"Explore suitable crops",soilCalculator:"Soil health check",soilCardText:"Review soil readings",profitEstimator:"Profit estimator",profitCardText:"Estimate your farm returns",localConditions:"LOCAL CONDITIONS",weatherDashboard:"Weather dashboard",liveData:"LIVE DATA",getWeather:"Get weather",humidity:"Humidity",wind:"Wind",rain:"Rain",weatherNote:"Forecasts are guidance only. Check local advisories before farm operations.",planningAssistant:"PLANNING ASSISTANT",cropRecommendation:"Crop recommendation",cropIntro:"Choose your conditions to see crops that may be worth exploring.",soilType:"Soil type",waterAvailability:"Water availability",season:"Season",findCrops:"Find crop ideas",cropResultHint:"Your crop ideas will appear here.",cropDisclaimer:"Indicative ideas only. Confirm local suitability, seed variety and sowing window with a KVK or agriculture officer.",soilInsights:"SOIL INSIGHTS · SHC GUIDE",soilHealthCalculator:"Official Soil Health Portal",soilIntro:"Visit the official Soil Health Portal to access Soil Health Card services and soil testing information.",soilEcLabel:"EC (dS/m)",soilOcLabel:"Organic Carbon (%)",soilMicroToggle:"Optional: Secondary & Micro-nutrients (S, Zn, Fe, Cu, Mn, B)",analyzeSoil:"Calculate soil health & fertilizer",soilHint:"Your soil summary will appear here.",soilPortalNote:"Official Government of India Soil Health Card services",openShcPortal:"Open Official Soil Health Portal",findNearbySoilLabs:"Find nearby soil testing centres",soilDisclaimer:"Indicative educational ranges modeled on Soil Health Card parameters. Nutrient categories vary by soil, crop, and lab method—follow your official Soil Health Card or KVK recommendation.",farmEconomicsLabel:"FARM ECONOMICS",profitCalculator:"Profit calculator",profitIntro:"Estimate a crop's income after your listed expenses.",landArea:"Land area (acres)",yieldPerAcre:"Yield per acre (kg)",pricePerKg:"Selling price (₹/kg)",totalCosts:"Total costs (₹)",calculateProfit:"Calculate estimate",estimatedRevenue:"Estimated revenue",estimatedProfit:"Estimated net result",profitDisclaimer:"An estimate, not a price guarantee. Excludes costs you have not entered and market fluctuations.",seasonPlanner:"AI SEASON PLANNER",aiSeasonPlanner:"AI Farming Season Planner",aiPlannerIntro:"AI guide on what to do in farming across the full crop cycle, plus daily advice in Telugu.",selectCrop:"Crop",generatePlan:"Get AI Plan",aiPlannerDisclaimer:"AI guidance provides general seasonal schedules. Adjust sowing, fertilizer and irrigation with your local KVK or agriculture officer.",plantProtection:"AI PLANT PROTECTION · DIAGNOSTICS",pestGuide:"AI Pest & Disease Analyzer",pestIntro:"Upload a leaf photo for visual scan or select your crop and observed symptom for instant AI-guided pest & disease diagnosis.",observedSymptom:"Observed symptom",analyzeSymptomsBtn:"Analyze Crop & Symptoms",takePhotoLabel:"📷 Take leaf photo",uploadGalleryLabel:"🖼 Upload from gallery",removePhotoLabel:"Remove photo",viewGuidance:"View guidance",pestHint:"Upload a leaf photo or choose a symptom above to run the AI Pest & Disease Analyzer.",pestDisclaimer:"AI analyzer results are indicative guidance, not confirmed lab diagnoses. Verify with a local KVK or agriculture officer before applying treatments.",supportForFarmers:"SUPPORT FOR FARMERS",governmentSchemes:"Government schemes & resources",schemeKisan:"Official information and beneficiary services for eligible farmer families.",schemeInsurance:"Crop insurance information, notifications and farmer services.",schemeSoil:"Learn about soil testing and soil health card services.",schemeDisclaimer:"Eligibility, benefits and application windows can change. Verify details on the official portal or with your agriculture department.",footerText:"Built to make farm information easier to explore.",backTop:"Back to top ↑",farmerAccount:"FARMER ACCOUNT",farmerAccountTitle:"Farmer account",accountSignInHint:"Sign in to save your profile",marketIntro:"Compare reported mandi wholesale prices by state and crop. Prices are daily reports in rupees per quintal, so check the report date before making a sale decision.",marketEmptyHint:"Choose a state and commodity to load prices.",symOptAuto:"Auto-detect from photo / General check",symOptSpots:"Brown / black spots or lesions on leaves",symOptYellowing:"Yellowing between veins or pale leaves",symOptCurl:"Curled, puckered leaves or tiny insects",symOptHoles:"Chewed holes, ragged edges, or caterpillars",symOptPowdery:"White powdery coating or fuzzy mold",symOptWilt:"Sudden wilting, stem rot, or base browning",chipSpots:"🍂 Leaf spots",chipYellowing:"💛 Yellowing",chipCurl:"🌀 Leaf curl / aphids",chipHoles:"🐛 Caterpillars / holes",chipPowdery:"❄️ Powdery mildew",chipWilt:"🥀 Wilting / rot",selectedLeafPhoto:"Selected leaf photo",visualScanHint:"Visual foliage scan completed. You can refine crop or symptom above.",schemeKusum:"Information on solar pumps and solarisation support for agricultural power needs.",schemeEnam:"Explore the electronic national market platform for agricultural commodities and participating mandis.",schemeInfra:"Financing information for eligible post-harvest infrastructure and community farming asset projects.",schemeNatural:"Learn about government support and training resources for natural farming practices.",officialWebsite:"Official website ↗",brandTagline:"RYTHUMITRA · YOUR FARMING FRIEND",weatherPlaceholder:"Enter village or city (e.g. Visakhapatnam)",marketEyebrow:"AGMARKNET · రైతు మార్కెట్ సమాచారం",marketStateLabel:"State / రాష్ట్రం",marketCommodityLabel:"Commodity / పంట",marketSearchBtn:"Get prices / ధరలు చూడండి",thMarket:"Market / మార్కెట్",thDistrict:"District / జిల్లా",thVariety:"Variety / రకం",thMin:"Min / కనిష్ఠం",thModal:"Modal / మధ్యస్థం",thMax:"Max / గరిష్ఠం",thDate:"Date / తేదీ",marketSourceNote:"Source: <a href=\"https://data.gov.in/resource/current-daily-price-various-commodities-various-markets-mandi\" target=\"_blank\" rel=\"noopener\">Government of India Open Data (AGMARKNET)</a>, accessed through a public API mirror. Prices are mandi-reported daily wholesale rates, not guaranteed farm-gate offers.",cropRice:"Rice (Paddy)",cropWheat:"Wheat",cropMaize:"Maize",cropCotton:"Cotton",cropGroundnut:"Groundnut",cropVeg:"Vegetables / Chilli",cropPulses:"Pulses",soilPhLabel:"pH (0–14)",soilNLabel:"Nitrogen (kg/ha)",soilPLabel:"Phosphorus (kg/ha)",soilKLabel:"Potassium (kg/ha)",seasonKharif:"Kharif (Monsoon)",seasonRabi:"Rabi (Winter)",seasonZaid:"Zaid (Mar–Jun)",schemeTitleKisan:"PM-KISAN",schemeTitleFasal:"PM Fasal Bima Yojana",schemeTitleShc:"Soil Health Card",schemeTitleKusum:"PM-KUSUM",schemeTitleEnam:"e-NAM",schemeTitleInfra:"Agriculture Infrastructure Fund",schemeTitleNatural:"National Mission on Natural Farming",phName:"Your name",phMobile:"10-digit mobile number",phPassword:"At least 4 characters",welcomeBack:"Welcome back",authIntro:"Create a local demo profile or sign in on this device.",login:"Login",register:"Register",fullName:"Full name",mobileNumber:"Mobile number",password:"Password",logout:"Log out",authWarning:"Demo only: profile details are stored in this browser. Do not use a real password or sensitive personal information. This is not secure production authentication."
  },
  te: {
    workspace:"పని ప్రదేశం",overview:"సారాంశం",weather:"వాతావరణం",marketPrices:"మార్కెట్ ధరలు",crop:"పంట సలహా",soil:"నేల ఆరోగ్యం",aiPlannerNav:"AI సీజన్ ప్లానర్",profit:"లాభాల లెక్క",pests:"AI చీడపీడల విశ్లేషణ",schemes:"ప్రభుత్వ పథకాలు",
    grow:"ధైర్యంగా సాగు చేయండి",growText:"ఈరోజు చిన్న అడుగులు రేపటి మంచి పంటకు దారి తీస్తాయి.",farmWorkspace:"మీ వ్యవసాయ వేదిక",goodDay:"నమస్కారం రైతు గారూ",welcomeText:"మీ వ్యవసాయానికి సరళమైన సాధనాలతో సమాచార నిర్ణయాలు తీసుకోండి.",seasonReady:"వ్యవసాయానికి మెరుగైన మార్గం",heroTitle:"మంచి ప్రణాళిక. మెరుగైన దిగుబడి.<br>నమ్మకంగా పంట కోయండి.",heroText:"వాతావరణం, పంట ప్రణాళిక, వ్యవసాయ లెక్కలు ఒకే చోట.",exploreTools:"వ్యవసాయ సాధనాలు చూడండి",weatherStatus:"వాతావరణ స్థితి",cropPlanning:"పంట ప్రణాళిక",planAhead:"ముందుగా ప్రణాళిక",cropPlanningSub:"మీ పరిస్థితులకు తగిన పంటలు చూడండి",soilCheck:"నేల పరీక్ష",testYourSoil:"మీ నేలను పరీక్షించండి",soilSub:"pH మరియు పోషకాలను తెలుసుకోండి",farmEconomics:"వ్యవసాయ ఆర్థికం",knowYourNumbers:"మీ లెక్కలు తెలుసుకోండి",profitSub:"ఖర్చు, ఆదాయం అంచనా",quickAccess:"త్వరిత ప్రాప్తి",farmTools:"మీ వ్యవసాయ సాధనాలు",toolsNote:"అన్ని ఉపయోగకరమైన సాధనాలు ఒకేచోట",weatherForecast:"వాతావరణ సూచన",weatherCardText:"స్థానిక పరిస్థితులు చూడండి",cropAdvisor:"పంట సలహా",cropCardText:"తగిన పంటలను చూడండి",soilCalculator:"నేల ఆరోగ్య పరీక్ష",soilCardText:"నేల వివరాలు పరిశీలించండి",profitEstimator:"లాభాల అంచనా",profitCardText:"వ్యవసాయ ఆదాయం అంచనా",localConditions:"స్థానిక పరిస్థితులు",weatherDashboard:"వాతావరణ డాష్‌బోర్డ్",liveData:"ప్రత్యక్ష సమాచారం",getWeather:"వాతావరణం చూడండి",humidity:"తేమ",wind:"గాలి",rain:"వర్షం",weatherNote:"ఇవి సూచనలు మాత్రమే. వ్యవసాయ పనులకు ముందు స్థానిక సూచనలు పరిశీలించండి.",planningAssistant:"ప్రణాళిక సహాయకుడు",cropRecommendation:"పంట సిఫార్సు",cropIntro:"పంట ఆలోచనల కోసం మీ పరిస్థితులను ఎంచుకోండి.",soilType:"నేల రకం",waterAvailability:"నీటి లభ్యత",season:"సీజన్",findCrops:"పంటలు సూచించండి",cropResultHint:"మీ పంట సూచనలు ఇక్కడ కనిపిస్తాయి.",cropDisclaimer:"ఇవి ప్రాథమిక సూచనలు మాత్రమే. స్థానిక KVK లేదా వ్యవసాయ అధికారిని సంప్రదించండి.",soilInsights:"నేల వివరాలు · SHC గైడ్",soilHealthCalculator:"Official Soil Health Portal",soilIntro:"మీ సాయిల్ హెల్త్ కార్డ్ నివేదికలోని విలువలను నమోదు చేసి పోషక స్థితి, ఎరువుల అంచనా చూడండి.",soilEcLabel:"EC (dS/m)",soilOcLabel:"సేంద్రీయ కర్బనం (%)",soilMicroToggle:"ఐచ్ఛికం: ద్వితీయ, సూక్ష్మ పోషకాలు (S, Zn, Fe, Cu, Mn, B)",analyzeSoil:"నేల ఆరోగ్యం & ఎరువులు లెక్కించండి",soilHint:"నేల సారాంశం ఇక్కడ కనిపిస్తుంది.",soilPortalNote:"Official Government of India Soil Health Card services",openShcPortal:"Open Official Soil Health Portal",findNearbySoilLabs:"Find nearby soil testing centres",soilDisclaimer:"ఇవి సాయిల్ హెల్త్ కార్డు ప్రమాణాల ఆధారంగా సూచనాత్మక అంచనాలు మాత్రమే. అధికారిక నివేదిక లేదా KVK సలహాను అనుసరించండి.",farmEconomicsLabel:"వ్యవసాయ ఆర్థికం",profitCalculator:"లాభాల కాలిక్యులేటర్",profitIntro:"ఖర్చుల తర్వాత పంట ఆదాయాన్ని అంచనా వేయండి.",landArea:"భూమి విస్తీర్ణం (ఎకరాలు)",yieldPerAcre:"ఎకరాకు దిగుబడి (కిలోలు)",pricePerKg:"అమ్మకపు ధర (₹/కిలో)",totalCosts:"మొత్తం ఖర్చులు (₹)",calculateProfit:"లెక్కించండి",estimatedRevenue:"అంచనా ఆదాయం",estimatedProfit:"అంచనా నికర ఫలితం",profitDisclaimer:"ఇది అంచనా మాత్రమే. నమోదు చేయని ఖర్చులు, మార్కెట్ మార్పులు ఇందులో లేవు.",seasonPlanner:"AI సీజన్ ప్లానర్",aiSeasonPlanner:"AI వ్యవసాయ సీజన్ ప్లానర్",aiPlannerIntro:"పంట సాగులో ఏ సమయంలో ఏమి చేయాలో AI మార్గదర్శకం మరియు తెలుగులో రోజువారీ సలహా.",selectCrop:"పంట",generatePlan:"AI ప్లాన్ చూడండి",aiPlannerDisclaimer:"AI సూచనలు సాధారణ సీజన్ ప్రణాళికలు మాత్రమే. స్థానిక KVK లేదా వ్యవసాయ అధికారి సలహాతో మార్పులు చేసుకోండి.",plantProtection:"AI మొక్కల రక్షణ · విశ్లేషణ",pestGuide:"AI చీడపీడలు & వ్యాధుల విశ్లేషణ",pestIntro:"ఆకు ఫోటోను అప్‌లోడ్ చేయండి లేదా పంట మరియు లక్షణాన్ని ఎంచుకుని AI ద్వారా తక్షణ సూచనలు పొందండి.",observedSymptom:"కనిపించిన లక్షణం",analyzeSymptomsBtn:"పంట & లక్షణాన్ని విశ్లేషించండి",takePhotoLabel:"📷 ఆకు ఫోటో తీయండి",uploadGalleryLabel:"🖼 గ్యాలరీ నుండి ఎంచుకోండి",removePhotoLabel:"ఫోటో తొలగించండి",viewGuidance:"సూచనలు చూడండి",pestHint:"AI చీడపీడల విశ్లేషణ కోసం ఆకు ఫోటో అప్‌లోడ్ చేయండి లేదా పై లక్షణాన్ని ఎంచుకోండి.",pestDisclaimer:"AI విశ్లేషణ ప్రాథమిక సూచనలు మాత్రమే, ప్రయోగశాల నిర్ధారణ కాదు. మందులు వాడే ముందు స్థానిక KVK లేదా వ్యవసాయ అధికారిని సంప్రదించండి.",supportForFarmers:"రైతులకు మద్దతు",governmentSchemes:"ప్రభుత్వ పథకాలు మరియు వనరులు",schemeKisan:"అర్హులైన రైతు కుటుంబాల కోసం అధికారిక సమాచారం, సేవలు.",schemeInsurance:"పంట బీమా సమాచారం మరియు రైతు సేవలు.",schemeSoil:"నేల పరీక్ష మరియు సాయిల్ హెల్త్ కార్డు సేవలు.",schemeDisclaimer:"అర్హతలు, ప్రయోజనాలు మారవచ్చు. అధికారిక పోర్టల్‌లో నిర్ధారించండి.",footerText:"వ్యవసాయ సమాచారాన్ని సులభంగా అందించడానికి రూపొందించబడింది.",backTop:"పైకి వెళ్లండి ↑",farmerAccount:"రైతు ఖాతా",farmerAccountTitle:"రైతు ఖాతా",accountSignInHint:"ప్రొఫైల్ కోసం సైన్ ఇన్ చేయండి",marketIntro:"రాష్ట్రం మరియు పంట వారీగా మండీ హోల్‌సేల్ ధరలను పోల్చండి. ఇవి క్వింటాల్‌కు రోజువారీ నివేదికలు కాబట్టి విక్రయానికి ముందు తేదీని పరిశీలించండి.",marketEmptyHint:"ధరలు చూడటానికి రాష్ట్రం మరియు పంటను ఎంచుకోండి.",symOptAuto:"ఫోటో నుండి గుర్తించండి / సాధారణ తనిఖీ",symOptSpots:"ఆకులపై గోధుమ / నలుపు మచ్చలు",symOptYellowing:"ఆకుల ఈనెల మధ్య పసుపు రంగు / పాలిపోవడం",symOptCurl:"ముడుచుకున్న ఆకులు లేదా చిన్న పురుగులు",symOptHoles:"ఆకులపై రంధ్రాలు లేదా గొంగళి పురుగులు",symOptPowdery:"తెల్లని పొడి పూత లేదా బూజు",symOptWilt:"అకస్మాత్తుగా వాడిపోవడం లేదా కాండం కుళ్లడం",chipSpots:"🍂 ఆకు మచ్చలు",chipYellowing:"💛 పసుపు రంగు",chipCurl:"🌀 ఆకు ముడత / పేను",chipHoles:"🐛 గొంగళి పురుగులు",chipPowdery:"❄️ బూజు తెగులు",chipWilt:"🥀 వాడిపోవడం / కుళ్లు",selectedLeafPhoto:"ఎంచుకున్న ఆకు ఫోటో",visualScanHint:"ఆకు స్కాన్ పూర్తయింది. పైన పంట లేదా లక్షణాన్ని మార్చి చూడవచ్చు.",schemeKusum:"వ్యవసాయ విద్యుత్ అవసరాలకు సోలార్ పంపులు మరియు సోలార్ సబ్సిడీ సమాచారం.",schemeEnam:"వ్యవసాయ ఉత్పత్తుల ఆన్‌లైన్ జాతీయ మార్కెట్ (e-NAM) మరియు మండీల వివరాలు.",schemeInfra:"పంట కోత తర్వాత నిల్వ, ప్రాసెసింగ్ మౌలిక సదుపాయాల కోసం రుణ సదుపాయం.",schemeNatural:"ప్రకృతి వ్యవసాయ పద్ధతుల కోసం ప్రభుత్వ మద్దతు మరియు శిక్షణ వనరులు.",officialWebsite:"అధికారిక వెబ్‌సైట్ ↗",brandTagline:"రైతు మిత్ర · మీ వ్యవసాయ నేస్తం",weatherPlaceholder:"గ్రామం లేదా నగరం పేరు నమోదు చేయండి (ఉదా. విశాఖపట్నం)",marketEyebrow:"AGMARKNET · రైతు మార్కెట్ సమాచారం",marketStateLabel:"రాష్ట్రం",marketCommodityLabel:"పంట",marketSearchBtn:"ధరలు చూడండి",thMarket:"మార్కెట్",thDistrict:"జిల్లా",thVariety:"రకం",thMin:"కనిష్ఠం",thModal:"మధ్యస్థం",thMax:"గరిష్ఠం",thDate:"తేదీ",marketSourceNote:"మూలం: <a href=\"https://data.gov.in/resource/current-daily-price-various-commodities-various-markets-mandi\" target=\"_blank\" rel=\"noopener\">భారత ప్రభుత్వ ఓపెన్ డేటా (AGMARKNET)</a>, పబ్లిక్ API ద్వారా. ఇవి రోజువారీ మండీ హోల్‌సేల్ ధరలు మాత్రమే.",cropRice:"వరి (ధాన్యం)",cropWheat:"గోధుమ",cropMaize:"మొక్కజొన్న",cropCotton:"పత్తి",cropGroundnut:"వేరుశనగ",cropVeg:"కూరగాయలు / మిరప",cropPulses:"పప్పుధాన్యాలు",soilPhLabel:"pH (0–14)",soilNLabel:"నత్రజని (kg/ha)",soilPLabel:"భాస్వరం (kg/ha)",soilKLabel:"పొటాషియం (kg/ha)",seasonKharif:"ఖరీఫ్ (వర్షాకాలం)",seasonRabi:"రబీ (శీతాకాలం)",seasonZaid:"జైద్ (వేసవి: మార్చి–జూన్)",schemeTitleKisan:"పీఎం-కిసాన్ (PM-KISAN)",schemeTitleFasal:"పీఎం ఫసల్ బీమా యోజన",schemeTitleShc:"సాయిల్ హెల్త్ కార్డ్",schemeTitleKusum:"పీఎం-కుసుమ్ (PM-KUSUM)",schemeTitleEnam:"ఈ-నామ్ (e-NAM)",schemeTitleInfra:"వ్యవసాయ మౌలిక సదుపాయాల నిధి",schemeTitleNatural:"జాతీయ ప్రకృతి వ్యవసాయ మిషన్",phName:"మీ పేరు",phMobile:"10 అంకెల మొబైల్ నంబర్",phPassword:"కనీసం 4 అక్షరాలు",welcomeBack:"మళ్లీ స్వాగతం",authIntro:"ఈ పరికరంలో డెమో ప్రొఫైల్ సృష్టించండి లేదా లాగిన్ అవ్వండి.",login:"లాగిన్",register:"నమోదు",fullName:"పూర్తి పేరు",mobileNumber:"మొబైల్ నంబర్",password:"పాస్‌వర్డ్",logout:"లాగ్ అవుట్",authWarning:"డెమో మాత్రమే: వివరాలు ఈ బ్రౌజర్‌లో నిల్వ ఉంటాయి. నిజమైన పాస్‌వర్డ్ లేదా సున్నితమైన వివరాలు ఉపయోగించవద్దు."
  },
  hi: {
    workspace:"कार्य क्षेत्र",overview:"अवलोकन",weather:"मौसम",marketPrices:"बाजार भाव",crop:"फसल सलाहकार",soil:"मिट्टी का स्वास्थ्य",aiPlannerNav:"AI सीज़न प्लानर",profit:"लाभ कैलकुलेटर",pests:"AI कीट व रोग विश्लेषक",schemes:"सरकारी योजनाएँ",
    grow:"आत्मविश्वास से खेती करें",growText:"आज के छोटे कदम कल बेहतर फसल दे सकते हैं।",farmWorkspace:"आपका कृषि कार्यक्षेत्र",goodDay:"नमस्ते किसान",welcomeText:"खेती के लिए सरल साधनों से सोच-समझकर निर्णय लें।",seasonReady:"खेती का बेहतर तरीका",heroTitle:"अच्छी योजना। बेहतर उपज।<br>आत्मविश्वास से फसल लें।",heroText:"मौसम, फसल योजना और खेती की गणना एक ही जगह।",exploreTools:"कृषि साधन देखें",weatherStatus:"मौसम की स्थिति",cropPlanning:"फसल योजना",planAhead:"पहले से योजना बनाएँ",cropPlanningSub:"अपनी स्थिति के अनुसार फसलें देखें",soilCheck:"मिट्टी जाँच",testYourSoil:"मिट्टी की जाँच करें",soilSub:"pH और पोषक तत्व समझें",farmEconomics:"खेती का अर्थशास्त्र",knowYourNumbers:"अपना हिसाब जानें",profitSub:"लागत और आय का अनुमान",quickAccess:"त्वरित पहुँच",farmTools:"आपके कृषि साधन",toolsNote:"उपयोगी साधन, एक ही जगह",weatherForecast:"मौसम पूर्वानुमान",weatherCardText:"स्थानीय मौसम देखें",cropAdvisor:"फसल सलाहकार",cropCardText:"उपयुक्त फसलें देखें",soilCalculator:"मिट्टी स्वास्थ्य जाँच",soilCardText:"मिट्टी के आँकड़े देखें",profitEstimator:"लाभ अनुमान",profitCardText:"खेती की आय का अनुमान",localConditions:"स्थानीय स्थिति",weatherDashboard:"मौसम डैशबोर्ड",liveData:"लाइव डेटा",getWeather:"मौसम देखें",humidity:"नमी",wind:"हवा",rain:"बारिश",weatherNote:"पूर्वानुमान केवल मार्गदर्शन है। खेती के काम से पहले स्थानीय सलाह देखें।",planningAssistant:"योजना सहायक",cropRecommendation:"फसल सुझाव",cropIntro:"फसल के विकल्प देखने के लिए अपनी स्थिति चुनें।",soilType:"मिट्टी का प्रकार",waterAvailability:"पानी की उपलब्धता",season:"मौसम",findCrops:"फसल सुझाव पाएँ",cropResultHint:"फसल सुझाव यहाँ दिखाई देंगे।",cropDisclaimer:"ये केवल प्रारंभिक सुझाव हैं। स्थानीय कृषि विज्ञान केंद्र या कृषि अधिकारी से पुष्टि करें।",soilInsights:"मिट्टी की जानकारी · SHC गाइड",soilHealthCalculator:"Official Soil Health Portal",soilIntro:"पोषक तत्वों की स्थिति और अनुमानित उर्वरक सलाह देखने के लिए अपने सॉइल हेल्थ कार्ड के मान दर्ज करें।",soilEcLabel:"EC (dS/m)",soilOcLabel:"ऑर्गेनिक कार्बन (%)",soilMicroToggle:"वैकल्पिक: द्वितीयक और सूक्ष्म पोषक तत्व (S, Zn, Fe, Cu, Mn, B)",analyzeSoil:"मिट्टी स्वास्थ्य व उर्वरक निकालें",soilHint:"मिट्टी का सारांश यहाँ दिखाई देगा।",soilPortalNote:"Official Government of India Soil Health Card services",openShcPortal:"Open Official Soil Health Portal",findNearbySoilLabs:"Find nearby soil testing centres",soilDisclaimer:"ये सॉइल हेल्थ कार्ड मानकों पर आधारित केवल शैक्षिक अनुमान हैं। अंतिम उपयोग के लिए अपने आधिकारिक कार्ड या KVK की सलाह मानें।",farmEconomicsLabel:"खेती का अर्थशास्त्र",profitCalculator:"लाभ कैलकुलेटर",profitIntro:"खर्च घटाकर फसल की आय का अनुमान लगाएँ।",landArea:"भूमि क्षेत्र (एकड़)",yieldPerAcre:"प्रति एकड़ उपज (किग्रा)",pricePerKg:"बिक्री मूल्य (₹/किग्रा)",totalCosts:"कुल लागत (₹)",calculateProfit:"अनुमान निकालें",estimatedRevenue:"अनुमानित आय",estimatedProfit:"अनुमानित शुद्ध परिणाम",profitDisclaimer:"यह अनुमान है, कीमत की गारंटी नहीं। दर्ज न किए गए खर्च और बाजार बदलाव शामिल नहीं हैं।",seasonPlanner:"AI सीज़न प्लानर",aiSeasonPlanner:"AI कृषि सीज़न प्लानर",aiPlannerIntro:"खेती के पूरे चक्र के लिए AI मार्गदर्शन और तेलुगु में दैनिक कृषि सलाह।",selectCrop:"फसल",generatePlan:"AI प्लान देखें",aiPlannerDisclaimer:"AI मार्गदर्शन सामान्य मौसमी उदाहरण हैं। स्थानीय कृषि विज्ञान केंद्र या अधिकारी की सलाह से निर्णय लें।",plantProtection:"AI पौध सुरक्षा · निदान",pestGuide:"AI कीट व रोग विश्लेषक",pestIntro:"पत्ती की फोटो अपलोड करें या अपनी फसल और लक्षण चुनकर तुरंत AI-आधारित कीट व रोग विश्लेषण प्राप्त करें।",observedSymptom:"दिखने वाला लक्षण",analyzeSymptomsBtn:"फसल व लक्षण का विश्लेषण करें",takePhotoLabel:"📷 पत्ती की फोटो लें",uploadGalleryLabel:"🖼 गैलरी से अपलोड करें",removePhotoLabel:"फोटो हटाएँ",viewGuidance:"सलाह देखें",pestHint:"AI कीट व रोग विश्लेषण चलाने के लिए पत्ती की फोटो अपलोड करें या ऊपर लक्षण चुनें।",pestDisclaimer:"AI विश्लेषक के परिणाम केवल प्रारंभिक मार्गदर्शन हैं, प्रयोगशाला पुष्टि नहीं। उपचार से पहले स्थानीय KVK या कृषि अधिकारी से सलाह लें।",supportForFarmers:"किसानों के लिए सहायता",governmentSchemes:"सरकारी योजनाएँ और संसाधन",schemeKisan:"पात्र किसान परिवारों के लिए आधिकारिक जानकारी और सेवाएँ।",schemeInsurance:"फसल बीमा की जानकारी और किसान सेवाएँ।",schemeSoil:"मिट्टी जाँच और सॉइल हेल्थ कार्ड सेवाओं की जानकारी।",schemeDisclaimer:"पात्रता और लाभ बदल सकते हैं। आधिकारिक पोर्टल पर पुष्टि करें।",footerText:"कृषि जानकारी को आसानी से उपलब्ध कराने के लिए बनाया गया।",backTop:"ऊपर जाएँ ↑",farmerAccount:"किसान खाता",farmerAccountTitle:"किसान खाता",accountSignInHint:"प्रोफ़ाइल के लिए साइन इन करें",marketIntro:"राज्य और फसल के अनुसार मंडी थोक भावों की तुलना करें। ये प्रति क्विंटल दैनिक रिपोर्ट हैं, इसलिए बिक्री से पहले रिपोर्ट की तारीख जाँच लें।",marketEmptyHint:"भाव देखने के लिए राज्य और फसल चुनें।",symOptAuto:"फोटो से स्वतः पहचानें / सामान्य जाँच",symOptSpots:"पत्तियों पर भूरे या काले धब्बे",symOptYellowing:"शिराओं के बीच पीलापन या हल्की पत्तियाँ",symOptCurl:"मुड़ी हुई पत्तियाँ या छोटे रस चूसक कीट",symOptHoles:"चबाए हुए छेद, कटे किनारे या इल्लियाँ",symOptPowdery:"सफेद चूर्ण जैसी परत या फफूंदी",symOptWilt:"अचानक मुरझाना या तना सड़न",chipSpots:"🍂 पत्ती धब्बे",chipYellowing:"💛 पीलापन",chipCurl:"🌀 पत्ती मुड़ना / माहू",chipHoles:"🐛 इल्ली / छेद",chipPowdery:"❄️ चूर्णिल आसिता",chipWilt:"🥀 मुरझाना / सड़न",selectedLeafPhoto:"चुनी गई पत्ती की फोटो",visualScanHint:"पत्ती का विज़ुअल स्कैन पूरा हुआ। आप ऊपर फसल या लक्षण बदल सकते हैं।",schemeKusum:"कृषि बिजली आवश्यकताओं के लिए सोलर पंप और सौर ऊर्जा सहायता की जानकारी।",schemeEnam:"कृषि जिंसों और भाग लेने वाली मंडियों के लिए इलेक्ट्रॉनिक राष्ट्रीय बाजार मंच।",schemeInfra:"फसल कटाई के बाद की संरचना और सामुदायिक कृषि परियोजनाओं हेतु वित्तपोषण जानकारी।",schemeNatural:"प्राकृतिक खेती के लिए सरकारी सहायता और प्रशिक्षण संसाधनों की जानकारी।",officialWebsite:"अधिकारिक वेबसाइट ↗",brandTagline:"रैतुमित्र · आपका कृषि साथी",weatherPlaceholder:"गाँव या शहर का नाम लिखें (जैसे विशाखापट्टनम)",marketEyebrow:"AGMARKNET · किसान बाजार जानकारी",marketStateLabel:"राज्य",marketCommodityLabel:"फसल",marketSearchBtn:"भाव देखें",thMarket:"मंडी",thDistrict:"जिला",thVariety:"किस्म",thMin:"न्यूनतम",thModal:"मॉडल",thMax:"अधिकतम",thDate:"दिनांक",marketSourceNote:"स्रोत: <a href=\"https://data.gov.in/resource/current-daily-price-various-commodities-various-markets-mandi\" target=\"_blank\" rel=\"noopener\">भारत सरकार ओपन डेटा (AGMARKNET)</a>, पब्लिक API के माध्यम से। ये दैनिक मंडी थोक भाव हैं।",cropRice:"धान (चावल)",cropWheat:"गेहूँ",cropMaize:"मक्का",cropCotton:"कपास",cropGroundnut:"मूँगफली",cropVeg:"सब्जियाँ / मिर्च",cropPulses:"दलहन",soilPhLabel:"pH (0–14)",soilNLabel:"नाइट्रोजन (kg/ha)",soilPLabel:"फॉस्फोरस (kg/ha)",soilKLabel:"पोटाश (kg/ha)",seasonKharif:"खरीफ (मानसून)",seasonRabi:"रबी (सर्दियाँ)",seasonZaid:"जायद (मार्च–जून)",schemeTitleKisan:"पीएम-किसान (PM-KISAN)",schemeTitleFasal:"पीएम फसल बीमा योजना",schemeTitleShc:"सॉइल हेल्थ कार्ड",schemeTitleKusum:"पीएम-कुसुम (PM-KUSUM)",schemeTitleEnam:"ई-नाम (e-NAM)",schemeTitleInfra:"कृषि अवसंरचना कोष",schemeTitleNatural:"राष्ट्रीय प्राकृतिक खेती मिशन",phName:"आपका नाम",phMobile:"10 अंकों का मोबाइल नंबर",phPassword:"कम से कम 4 अक्षर",welcomeBack:"वापस स्वागत है",authIntro:"इस डिवाइस पर डेमो प्रोफ़ाइल बनाएँ या लॉगिन करें।",login:"लॉगिन",register:"रजिस्टर",fullName:"पूरा नाम",mobileNumber:"मोबाइल नंबर",password:"पासवर्ड",logout:"लॉग आउट",authWarning:"केवल डेमो: विवरण इसी ब्राउज़र में सहेजे जाते हैं। असली पासवर्ड या संवेदनशील जानकारी न डालें।"
  }
};
let currentLanguage = "en";
const footerYear = $("footerYear");
if (footerYear) footerYear.textContent = new Date().getFullYear();
const droneTranslations = {
  en: {
    droneFeatures:"AI Agriculture Drone Features",droneEyebrow:"SMART FIELD OPERATIONS",droneIntro:"Explore ways aerial imagery and AI can help farmers inspect fields and plan targeted action.",
    droneHealthTitle:"Crop health mapping",droneHealthText:"Highlight unusual crop patterns from aerial images to guide closer field scouting.",
    droneCountTitle:"Plant count and gap checks",droneCountText:"Review crop stand density and locate areas that may need replanting or inspection.",
    droneHotspotTitle:"Stress hotspot scouting",droneHotspotText:"Mark patches of possible pest, disease, weed, or nutrient stress for expert review.",
    droneWaterTitle:"Irrigation checks",droneWaterText:"Use field patterns to prioritize areas for on-ground moisture and irrigation checks.",
    droneSprayTitle:"Precision treatment planning",droneSprayText:"Identify candidate treatment zones for review; verify product labels and local rules before spraying.",
    droneMapTitle:"Field mapping and progress",droneMapText:"Create visual field records to compare crop development across scouting visits.",
    droneNotice:"Demo preview: this dashboard does not connect to a drone, process aerial imagery, or control flight and spraying. Connect a compatible drone and validated analysis service to enable live features.",
    droneGuideLink:"Open the plant photo guide",
    droneHealthStage:"Crop monitoring",droneCountStage:"Stand check",droneHotspotStage:"Stress scouting",droneWaterStage:"Moisture check",droneSprayStage:"Treatment zone",droneMapStage:"Field record",
    droneDemoDisclaimer:"Demo purpose only: this illustrative preview shows aerial scouting concepts. This dashboard does not connect to a drone or process live flight imagery."
  },
  te: {
    droneFeatures:"AI వ్యవసాయ డ్రోన్ సదుపాయాలు",droneEyebrow:"స్మార్ట్ పొల నిర్వహణ",droneIntro:"పొలాన్ని పరిశీలించి, అవసరమైన చర్యలను ప్రణాళిక చేయడానికి వైమానిక చిత్రాలు, AI ఎలా సహాయపడతాయో చూడండి.",
    droneHealthTitle:"పంట ఆరోగ్య మ్యాపింగ్",droneHealthText:"వైమానిక చిత్రాల్లో అసాధారణ పంట నమూనాలను గుర్తించి, పొలంలో మరింతగా పరిశీలించాల్సిన ప్రాంతాలను సూచించండి.",
    droneCountTitle:"మొక్కల లెక్కింపు, ఖాళీ ప్రదేశాల గుర్తింపు",droneCountText:"పంట మొక్కల సాంద్రతను పరిశీలించి, మళ్లీ నాటడం లేదా తనిఖీ అవసరమయ్యే ప్రాంతాలను గుర్తించండి.",
    droneHotspotTitle:"ఒత్తిడి ప్రాంతాల పరిశీలన",droneHotspotText:"చీడపీడలు, వ్యాధులు, కలుపు లేదా పోషక లోపం ఉండవచ్చని కనిపించే ప్రాంతాలను నిపుణుల పరిశీలన కోసం గుర్తించండి.",
    droneWaterTitle:"నీటిపారుదల తనిఖీలు",droneWaterText:"పొలంలోని నమూనాల ఆధారంగా నేల తేమ, నీటిపారుదలపై క్షేత్రస్థాయి తనిఖీ అవసరమైన ప్రాంతాలకు ప్రాధాన్యత ఇవ్వండి.",
    droneSprayTitle:"ఖచ్చితమైన చికిత్స ప్రణాళిక",droneSprayText:"చికిత్స అవసరమయ్యే ప్రాంతాలను పరిశీలన కోసం గుర్తించండి. పిచికారీకి ముందు మందు లేబుల్‌, స్థానిక నియమాలు తప్పనిసరిగా తనిఖీ చేయండి.",
    droneMapTitle:"పొల మ్యాపింగ్, పురోగతి నమోదు",droneMapText:"వేర్వేరు పరిశీలనల సమయంలో పంట ఎదుగుదలను పోల్చడానికి పొలానికి సంబంధించిన దృశ్య రికార్డులు రూపొందించండి.",
    droneNotice:"డెమో నమూనా: ఈ డ్యాష్‌బోర్డ్ ప్రస్తుతం డ్రోన్‌కు అనుసంధానించబడలేదు; వైమానిక చిత్రాలను విశ్లేషించదు, డ్రోన్ ప్రయాణం లేదా పిచికారీని నియంత్రించదు. ప్రత్యక్ష సదుపాయాల కోసం అనుకూల డ్రోన్‌, ధృవీకరించిన విశ్లేషణ సేవను అనుసంధానించాలి.",
    droneGuideLink:"మొక్క ఫోటో మార్గదర్శిని తెరవండి",
    droneHealthStage:"పంట పర్యవేక్షణ",droneCountStage:"మొక్కల సాంద్రత",droneHotspotStage:"ఒత్తిడి గుర్తింపు",droneWaterStage:"తేమ తనిఖీ",droneSprayStage:"చికిత్స ప్రాంతం",droneMapStage:"పొల రికార్డు",
    droneDemoDisclaimer:"డెమో ప్రయోజనం కోసం మాత్రమే: ఇది వైమానిక పర్యవేక్షణ నమూనా చిత్రం. ఈ డ్యాష్‌బోర్డ్ ప్రత్యక్ష డ్రోన్ లేదా ఉపగ్రహ సేవలకు అనుసంధానించబడలేదు."
  },
  hi: {
    droneFeatures:"AI कृषि ड्रोन सुविधाएँ",droneEyebrow:"स्मार्ट खेत संचालन",droneIntro:"जानें कि हवाई तस्वीरें और AI खेत का निरीक्षण करने तथा लक्षित कार्रवाई की योजना बनाने में कैसे मदद कर सकते हैं।",
    droneHealthTitle:"फसल स्वास्थ्य मानचित्रण",droneHealthText:"हवाई तस्वीरों में असामान्य फसल पैटर्न पहचानकर खेत में नज़दीकी निरीक्षण के क्षेत्रों को चिह्नित करें।",
    droneCountTitle:"पौधों की गिनती और खाली जगहों की जाँच",droneCountText:"फसल घनत्व देखें और उन क्षेत्रों को पहचानें जहाँ दोबारा रोपाई या निरीक्षण की ज़रूरत हो सकती है।",
    droneHotspotTitle:"तनाव वाले क्षेत्रों की जाँच",droneHotspotText:"संभावित कीट, रोग, खरपतवार या पोषक तत्वों की कमी वाले हिस्सों को विशेषज्ञ समीक्षा के लिए चिह्नित करें।",
    droneWaterTitle:"सिंचाई जाँच",droneWaterText:"खेत के पैटर्न से उन जगहों को प्राथमिकता दें जहाँ मिट्टी की नमी और सिंचाई की ज़मीनी जाँच करनी है।",
    droneSprayTitle:"सटीक उपचार योजना",droneSprayText:"समीक्षा के लिए संभावित उपचार क्षेत्र पहचानें। छिड़काव से पहले उत्पाद का लेबल और स्थानीय नियम जाँचें।",
    droneMapTitle:"खेत का नक्शा और प्रगति",droneMapText:"अलग-अलग निरीक्षणों में फसल की बढ़त की तुलना के लिए खेत के दृश्य रिकॉर्ड बनाएँ।",
    droneNotice:"डेमो: यह डैशबोर्ड अभी किसी ड्रोन से जुड़ा नहीं है, हवाई तस्वीरों का विश्लेषण नहीं करता और उड़ान या छिड़काव नियंत्रित नहीं करता। लाइव सुविधाओं के लिए संगत ड्रोन और प्रमाणित विश्लेषण सेवा जोड़नी होगी।",
    droneGuideLink:"पौधे की फोटो मार्गदर्शिका खोलें",
    droneHealthStage:"फसल निगरानी",droneCountStage:"पौध जाँच",droneHotspotStage:"तनाव पहचान",droneWaterStage:"नमी जाँच",droneSprayStage:"उपचार क्षेत्र",droneMapStage:"खेत रिकॉर्ड",
    droneDemoDisclaimer:"केवल डेमो उद्देश्य के लिए: यह चित्र ड्रोन निरीक्षण की अवधारणा दिखाता है। यह डैशबोर्ड किसी लाइव ड्रोन या इमेजिंग सेवा से जुड़ा नहीं है।"
  }
};
const machineryTranslations = {
  en: {
    farmMachinery:"Farm Machinery Guide",machineryEyebrow:"TOOLS FOR EVERY FARMING STAGE",machineryIntro:"Explore common machines by the farm job they help with.",
    tractorTitle:"Tractors and power tillers",tractorText:"Prepare land, pull compatible implements, and transport farm materials. Choose power and size for your acreage and terrain.",landPrep:"Land preparation",
    planterTitle:"Seed drills and planters",planterText:"Place seeds in rows at a more even spacing and depth. Match the machine to crop, seed size, and row spacing.",sowingStage:"Sowing",
    transplanterTitle:"Rice transplanters",transplanterText:"Help transplant nursery-raised rice seedlings in rows. Field leveling, seedling mat preparation, and operator training matter.",transplantStage:"Transplanting",
    sprayerTitle:"Crop sprayers",sprayerText:"Apply approved crop inputs with suitable nozzles and calibration. Wear protective equipment and follow the product label.",cropCareStage:"Crop care",
    irrigationTitle:"Pumps and irrigation systems",irrigationText:"Move water to fields using pumps, pipes, sprinklers, or drip lines selected for the water source and crop.",irrigationStage:"Irrigation",
    harvestTitle:"Harvesters and threshers",harvestText:"Harvest or separate grain from crop residue. Check crop compatibility, field access, moisture, and service availability.",harvestStage:"Harvest and post-harvest",
    machineryNotice:"Before hiring or buying, compare total cost, field size, crop suitability, fuel or power needs, safety features, spare parts, and local servicing. Check current assistance with your state agriculture department.",
    demoTag:"DEMO",viewDemo:"View demo ↗",demoPreviewBadge:"DEMO ILLUSTRATION",prevMachine:"← Previous",nextMachine:"Next →",
    machineryDemoDisclaimer:"Demo purpose only: this illustrative preview shows typical machinery usage. Compare local models, rental rates, and KVK guidance before hiring or buying."
  },
  te: {
    farmMachinery:"వ్యవసాయ యంత్రాల మార్గదర్శిని",machineryEyebrow:"వ్యవసాయంలోని ప్రతి దశకు యంత్రాలు",machineryIntro:"పొలంలో చేసే పనుల ఆధారంగా సాధారణ వ్యవసాయ యంత్రాలను తెలుసుకోండి.",
    tractorTitle:"ట్రాక్టర్లు, పవర్ టిల్లర్లు",tractorText:"భూమిని సిద్ధం చేయడానికి, పనిముట్లను లాగడానికి, వ్యవసాయ సరుకులను తరలించడానికి ఉపయోగపడతాయి. భూమి విస్తీర్ణం, నేల స్వభావానికి తగిన శక్తి, పరిమాణాన్ని ఎంచుకోండి.",landPrep:"భూమి తయారీ",
    planterTitle:"విత్తన డ్రిల్లు, విత్తే యంత్రాలు",planterText:"విత్తనాలను వరుసల్లో సమానమైన దూరం, లోతులో వేయడానికి సహాయపడతాయి. పంట, విత్తన పరిమాణం, వరుసల మధ్య దూరానికి సరిపోయే యంత్రాన్ని ఎంచుకోండి.",sowingStage:"విత్తడం",
    transplanterTitle:"వరి నాటే యంత్రాలు",transplanterText:"నారుమడిలో పెంచిన వరి నారును వరుసల్లో నాటడానికి సహాయపడతాయి. పొలం చదును, నారు మ్యాట్‌ తయారీ, ఆపరేటర్‌ శిక్షణ అవసరం.",transplantStage:"నాట్లు వేయడం",
    sprayerTitle:"పంట పిచికారీ యంత్రాలు",sprayerText:"సరైన నాజిల్‌, మోతాదు సర్దుబాటుతో అనుమతించిన పంట ఉత్పత్తులను పిచికారీ చేయండి. రక్షణ పరికరాలు ధరించి, ఉత్పత్తి లేబుల్‌ను పాటించండి.",cropCareStage:"పంట సంరక్షణ",
    irrigationTitle:"పంపులు, నీటిపారుదల వ్యవస్థలు",irrigationText:"నీటి వనరు, పంటకు తగిన పంపులు, పైపులు, స్ప్రింక్లర్లు లేదా డ్రిప్‌ లైన్లతో పొలానికి నీటిని అందించండి.",irrigationStage:"నీటిపారుదల",
    harvestTitle:"కోత యంత్రాలు, నూర్పిడి యంత్రాలు",harvestText:"పంటను కోయడానికి లేదా ధాన్యాన్ని అవశేషాల నుంచి వేరు చేయడానికి ఉపయోగిస్తారు. పంటకు అనుకూలత, పొలానికి చేరుకునే సౌలభ్యం, తేమ, మరమ్మతు సేవలను తనిఖీ చేయండి.",harvestStage:"కోత, కోత తర్వాత పనులు",
    machineryNotice:"యంత్రాన్ని అద్దెకు తీసుకునే లేదా కొనుగోలు చేసే ముందు మొత్తం ఖర్చు, పొలం విస్తీర్ణం, పంటకు అనుకూలత, ఇంధనం లేదా విద్యుత్ అవసరం, భద్రత, విడిభాగాలు, స్థానిక మరమ్మతు సేవలను పోల్చండి. ప్రస్తుత ప్రభుత్వ సహాయం కోసం రాష్ట్ర వ్యవసాయ శాఖను సంప్రదించండి.",
    demoTag:"డెమో",viewDemo:"డెమో చూడండి ↗",demoPreviewBadge:"డెమో నమూనా చిత్రం",prevMachine:"← ముందుది",nextMachine:"తర్వాతి →",
    machineryDemoDisclaimer:"డెమో ప్రయోజనం కోసం మాత్రమే: ఇది సాధారణ యంత్ర వినియోగాన్ని చూపే నమూనా చిత్రం. కొనుగోలు లేదా అద్దెకు ముందు స్థానిక మోడల్స్, అద్దె ధరలు, KVK సలహాను పరిశీలించండి."
  },
  hi: {
    farmMachinery:"कृषि मशीनरी मार्गदर्शिका",machineryEyebrow:"खेती के हर चरण के लिए उपकरण",machineryIntro:"खेती के काम के अनुसार आम कृषि मशीनों की जानकारी देखें।",
    tractorTitle:"ट्रैक्टर और पावर टिलर",tractorText:"भूमि तैयार करने, उपयुक्त औज़ार खींचने और कृषि सामग्री ढोने में उपयोगी। अपने खेत के क्षेत्रफल और जमीन के अनुसार शक्ति व आकार चुनें।",landPrep:"भूमि की तैयारी",
    planterTitle:"सीड ड्रिल और प्लांटर",planterText:"बीजों को कतारों में समान दूरी और गहराई पर बोने में मदद करते हैं। फसल, बीज के आकार और कतार की दूरी के अनुसार मशीन चुनें।",sowingStage:"बुवाई",
    transplanterTitle:"धान रोपाई मशीनें",transplanterText:"नर्सरी में तैयार धान के पौधों को कतारों में रोपने में मदद करती हैं। समतल खेत, पौधों की मैट और ऑपरेटर का प्रशिक्षण ज़रूरी है।",transplantStage:"रोपाई",
    sprayerTitle:"फसल स्प्रेयर",sprayerText:"उपयुक्त नोज़ल और सही कैलिब्रेशन से अनुमोदित कृषि उत्पादों का छिड़काव करें। सुरक्षा उपकरण पहनें और उत्पाद लेबल का पालन करें।",cropCareStage:"फसल देखभाल",
    irrigationTitle:"पंप और सिंचाई प्रणालियाँ",irrigationText:"जल स्रोत और फसल के अनुसार पंप, पाइप, स्प्रिंकलर या ड्रिप लाइन से खेत तक पानी पहुँचाएँ।",irrigationStage:"सिंचाई",
    harvestTitle:"हार्वेस्टर और थ्रेशर",harvestText:"फसल काटने या अनाज को अवशेष से अलग करने के लिए उपयोगी। फसल से मेल, खेत तक पहुँच, नमी और सेवा उपलब्धता जाँचें।",harvestStage:"कटाई और कटाई के बाद",
    machineryNotice:"किराये या खरीद से पहले कुल लागत, खेत का आकार, फसल के साथ अनुकूलता, ईंधन या बिजली की ज़रूरत, सुरक्षा, पुर्ज़े और स्थानीय मरम्मत सेवा की तुलना करें। सरकारी सहायता की जानकारी राज्य कृषि विभाग से लें।",
    demoTag:"डेमो",viewDemo:"डेमो देखें ↗",demoPreviewBadge:"डेमो चित्र",prevMachine:"← पिछला",nextMachine:"अगला →",
    machineryDemoDisclaimer:"केवल डेमो उद्देश्य के लिए: यह चित्र मशीन के सामान्य उपयोग को दिखाता है। किराये या खरीद से पहले स्थानीय मॉडल, दरें और KVK सलाह जाँचें।"
  }
};
const pesticideTranslations = {
  en: {
    pesticideNav:"AI Medicine Analyzer",pesticideEyebrow:"UNDERSTAND YOUR CROP MEDICINE",pesticideTitle:"AI Medicine Analyzer",
    pesticideIntro:"Enter the active ingredient printed on a bottle, or attach a label photo. Learn what the product is generally used for and what to verify on its label before use.",
    pesticideTargetLabel:"Target problem",pesticideTypeLabel:"Medicine preference",pesticideQueryLabel:"Medicine name / active ingredient",
    pesticideQueryPh:"e.g. Mancozeb, Imidacloprid, Trichoderma",analyzePesticideBtn:"Identify this medicine",
    medOptFungal:"Fungal spots, blast, or blight",medOptSucking:"Sucking pests (aphids, thrips, whiteflies)",medOptCaterpillar:"Caterpillars, pod or stem borers",
    medOptMildew:"Powdery or downy mildew",medOptWilt:"Root rot or soil-borne wilt",medOptWeed:"Weeds (grassy or broadleaf)",
    medPrefIntegrated:"Integrated (Bio + Registered)",medPrefBio:"Bio / Organic & Botanical only",medPrefConv:"Registered active ingredients",
    medChipNeem:"🌿 Neem / Azadirachtin",medChipFungal:"🍄 Fungal / Mancozeb",medChipSucking:"🪲 Sucking / Imidacloprid",
    medChipCaterpillar:"🐛 Caterpillars / Bt & Coragen",medChipBio:"🦠 Trichoderma / Bio-shield",medChipWeed:"🌾 Weed management",
    takeLabelPhoto:"📷 Scan bottle / label",uploadLabelPhoto:"🖼 Upload label photo",selectedLabelPhoto:"Selected medicine label photo",
    labelPhotoHint:"Label photo attached. This demo does not read label text; type the active ingredient shown on the label above.",
    pesticideHint:"Enter a medicine name or active ingredient to learn its general use and label safety checks.",
    pesticideDisclaimer:"General reference only, not a diagnosis or product recommendation. Use a product only if its label lists your crop and target; follow the label dose, safety directions, and harvest waiting period, and ask your local KVK if unsure."
  },
  te: {
    pesticideNav:"AI పంట మందుల విశ్లేషణ",pesticideEyebrow:"పంట మందుల గురించి తెలుసుకోండి",pesticideTitle:"AI పంట మందుల విశ్లేషణ",
    pesticideIntro:"పంట, సమస్య లేదా మందు పేరు ఆధారంగా సురక్షితమైన మందుల రకాలు, జీవ నియంత్రణ (Bio-control), విషపూరిత రంగు త్రిభుజం మరియు పిచికారీ భద్రతా నియమాలను తెలుసుకోండి.",
    pesticideTargetLabel:"లక్ష్య సమస్య",pesticideTypeLabel:"మందుల ప్రాధాన్యత",pesticideQueryLabel:"మందు / మూల పదార్థం పేరు (ఐచ్ఛికం)",
    pesticideQueryPh:"ఉదా. వేప నూనె, మాంకోజెబ్, ఇమిడాక్లోప్రిడ్, ట్రైకోడెర్మా",analyzePesticideBtn:"మందు & భద్రతను విశ్లేషించండి",
    medOptFungal:"ఆకు మచ్చలు, బ్లాస్ట్ లేదా బ్లైట్ (ఫంగల్)",medOptSucking:"రసం పీల్చే పురుగులు (పేనుబంక, తామర, తెల్లదోమ)",medOptCaterpillar:"గొంగళి పురుగులు, కాయ లేదా కాండం తొలుచు పురుగులు",
    medOptMildew:"బూజు తెగులు (పౌడరీ / డౌనీ మిల్డ్యూ)",medOptWilt:"వేరు కుళ్లు లేదా వాడు తెగులు",medOptWeed:"కలుపు మొక్కలు (గడ్డి / వెడల్పాటి కలుపు)",
    medPrefIntegrated:"సమీకృత పద్ధతి (బయో + సిఫారసు మందులు)",medPrefBio:"జీవ / సేంద్రీయ మందులు మాత్రమే",medPrefConv:"నమోదిత రసాయన మూల పదార్థాలు",
    medChipNeem:"🌿 వేప నూనె / అజాడిరాక్టిన్",medChipFungal:"🍄 ఫంగల్ / మాంకోజెబ్",medChipSucking:"🪲 రసం పురుగులు / ఇమిడాక్లోప్రిడ్",
    medChipCaterpillar:"🐛 గొంగళి / Bt & కోరాజెన్",medChipBio:"🦠 ట్రైకోడెర్మా / బయో రక్షణ",medChipWeed:"🌾 కలుపు నియంత్రణ",
    takeLabelPhoto:"📷 బాటిల్ / లేబుల్ ఫోటో తీయండి",uploadLabelPhoto:"🖼 లేబుల్ ఫోటో అప్‌లోడ్",selectedLabelPhoto:"ఎంచుకున్న మందు లేబుల్ ఫోటో",
    labelPhotoHint:"లేబుల్ ఫోటో జోడించబడింది. పైన మందు పేరు టైప్ చేయండి లేదా సమస్యను ఎంచుకుని భద్రతా సూచనలు చూడండి.",
    pesticideHint:"మందు పేరు లేదా దాని మూల పదార్థాన్ని నమోదు చేసి, సాధారణ ఉపయోగం మరియు భద్రతా సూచనలు తెలుసుకోండి.",
    pesticideDisclaimer:"ఇది విద్యాపరమైన భద్రతా మార్గదర్శకం మాత్రమే, అధికారిక సిఫారసు కాదు. పిచికారీకి ముందు CIBRC ఆమోదించిన లేబుల్, వేచి ఉండే సమయం (PHI), PPE ధరించడం మరియు స్థానిక KVK లేదా వ్యవసాయ అధికారి సలహా తప్పనిసరిగా పాటించండి."
  },
  hi: {
    pesticideNav:"AI फसल दवा विश्लेषक",pesticideEyebrow:"फसल की दवा को समझें",pesticideTitle:"AI फसल दवा विश्लेषक",
    pesticideIntro:"फसल, समस्या या सक्रिय तत्व के नाम के अनुसार सुरक्षित दवा श्रेणियाँ, जैव-नियंत्रण विकल्प, विषाक्तता रंग संकेत और छिड़काव सुरक्षा नियम देखें।",
    pesticideTargetLabel:"लक्षित समस्या",pesticideTypeLabel:"दवा की प्राथमिकता",pesticideQueryLabel:"दवा / सक्रिय तत्व (वैकल्पिक)",
    pesticideQueryPh:"जैसे नीम तेल, मैंकोज़ेब, इमिडाक्लोप्रिड, ट्राइकोडर्मा",analyzePesticideBtn:"कीटनाशक और सुरक्षा विश्लेषण करें",
    medOptFungal:"फफूंद धब्बे, ब्लास्ट या झुलसा",medOptSucking:"रस चूसक कीट (माहू, थ्रिप्स, सफेद मक्खी)",medOptCaterpillar:"इल्ली, फली या तना छेदक",
    medOptMildew:"चूर्णिल आसिता या मृदुरोमिल आसिता",medOptWilt:"जड़ सड़न या उकठा रोग",medOptWeed:"खरपतवार (सँकरी या चौड़ी पत्ती)",
    medPrefIntegrated:"समेकित (जैव + पंजीकृत)",medPrefBio:"केवल जैव / जैविक और वनस्पति",medPrefConv:"पंजीकृत सक्रिय तत्व",
    medChipNeem:"🌿 नीम तेल / अज़ादिरेक्टिन",medChipFungal:"🍄 फफूंद / मैंकोज़ेब",medChipSucking:"🪲 रस चूसक / इमिडाक्लोप्रिड",
    medChipCaterpillar:"🐛 इल्ली / Bt व क्लोरैंट्रानिलिप्रोल",medChipBio:"🦠 ट्राइकोडर्मा / जैव सुरक्षा",medChipWeed:"🌾 खरपतवार नियंत्रण",
    takeLabelPhoto:"📷 बोतल / लेबल फोटो लें",uploadLabelPhoto:"🖼 लेबल फोटो अपलोड करें",selectedLabelPhoto:"चयनित दवा लेबल फोटो",
    labelPhotoHint:"लेबल फोटो जुड़ गई है। सुरक्षा मार्गदर्शन देखने के लिए ऊपर सक्रिय तत्व का नाम लिखें या समस्या चुनें।",
    pesticideHint:"दवा का नाम या सक्रिय तत्व लिखकर उसका सामान्य उपयोग और सुरक्षा जाँचें जानें।",
    pesticideDisclaimer:"यह केवल शैक्षिक सुरक्षा मार्गदर्शिका है, आधिकारिक प्रिस्क्रिप्शन नहीं। छिड़काव से पहले CIBRC-अनुमोदित लेबल, प्रतीक्षा अवधि (PHI), सुरक्षा उपकरण (PPE) और स्थानीय KVK या कृषि अधिकारी की सलाह अवश्य लें।"
  }
};
function t(key){ return translations[currentLanguage]?.[key] || droneTranslations[currentLanguage]?.[key] || machineryTranslations[currentLanguage]?.[key] || pesticideTranslations[currentLanguage]?.[key] || translations.en[key] || droneTranslations.en[key] || machineryTranslations.en[key] || pesticideTranslations.en[key] || key; }
function applyLanguage(lang){
  currentLanguage = lang;
  try { localStorage.setItem("smartKrushiLang", lang); } catch {}
  document.documentElement.lang = lang === "te" ? "te" : lang === "hi" ? "hi" : "en";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const value = t(el.dataset.i18n);
    if (value.includes("<br>") || value.includes("<a ")) el.innerHTML = value; else el.textContent = value;
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    el.setAttribute("placeholder", t(el.dataset.i18nPlaceholder));
  });
  if ($("todayDate")) {
    const locale = lang === "te" ? "te-IN" : lang === "hi" ? "hi-IN" : "en-IN";
    $("todayDate").textContent = today.toLocaleDateString(locale, { day: "numeric", month: "short", year: "numeric" });
  }
  updateAccount();
  if (latestWeather) {
    if ($("weatherCondition")) $("weatherCondition").textContent = lang === "te" ? latestWeather.conditionTe : latestWeather.condition;
    if ($("weatherPlace") && latestWeather.placeLabel) {
      $("weatherPlace").textContent = lang === "te"
        ? `${latestWeather.placeLabel} · అనిపించే ఉష్ణోగ్రత ${latestWeather.feelsLike}°C`
        : `${latestWeather.placeLabel} · Feels like ${latestWeather.feelsLike}°C`;
    }
    if ($("weatherNote") && latestWeather.timeLabel) {
      $("weatherNote").textContent = lang === "te"
        ? `Open-Meteo నుండి తాజా వివరాలు · ${latestWeather.timeLabel} స్థానిక సమయం.`
        : `Updated from Open-Meteo. ${latestWeather.timeLabel} local time.`;
    }
  }
  if (typeof renderMarketStatusText === "function") renderMarketStatusText();
  if (typeof lastMarketRecords !== "undefined" && !lastMarketRecords.length) renderMarketPriceRows([]);
  const pestResult = $("pestResult");
  if (lastPlantAnalysis) renderPlantAnalysis(lastPlantAnalysis.data, lastPlantAnalysis.isLocalEstimate);
  else if (pestResult && pestResult.querySelector(".pest-status") && !lastLeafMetrics && $("analyzerSymptom")?.value === "auto") {
    showPestMessage(t("pestHint"));
  }
  renderAiSeasonPlan();
  if (typeof lastPesticideAnalysis === "object" && lastPesticideAnalysis) renderPesticideAnalysis(lastPesticideAnalysis);
  if (typeof activeDemoPreview === "object" && activeDemoPreview) renderDemoModal(activeDemoPreview.group, activeDemoPreview.key);
}
$("languageSelect").addEventListener("change", e => applyLanguage(e.target.value));

const today = new Date();
$("todayDate").textContent = today.toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"});
const money = n => new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(n);
function showToast(message){const el=$("toast");el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),2600);}

// Weather: Open-Meteo public APIs; no API key required.
let latestWeather = null;
const weatherCodes = {0:["Clear sky","☀"],1:["Mainly clear","🌤"],2:["Partly cloudy","⛅"],3:["Overcast","☁"],45:["Fog","🌫"],48:["Rime fog","🌫"],51:["Light drizzle","🌦"],53:["Drizzle","🌦"],55:["Dense drizzle","🌧"],61:["Light rain","🌦"],63:["Rain","🌧"],65:["Heavy rain","🌧"],71:["Light snow","🌨"],73:["Snow","🌨"],75:["Heavy snow","❄"],80:["Rain showers","🌦"],81:["Rain showers","🌧"],82:["Heavy showers","⛈"],95:["Thunderstorm","⛈"],96:["Thunderstorm with hail","⛈"],99:["Severe thunderstorm","⛈"]};
async function loadWeather(city){
  $("weatherCondition").textContent="Loading weather…";
  try{
    const geo=await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`);
    if(!geo.ok) throw new Error("Could not find location");
    const place=(await geo.json()).results?.[0];
    if(!place) throw new Error("Location not found. Try a nearby town or city.");
    const res=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m&timezone=auto`);
    if(!res.ok) throw new Error("Weather service is unavailable");
    const data=await res.json(), c=data.current, info=weatherCodes[c.weather_code]||["Current conditions","🌤"];
    const weatherConditionsTe = { 0: "నిర్మలమైన ఆకాశం", 1: "ప్రధానంగా నిర్మలం", 2: "కొంత మేఘావృతం", 3: "మేఘావృతం", 45: "పొగమంచు", 48: "మంచు పొగమంచు", 51: "తేలికపాటి చిరుజల్లు", 53: "చిరుజల్లు", 55: "దట్టమైన చిరుజల్లు", 61: "తేలికపాటి వర్షం", 63: "వర్షం", 65: "భారీ వర్షం", 71: "తేలికపాటి మంచు", 73: "మంచు", 75: "భారీ మంచు", 80: "వర్షపు జల్లులు", 81: "వర్షపు జల్లులు", 82: "భారీ జల్లులు", 95: "ఉరుములతో కూడిన వర్షం", 96: "వడగళ్లతో ఉరుములతో కూడిన వర్షం", 99: "తీవ్రమైన ఉరుములతో కూడిన వర్షం" };
    const placeLabel = `${place.name}${place.admin1?", "+place.admin1:""}`;
    const feelsLike = Math.round(c.apparent_temperature);
    const timeLabel = data.current.time.replace("T"," ");
    latestWeather = { temp: Math.round(c.temperature_2m), wind: Math.round(c.wind_speed_10m), rain: c.precipitation, condition: info[0], conditionTe: weatherConditionsTe[c.weather_code] || "ప్రస్తుత వాతావరణ పరిస్థితులు", city: place.name, placeLabel, feelsLike, timeLabel };
    $("weatherTemp").textContent=`${latestWeather.temp}°`;
    $("weatherCondition").textContent=currentLanguage === "te" ? latestWeather.conditionTe : info[0];
    $("weatherPlace").textContent=currentLanguage === "te" ? `${placeLabel} · అనిపించే ఉష్ణోగ్రత ${feelsLike}°C` : `${placeLabel} · Feels like ${feelsLike}°C`;
    $("weatherSymbol").textContent=info[1];
    $("humidityValue").textContent=`${c.relative_humidity_2m}%`;
    $("windValue").textContent=`${latestWeather.wind} km/h`;
    $("rainValue").textContent=`${latestWeather.rain} mm`;
    if ($("weatherSummary")) $("weatherSummary").textContent=`${latestWeather.temp}° · ${currentLanguage === "te" ? latestWeather.conditionTe : info[0]}`;
    if ($("weatherLocation")) $("weatherLocation").textContent=place.name;
    $("weatherNote").textContent=currentLanguage === "te" ? `Open-Meteo నుండి తాజా వివరాలు · ${timeLabel} స్థానిక సమయం.` : `Updated from Open-Meteo. ${timeLabel} local time.`;
    renderAiSeasonPlan();
  }catch(err){$("weatherCondition").textContent=currentLanguage === "te" ? "వాతావరణ వివరాలు లభించలేదు" : err.message;$("weatherPlace").textContent=currentLanguage === "te" ? "పేరు సరిచూసి సమీప నగరం ప్రయత్నించండి." : "Check spelling or try a nearby city.";if ($("weatherSummary")) $("weatherSummary").textContent="Unavailable";}
}
$("weatherForm").addEventListener("submit",e=>{e.preventDefault();loadWeather($("weatherCity").value.trim());});
loadWeather("Visakhapatnam");

// Farm economics estimate.
function calculateProfit(){
  const area=+$("farmArea").value,yieldPer=+$("farmYield").value,price=+$("farmPrice").value,costs=+$("farmCosts").value;
  if([area,yieldPer,price,costs].some(v=>v<0)||area===0){showToast("Please enter valid non-negative values and area above zero.");return;}
  const revenue=area*yieldPer*price,net=revenue-costs;
  $("revenueValue").textContent=money(revenue);
  $("profitValue").textContent=(net<0?"−":"")+money(Math.abs(net));
  $("profitValue").style.color=net<0?"#b45b4b":"#2d6843";
}
$("profitForm").addEventListener("submit",e=>{e.preventDefault();calculateProfit();});calculateProfit();

// AI Farming Season Planner (6-step guidance + daily farming advice in Telugu).
const aiStepLabels = {
  en: ["Crop cultivation timing", "Seed sowing guidance", "Fertilizer schedule", "Water management", "Weather alerts", "Harvesting time"],
  te: ["పంట సాగు సమయం", "విత్తన నాటు మార్గదర్శకం", "ఎరువుల షెడ్యూల్", "నీటి నిర్వహణ", "వాతావరణ హెచ్చరికలు", "పంట కోత సమయం"],
  hi: ["फसल बुवाई समय", "बीज बोने का मार्गदर्शन", "उर्वरक अनुसूची", "जल प्रबंधन", "मौसम चेतावनी", "कटाई का समय"]
};

const aiCropPlans = {
  rice: {
    timing: { kharif: "June–July transplanting; 120–145 day crop.", rabi: "Nov–Dec sowing in irrigated tracts.", zaid: "Feb–Mar transplanting where assured canal/bore water exists." },
    sowing: "Treat seeds before nursery sowing; transplant 21–25 day seedlings at 20×15 cm spacing (2–3 seedlings/hill).",
    fertilizer: "Basal P & K + 1/3 N at puddling; split remaining Nitrogen at active tillering (25 days) and panicle initiation (50 days).",
    water: "Maintain 2–5 cm shallow standing water during vegetative growth; drain field 10 days before harvest.",
    harvest: "Harvest when 80–85% of grains turn golden yellow and moisture drops to ~20%; dry grains to 12–14% before storage."
  },
  cotton: {
    timing: { kharif: "June–July onset of monsoon; 150–170 day duration.", rabi: "Oct–Nov only in southern irrigated zones.", zaid: "Feb–Mar irrigated summer cotton in select basins." },
    sowing: "Use certified treated seeds; sow at 90×60 cm spacing and 4–5 cm depth after good soaking rain.",
    fertilizer: "Apply FYM + full Phosphorus at sowing; split Nitrogen & Potash at 30, 60 and 90 days after sowing.",
    water: "Critical stages: square formation, flowering and boll development. Avoid waterlogging during heavy rains.",
    harvest: "Pick fully burst dry bolls in 2–3 clean rounds during dry mornings; store seed cotton away from moisture."
  },
  groundnut: {
    timing: { kharif: "June–July; 105–120 day duration.", rabi: "Oct–Nov post-monsoon.", zaid: "Jan–Feb irrigated Zaid sowing." },
    sowing: "Treat kernels with Trichoderma/fungicide; sow at 30×10 cm spacing at 4–5 cm depth in friable soil.",
    fertilizer: "Basal NPK + Gypsum (500 kg/ha) at pegging/flowering stage for strong pod filling.",
    water: "Maintain light moisture during flowering, pegging and pod development; avoid heavy standing water.",
    harvest: "Harvest when leaves turn yellow and 75% pods show dark inner shell veins; dry pods well to prevent aflatoxin."
  },
  maize: {
    timing: { kharif: "June–July; 95–110 day crop.", rabi: "Oct–Nov mild winter crop.", zaid: "Feb–Mar short-duration hybrids." },
    sowing: "Sow on ridges at 60×20 cm spacing and 3–5 cm depth to protect young plants from excess rain.",
    fertilizer: "Basal P & K + 1/3 N at sowing; top-dress Nitrogen at knee-high (30 days) and tasseling (50 days).",
    water: "Most sensitive at knee-high, tasseling, silking and grain-filling stages; provide ridge-furrow drainage.",
    harvest: "Harvest when husks dry brown and kernels develop a black layer at the base; shell and dry to 12% moisture."
  },
  wheat: {
    timing: { kharif: "Not recommended in wet monsoon.", rabi: "Nov 1–25 optimum sowing; 120–135 day crop.", zaid: "Avoid late heat stress after March." },
    sowing: "Line sow at 20–22.5 cm row spacing and 4–5 cm depth using zero-till or seed drill.",
    fertilizer: "Apply full P & K + half Nitrogen at sowing; top-dress remaining half Nitrogen right after first (CRI) irrigation.",
    water: "Irrigate at Crown Root Initiation (21 days), tillering, booting, flowering and milking stages.",
    harvest: "Harvest when straw turns golden and grains become hard (~14% moisture); avoid shattering losses."
  },
  chickpea: {
    timing: { kharif: "Avoid heavy monsoon regions.", rabi: "Mid-Oct to mid-Nov; 100–115 days.", zaid: "Not suited to peak summer heat." },
    sowing: "Use Rhizobium-treated seed; sow 30×10 cm spacing at 6–8 cm depth on residual soil moisture.",
    fertilizer: "Apply starter NPK + Sulphur at sowing; foliar spray 2% urea/DAP at pre-flowering if needed.",
    water: "Needs minimal water: 1–2 light irrigations at branching and pod-filling stages; never flood.",
    harvest: "Harvest when 80% pods turn straw-brown and seeds rattle inside; thresh after sun-drying."
  },
  greengram: {
    timing: { kharif: "June–July; 65–75 days.", rabi: "Nov–Dec rice-fallow relay crop.", zaid: "Mar–Apr ideal 60–65 day Zaid crop." },
    sowing: "Treat seed with Rhizobium; sow in lines at 30×10 cm spacing and 3–4 cm depth.",
    fertilizer: "Apply basal starter N-P-K (20:40:20 kg/ha) at sowing; avoid excess nitrogen that causes leafy growth.",
    water: "Provide pre-sowing irrigation + 2–3 light irrigations at flowering and pod development in Zaid.",
    harvest: "Pick mature black/brown pods in 2 pickings or harvest when 80% pods mature before shattering."
  },
  watermelon: {
    timing: { kharif: "Avoid heavy rain fruiting.", rabi: "Nov–Dec warm coastal belts.", zaid: "Jan–Mar prime Zaid season; 80–95 days." },
    sowing: "Sow 2–3 seeds per pit/raised bed at 2.0×0.6 m spacing with mulching for moisture & weed control.",
    fertilizer: "Rich FYM + basal NPK in pits; weekly fertigation/top-dressing of Nitrogen & Potash during vine growth & fruiting.",
    water: "Drip irrigation every 2–3 days during flowering and fruit sizing; reduce water 7 days before harvest for sweetness.",
    harvest: "Harvest when tendril near fruit dries, underside spot turns creamy yellow, and tapping sounds dull."
  }
};

// Telugu copies of every planner instruction, kept beside the English source text.
const aiPlanTelugu = {
  rice: {
    timing: { kharif: "జూన్–జూలైలో నాట్లు వేయండి; పంట కాలం 120–145 రోజులు.", rabi: "నీటి పారుదల సౌకర్యం ఉన్న ప్రాంతాల్లో నవంబర్–డిసెంబరులో విత్తండి.", zaid: "కాలువ లేదా బోరు నీరు ఖాయంగా ఉన్నచోట ఫిబ్రవరి–మార్చిలో నాట్లు వేయండి." },
    sowing: "నారుమడిలో విత్తే ముందు విత్తన శుద్ధి చేయండి. 21–25 రోజుల నారును 20×15 సెం.మీ. దూరంలో, ఒక్కో గుంతకు 2–3 మొక్కల చొప్పున నాటండి.",
    fertilizer: "దమ్ము చేసినప్పుడు భాస్వరం, పొటాష్‌తో పాటు నత్రజనిలో మూడో వంతు వేయండి. మిగిలిన నత్రజనిని పిలకలు వేసే దశలో (25 రోజులు), అంకురం ఏర్పడే దశలో (50 రోజులు) విడతలుగా వేయండి.",
    water: "పైరు పెరుగుదల దశలో 2–5 సెం.మీ. మేర పలుచని నీరు ఉంచండి. కోతకు 10 రోజుల ముందు పొలం నుంచి నీటిని తీసివేయండి.",
    harvest: "80–85% గింజలు బంగారు పసుపు రంగుకు మారినప్పుడు కోయండి. తేమ సుమారు 20%కి తగ్గాక కోసి, నిల్వకు ముందు ధాన్యాన్ని 12–14% తేమ వచ్చేలా ఆరబెట్టండి."
  },
  cotton: {
    timing: { kharif: "వర్షాకాలం ప్రారంభమైన జూన్–జూలైలో విత్తండి; పంట కాలం 150–170 రోజులు.", rabi: "దక్షిణ ప్రాంతాల నీటి పారుదల భూముల్లో మాత్రమే అక్టోబర్–నవంబరులో విత్తండి.", zaid: "ఎంచుకున్న నీటి వనరులు ఉన్న ప్రాంతాల్లో ఫిబ్రవరి–మార్చిలో వేసవి పత్తి సాగు చేయండి." },
    sowing: "ధృవీకరించిన శుద్ధి చేసిన విత్తనాలు వాడండి. మంచి వర్షం కురిసిన తర్వాత 90×60 సెం.మీ. ఎడంలో, 4–5 సెం.మీ. లోతులో విత్తండి.",
    fertilizer: "విత్తే సమయంలో పశువుల ఎరువు, పూర్తి భాస్వరం వేయండి. విత్తిన 30, 60, 90 రోజులకు నత్రజని, పొటాష్‌ను విడతలుగా వేయండి.",
    water: "కొమ్మలు ఏర్పడటం, పూత, కాయ పెరుగుదల దశల్లో తేమపై శ్రద్ధ పెట్టండి. భారీ వర్షాలప్పుడు నీరు నిలవకుండా చూడండి.",
    harvest: "కాయలు పూర్తిగా పగిలి ఎండిన తర్వాత పొడి ఉదయాల్లో 2–3 విడతలుగా ఏరండి. పత్తిని తేమ తగలకుండా నిల్వ చేయండి."
  },
  groundnut: {
    timing: { kharif: "జూన్–జూలైలో విత్తండి; పంట కాలం 105–120 రోజులు.", rabi: "వర్షాలు తగ్గిన తర్వాత అక్టోబర్–నవంబరులో విత్తండి.", zaid: "నీటి పారుదల ఉన్నచోట జనవరి–ఫిబ్రవరిలో వేసవి పంటగా విత్తండి." },
    sowing: "విత్తనాలకు ట్రైకోడెర్మా లేదా సిఫారసు చేసిన శిలీంధ్రనాశినితో శుద్ధి చేయండి. మెత్తని నేలలో 30×10 సెం.మీ. ఎడం, 4–5 సెం.మీ. లోతులో విత్తండి.",
    fertilizer: "విత్తే సమయంలో ప్రాథమిక ఎన్‌పీకే ఎరువులు వేయండి. కాయ ఊరే లేదా పూత దశలో హెక్టారుకు 500 కిలోల జిప్సం వేయండి.",
    water: "పూత, కాయ ఊరే దశ, కాయ పెరుగుదల సమయంలో నేలలో తేలికపాటి తేమ ఉంచండి. పొలంలో నీరు నిలవనివ్వకండి.",
    harvest: "ఆకులు పసుపు రంగుకు మారి, 75% కాయల లోపలి పెంకుపై ముదురు గీతలు కనిపించినప్పుడు కోయండి. అఫ్లాటాక్సిన్ నివారణకు కాయలను బాగా ఆరబెట్టండి."
  },
  maize: {
    timing: { kharif: "జూన్–జూలైలో విత్తండి; పంట కాలం 95–110 రోజులు.", rabi: "తేలికపాటి చలిలో అక్టోబర్–నవంబరులో సాగు చేయండి.", zaid: "ఫిబ్రవరి–మార్చిలో స్వల్పకాలిక సంకర రకాలు విత్తండి." },
    sowing: "అధిక వర్షపు నీటి నుంచి మొక్కలను కాపాడేందుకు బోదెలపై 60×20 సె.మీ. ఎడంలో, 3–5 సె.మీ. లోతులో విత్తండి.",
    fertilizer: "విత్తే సమయంలో భాస్వరం, పొటాష్‌తో పాటు నత్రజనిలో మూడో వంతు వేయండి. మొక్క మోకాలి ఎత్తుకు చేరినప్పుడు (30 రోజులు), పూతకు ముందు (50 రోజులు) మిగిలిన నత్రజనిని వేయండి.",
    water: "మోకాలి ఎత్తు, కంకి వచ్చే దశ, పట్టుసీల ఏర్పడే దశ, గింజ నిండే దశల్లో నీటి కొరత రానివ్వకండి. బోదె–కాలువల ద్వారా నీరు బయటకు వెళ్లేలా చూడండి.",
    harvest: "పొత్తులు గోధుమ రంగులో ఎండినప్పుడు, గింజ అడుగున నల్ల పొర ఏర్పడినప్పుడు కోయండి. గింజలు వలిచి 12% తేమ వచ్చేలా ఆరబెట్టండి."
  },
  wheat: {
    timing: { kharif: "అధిక వర్షాలు ఉండే వర్షాకాలంలో గోధుమ సాగు సిఫారసు చేయబడదు.", rabi: "నవంబర్ 1–25 మధ్య విత్తండి; పంట కాలం 120–135 రోజులు.", zaid: "మార్చి తర్వాత ఆలస్యంగా విత్తడం వల్ల వచ్చే అధిక ఉష్ణ ఒత్తిడిని నివారించండి." },
    sowing: "జీరో టిల్ లేదా సీడ్ డ్రిల్‌తో వరుసల మధ్య 20–22.5 సె.మీ. ఎడం, 4–5 సె.మీ. లోతులో విత్తండి.",
    fertilizer: "విత్తే సమయంలో పూర్తి భాస్వరం, పొటాష్‌, సగం నత్రజని వేయండి. తొలి నీటిపారుదల తర్వాత మిగిలిన నత్రజనిని పైపాటుగా వేయండి.",
    water: "వేరు కిరీటం ఏర్పడే దశలో (21 రోజులు), పిలకలు వేసే దశ, బూటింగ్, పూత, గింజ పాలుపోసే దశల్లో నీరు పెట్టండి.",
    harvest: "గడ్డి బంగారు రంగుకు మారి గింజలు గట్టిపడినప్పుడు (సుమారు 14% తేమ) కోయండి. గింజలు రాలిపోకుండా జాగ్రత్త వహించండి."
  },
  chickpea: {
    timing: { kharif: "భారీ వర్షాలు పడే ప్రాంతాల్లో శనగ సాగును నివారించండి.", rabi: "అక్టోబర్ మధ్య నుంచి నవంబర్ మధ్య వరకు విత్తండి; పంట కాలం 100–115 రోజులు.", zaid: "వేసవి అధిక ఉష్ణోగ్రతలకు శనగ అనుకూలం కాదు." },
    sowing: "రైజోబియంతో శుద్ధి చేసిన విత్తనాలు వాడండి. మిగులు నేల తేమలో 30×10 సె.మీ. ఎడంలో, 6–8 సె.మీ. లోతులో విత్తండి.",
    fertilizer: "విత్తే సమయంలో ప్రాథమిక ఎన్‌పీకే, గంధకం వేయండి. అవసరమైతే పూతకు ముందు 2% యూరియా లేదా డీఏపీ ద్రావణాన్ని ఆకులపై పిచికారీ చేయండి.",
    water: "తక్కువ నీటితోనే పండుతుంది. కొమ్మలు వచ్చే, కాయలు నిండే దశల్లో 1–2 తేలికపాటి తడులు ఇవ్వండి; నీటిని ముంచెత్తకండి.",
    harvest: "80% కాయలు గడ్డి రంగులోకి మారి, లోపల గింజలు కదిలే శబ్దం వచ్చినప్పుడు కోయండి. నూర్పిడికి ముందు ఎండలో ఆరబెట్టండి."
  },
  greengram: {
    timing: { kharif: "జూన్–జూలైలో విత్తండి; పంట కాలం 65–75 రోజులు.", rabi: "నవంబర్–డిసెంబరులో వరి కోత తర్వాత మాగాణి పంటగా విత్తండి.", zaid: "మార్చి–ఏప్రిల్‌లో 60–65 రోజుల వేసవి పంటగా విత్తండి." },
    sowing: "రైజోబియంతో విత్తన శుద్ధి చేసి, వరుసల మధ్య 30 సె.మీ., మొక్కల మధ్య 10 సె.మీ. ఎడంలో, 3–4 సె.మీ. లోతులో విత్తండి.",
    fertilizer: "విత్తే సమయంలో ప్రాథమిక నత్రజని–భాస్వరం–పొటాష్‌ (20:40:20 కిలోలు/హెక్టారు) వేయండి. ఆకులు ఎక్కువగా పెరిగేలా అధిక నత్రజని వేయకండి.",
    water: "విత్తే ముందు ఒకసారి నీరు పెట్టండి. వేసవిలో పూత, కాయలు ఏర్పడే దశల్లో 2–3 తేలికపాటి తడులు ఇవ్వండి.",
    harvest: "నల్లగా లేదా గోధుమ రంగుకు మారిన పక్వ కాయలను రెండు విడతలుగా ఏరండి. లేదా 80% కాయలు పక్వానికి రాగానే గింజలు రాలకముందు కోయండి."
  },
  watermelon: {
    timing: { kharif: "కాయలు కాసే సమయంలో అధిక వర్షాలు ఉండే కాలాన్ని నివారించండి.", rabi: "వెచ్చని తీర ప్రాంతాల్లో నవంబర్–డిసెంబరులో సాగు చేయండి.", zaid: "జనవరి–మార్చి ప్రధాన వేసవి సాగు కాలం; పంట కాలం 80–95 రోజులు." },
    sowing: "మల్చింగ్‌తో తేమ, కలుపు నియంత్రణకు 2.0×0.6 మీ. దూరంలో గుంతలు లేదా ఎత్తైన మడులపై ఒక్కో చోట 2–3 విత్తనాలు వేయండి.",
    fertilizer: "గుంతల్లో బాగా కుళ్లిన పశువుల ఎరువు, ప్రాథమిక ఎన్‌పీకే వేయండి. తీగ పెరుగుదల, కాయలు కాసే సమయంలో నత్రజని, పొటాష్‌ను వారానికోసారి ఇవ్వండి.",
    water: "పూత, కాయల పరిమాణం పెరిగే దశల్లో ప్రతి 2–3 రోజులకు బిందు సేద్యం చేయండి. తీపి పెరగడానికి కోతకు 7 రోజుల ముందు నీటిని తగ్గించండి.",
    harvest: "కాయ దగ్గరి పిలక ఎండినప్పుడు, నేలను తాకే వైపు మచ్చ క్రీమ్‌ పసుపు రంగులోకి మారినప్పుడు, తట్టినప్పుడు మందమైన శబ్దం వచ్చినప్పుడు కోయండి."
  }
};

function buildWeatherAlert(season, language = "en"){
  if (language === "te") {
    const seasonAlert = {
      kharif: "అకస్మాత్తుగా భారీ వర్షాలు పడితే పొలపు గట్లు, మురుగు కాలువలు తెరిచి ఉంచండి; వర్షానికి ముందు మందులు పిచికారీ చేయకండి.",
      rabi: "ఉదయం మంచు, పొగమంచు, ఆకస్మిక చలిని గమనించండి; మంచు లేదా చలి హెచ్చరికలప్పుడు తేలికగా నీరు పెట్టండి.",
      zaid: "మధ్యాహ్నం వేడి, పొడి గాలులు ఉండవచ్చు; ఉదయం లేదా సాయంత్రం నీరు పెట్టి, మల్చింగ్‌ వాడండి."
    }[season];
    if (!latestWeather) return seasonAlert;
    const liveParts = [`ప్రస్తుత వాతావరణం (${latestWeather.city}: ${latestWeather.temp}°C, ${latestWeather.conditionTe})`];
    if (latestWeather.rain > 0) liveParts.push("వర్షం పడుతోంది — పిచికారీ వాయిదా వేసి, నీరు బయటకు వెళ్లేలా చూడండి.");
    else if (latestWeather.temp >= 35) liveParts.push("ఎండ ఎక్కువగా ఉంది — ఉదయం 9 గంటలకు ముందుగా లేదా సాయంత్రం 5 తర్వాత నీరు పెట్టండి.");
    else if (latestWeather.wind >= 20) liveParts.push("గాలి వేగంగా ఉంది — మందు పక్క పంటలకు కొట్టుకుపోకుండా పిచికారీ చేయకండి.");
    else liveParts.push("పొలంలో పనులు చేసేందుకు వాతావరణం అనుకూలంగా ఉంది.");
    return `${liveParts.join(" · ")} ${seasonAlert}`;
  }
  const seasonAlert = {
    kharif: "Keep field bunds and drainage channels clear for sudden heavy monsoon showers; avoid spraying before rain.",
    rabi: "Watch for morning dew, fog and sudden cold waves; irrigate lightly during frost/cold alerts.",
    zaid: "High afternoon heat & dry winds expected; irrigate early morning/evening and use mulching."
  }[season];
  if (!latestWeather) return seasonAlert;
  const liveParts = [`Live (${latestWeather.city}: ${latestWeather.temp}°C, ${latestWeather.condition})`];
  if (latestWeather.rain > 0) liveParts.push("Rain detected — postpone pesticide spraying and clear drainage.");
  else if (latestWeather.temp >= 35) liveParts.push("High heat — schedule irrigation before 9 AM or after 5 PM.");
  else if (latestWeather.wind >= 20) liveParts.push("Gusty winds — avoid foliar spraying to prevent drift.");
  else liveParts.push("Conditions steady for field operations.");
  return `${liveParts.join(" · ")} ${seasonAlert}`;
}

function renderAiSeasonPlan(){
  const grid = $("aiPlanGrid");
  if (!grid) return;
  const season = $("aiSeason").value;
  const cropKey = $("aiCrop").value;
  const soilType = $("aiSoilType").value;
  const waterAvailability = $("aiWaterAvailability").value;
  const plan = aiCropPlans[cropKey] || aiCropPlans.rice;
  const language = currentLanguage === "te" ? "te" : "en";
  const soilNames = language === "te"
    ? { alluvial: "ఒండ్రు నేల", black: "నల్ల నేల", red: "ఎర్ర నేల", sandy: "ఇసుక నేల", clay: "బంకమట్టి నేల" }
    : { alluvial: "Alluvial", black: "Black", red: "Red", sandy: "Sandy", clay: "Clay" };
  const waterNames = language === "te"
    ? { high: "సమృద్ధిగా / హామీతో", medium: "మధ్యస్థం", low: "పరిమితం" }
    : { high: "Good / assured", medium: "Moderate", low: "Limited" };
  $("aiPlanContext").textContent = language === "te"
    ? `ఎంచుకున్న వివరాలు · నేల రకం: ${soilNames[soilType]} · నీటి లభ్యత: ${waterNames[waterAvailability]}`
    : `Selected conditions · Soil type: ${soilNames[soilType]} · Water availability: ${waterNames[waterAvailability]}`;
  const titles = aiStepLabels[language];
  const localizedPlan = language === "te" ? aiPlanTelugu[cropKey] : null;
  const items = [
    (localizedPlan?.timing[season] || plan.timing[season]) || (localizedPlan?.timing.kharif || plan.timing.kharif),
    localizedPlan?.sowing || plan.sowing,
    localizedPlan?.fertilizer || plan.fertilizer,
    localizedPlan?.water || plan.water,
    buildWeatherAlert(season, language),
    localizedPlan?.harvest || plan.harvest
  ];
  grid.innerHTML = items.map((text, idx) => `
    <article class="ai-plan-card ${idx === 4 ? "alert-card" : ""}">
      <div class="ai-plan-head">
        <span class="ai-step-num">${idx + 1}</span>
        <strong>${titles[idx]}</strong>
      </div>
      <p>${text}</p>
    </article>
  `).join("");
}

const dailyTeluguAdvice = [
  "ఉదయం 9 గంటలలోపు లేదా సాయంత్రం 5 గంటల తర్వాత మాత్రమే పంటకు నీరు పెట్టండి; మధ్యాహ్నం ఎండలో నీరు ఆవిరైపోతుంది.",
  "విత్తనం నాటే ముందు తప్పకుండా విత్తన శుద్ధి (Seed Treatment) చేయండి — ఇది వేరుకుళ్ళు మరియు ఆరంభ దశ తెగుళ్లను తగ్గిస్తుంది.",
  "నేల పరీక్ష (Soil Health Card) ప్రకారమే యూరియా మరియు డి.ఎ.పి. వాడండి; అవసరానికి మించి నత్రజని వేస్తే చీడపీడలు పెరుగుతాయి.",
  "పొలంలో వాన నీరు నిల్వ ఉండకుండా మురుగునీటి కాలువలను ఎప్పటికప్పుడు శుభ్రంగా ఉంచండి.",
  "వారానికి కనీసం రెండుసార్లు ఆకుల అడుగు భాగాన్ని పరిశీలించండి — రసం పీల్చే పురుగులను ప్రారంభ దశలోనే అరికట్టవచ్చు.",
  "పిచికారీ (Spray) చేసే ముందు గాలి వేగం మరియు వర్ష సూచనను తనిఖీ చేయండి; వర్షం వచ్చే ముందు మందులు చల్లవద్దు.",
  "పంట మార్పిడి (Crop Rotation) మరియు పచ్చిరొట్ట ఎరువులు వేయడం వల్ల నేల సారం పెరిగి రసాయన ఖర్చు తగ్గుతుంది.",
  "వేసవి మరియు జైద్ పంటలలో మల్చింగ్ (Mulching) వాడితే నేల తేమ నిలిచి నీటి ఆదా అవుతుంది మరియు కలుపు తగ్గుతుంది.",
  "పంట కోత తర్వాత ధాన్యాన్ని బాగా ఆరబెట్టి తేమ 12% లోపు ఉన్నప్పుడే గోదాంలో నిల్వ చేయండి.",
  "సందేహాలు ఉన్నప్పుడు సమీప కృషి విజ్ఞాన కేంద్రం (KVK) లేదా మండల వ్యవసాయ అధికారి సలహా తీసుకోండి."
];
let teluguTipIndex = today.getDate() % dailyTeluguAdvice.length;
function renderTeluguDailyAdvice(){
  if ($("dailyTeluguTip")) $("dailyTeluguTip").textContent = dailyTeluguAdvice[teluguTipIndex];
}
$("nextTeluguTip")?.addEventListener("click", () => {
  teluguTipIndex = (teluguTipIndex + 1) % dailyTeluguAdvice.length;
  renderTeluguDailyAdvice();
});
$("aiPlannerForm")?.addEventListener("submit", e => { e.preventDefault(); renderAiSeasonPlan(); });
$("aiSeason")?.addEventListener("change", renderAiSeasonPlan);
$("aiCrop")?.addEventListener("change", renderAiSeasonPlan);
$("aiSoilType")?.addEventListener("change", renderAiSeasonPlan);
$("aiWaterAvailability")?.addEventListener("change", renderAiSeasonPlan);
renderAiSeasonPlan();
renderTeluguDailyAdvice();

// AI Pest & Disease Analyzer: uses /api/analyze-plant when available, plus on-device visual leaf scan & crop symptom engine.
const plantAnalysisEndpoint = "/api/analyze-plant";
let currentPlantImageUrl = "";
let lastLeafMetrics = null;
let lastUploadedFile = null;

const pestDiseaseCatalog = {
  spots: {
    rice: {
      disease: "Rice Blast / Brown Leaf Spot",
      category: "Fungal Foliar Disease",
      severity: "Moderate–High",
      severityTone: "high",
      symptoms: [
        "Spindle/diamond-shaped gray-centered lesions with brown margins (Blast) or oval brown spots",
        "Yellow halo around older leaf lesions; spotting intensifies after humid nights",
        "Lower and mid-canopy leaves dry prematurely in dense patches"
      ],
      problem: "Driven by Magnaporthe oryzae or Bipolaris oryzae under high humidity, excess nitrogen top-dressing, and prolonged leaf wetness.",
      solutions: [
        "Avoid excess urea top-dressing; split nitrogen and maintain balanced potassium.",
        "Drain standing water temporarily if sheath/collar infection is spreading, then re-irrigate.",
        "Scout 10–15 hills; consult local KVK/agri-officer before applying Tricyclazole or Mancozeb."
      ],
      guidance: {
        en: [
          "Collect 3–4 affected leaves in a shaded pouch and verify at your nearest Rythu Bharosa Kendra / KVK.",
          "Keep field bunds weed-free as grassy weeds harbor fungal spores."
        ],
        te: [
          "తెగులు మచ్చలు ఉన్న ఆకులను పరిశీలించి, అధిక యూరియా వేయడం తగ్గించండి.",
          "మందులు పిచికారీ చేసే ముందు స్థానిక KVK లేదా వ్యవసాయ అధికారి నిర్ధారణ తీసుకోండి."
        ]
      }
    },
    groundnut: {
      disease: "Tikka Leaf Spot (Early / Late)",
      category: "Fungal Leaf Spot",
      severity: "Moderate",
      severityTone: "moderate",
      symptoms: [
        "Dark brown to black circular spots on lower leaves with bright yellow halos",
        "Spots coalesce during humid spells, leading to premature leaf drop"
      ],
      problem: "Cercospora fungal leaf spot commonly spreads during warm, humid monsoon conditions.",
      solutions: [
        "Remove heavily infected lower debris and ensure good inter-row airflow.",
        "Avoid evening sprinkler irrigation that keeps leaves wet overnight.",
        "Check KVK guidance for timely Carbendazim / Mancozeb or Chlorothalonil rotation."
      ],
      guidance: {
        en: ["Monitor 30–60 days after sowing when lower canopy humidity peaks."],
        te: ["కింది ఆకులపై నల్లటి మచ్చలు కనిపించిన వెంటనే పొలంలో వ్యాప్తిని తనిఖీ చేయండి."]
      }
    },
    cotton: {
      disease: "Alternaria / Bacterial Leaf Blight",
      category: "Fungal / Bacterial Spot",
      severity: "Moderate",
      severityTone: "moderate",
      symptoms: [
        "Concentric brown target-like rings or angular water-soaked spots along veins",
        "Reddish-purple margins on older leaves with occasional defoliation"
      ],
      problem: "Triggered by splashing rain, potassium deficiency, or humid canopy microclimate.",
      solutions: [
        "Support plant vigor with balanced NPK + foliar potassium if deficient.",
        "Clear waterlogging in furrows and confirm fungal vs. bacterial cause with your agri-officer."
      ],
      guidance: {
        en: ["Inspect lower leaves after rain events; early action protects boll-filling foliage."],
        te: ["వర్షాల తర్వాత కింది ఆకులను పరిశీలించి, నీరు నిల్వ లేకుండా చూడండి."]
      }
    },
    chilli: {
      disease: "Cercospora Frog-Eye / Anthracnose Spot",
      category: "Fungal Leaf & Fruit Disease",
      severity: "Moderate–High",
      severityTone: "high",
      symptoms: [
        "Circular spots with light-gray centers and dark brown borders ('frog-eye' look)",
        "Yellowing around lesions and premature leaf drop in humid beds"
      ],
      problem: "Fungal spore spread from infected crop residue, splash irrigation, or dense nursery/field spacing.",
      solutions: [
        "Pluck and destroy severely spotted lower leaves away from the plot.",
        "Use drip/furrow irrigation instead of overhead watering; verify fungicide choice with KVK."
      ],
      guidance: {
        en: ["Check fruit stalks as well to prevent anthracnose dieback on ripening chillies."],
        te: ["కొమ్మలు ఎండిపోకుండా ఉండేందుకు తెగులు సోకిన ఆకులను పొలం నుండి దూరంగా తొలగించండి."]
      }
    },
    default: {
      disease: "Fungal Leaf Spot / Blight Complex",
      category: "Fungal Foliar Stress",
      severity: "Moderate",
      severityTone: "moderate",
      symptoms: [
        "Brown or dark necrotic spots with faint yellow halos on leaves",
        "Lesions expanding from lower older foliage toward middle leaves"
      ],
      problem: "Common foliar fungal infection favored by morning dew, splash watering, and dense canopy.",
      solutions: [
        "Remove severely infected lower leaves and avoid late-evening overhead watering.",
        "Confirm exact pathogen and safe dosage with a local KVK or agriculture officer."
      ],
      guidance: {
        en: ["Check 10–15 random plants across the field to judge whether spots are spreading upward."],
        te: ["పొలంలో 10–15 మొక్కలను పరిశీలించి మచ్చలు పై ఆకులకు వ్యాపిస్తున్నాయో లేదో చూడండి."]
      }
    }
  },
  yellowing: {
    rice: {
      disease: "Nitrogen / Zinc (Khaira) Deficiency",
      category: "Nutrient Chlorosis",
      severity: "Low–Moderate",
      severityTone: "moderate",
      symptoms: [
        "Pale yellowish-green leaves starting on older leaves (N) or rusty-brown flecks on mid-leaves (Zn)",
        "Stunted tillering in patches, especially in high-pH or waterlogged pockets"
      ],
      problem: "Low available Nitrogen or Zinc lockup in alkaline/flooded soils reducing chlorophyll synthesis.",
      solutions: [
        "Verify with your Soil Health Card pH and nutrient values before top-dressing.",
        "Correct water stagnation and consult KVK on split Urea or 0.5% Zinc Sulphate foliar spray."
      ],
      guidance: {
        en: ["Compare yellowing pattern: uniform lower-leaf yellowing points to N, while rusty mid-leaf patches point to Zn."],
        te: ["కింది ఆకులు పసుపుగా మారితే నత్రజని లోపం, మధ్య ఆకులపై తుప్పు మచ్చలు ఉంటే జింక్ లోపం కావచ్చు."]
      }
    },
    default: {
      disease: "Chlorosis / Micronutrient Imbalance (N, Mg, Fe, Zn)",
      category: "Nutrient & Soil pH Stress",
      severity: "Low–Moderate",
      severityTone: "low",
      symptoms: [
        "Yellowing between green leaf veins (interveinal chlorosis) or uniform pale foliage",
        "Patchy low vigor without distinct fungal spore rings or insect chewing"
      ],
      problem: "Nutrient deficiency or root-zone stress caused by extreme soil pH, waterlogging, or drought.",
      solutions: [
        "Use your Soil Health Card or consult your local KVK to review soil nutrients.",
        "Ensure proper drainage and apply well-rotted compost or KVK-recommended foliar nutrition."
      ],
      guidance: {
        en: ["Check soil pH first—pH above 7.8 or below 5.5 locks out micronutrients even when present."],
        te: ["ముందుగా నేల pH మరియు సాయిల్ హెల్త్ కార్డ్ వివరాలను సరిచూసుకోండి; నీరు నిల్వ లేకుండా చూడండి."]
      }
    }
  },
  curl: {
    chilli: {
      disease: "Thrips / Mite Leaf Curl (Murda Complex)",
      category: "Sucking Pest & Vector Stress",
      severity: "High",
      severityTone: "high",
      symptoms: [
        "Upward boat-shaped curling (thrips) or downward margin curling (mites)",
        "Silvery-brown scarring on leaf underside and stunted flower buds"
      ],
      problem: "Tiny rasping-sucking thrips and broad mites feeding on tender shoots, which can also transmit viral leaf curl.",
      solutions: [
        "Install blue/yellow sticky traps (8–10 per acre) to monitor and reduce adult vectors.",
        "Spray neem oil (1500 ppm) early on; consult KVK if mites vs. thrips require targeted miticide."
      ],
      guidance: {
        en: ["Inspect tender shoot undersides with a hand lens early in the morning."],
        te: ["ఆకుల అడుగు భాగాన్ని పరిశీలించి తామర పురుగులు లేదా నల్లిని గుర్తించి నీలి/పసుపు అంటు అట్టలు పెట్టండి."]
      }
    },
    cotton: {
      disease: "Whitefly / Aphid Sucking Pest & Leaf Curl Risk",
      category: "Sap-Feeding Insect Pest",
      severity: "Moderate–High",
      severityTone: "high",
      symptoms: [
        "Upward/downward leaf cupping with thickened veins and honeydew stickiness",
        "Tiny white flies or green aphids clustered under young leaves; black sooty mold"
      ],
      problem: "Sap-feeding whiteflies, jassids, or aphids weakening shoots and potentially vectoring Cotton Leaf Curl Virus.",
      solutions: [
        "Avoid excess nitrogen fertilizers that produce soft succulent shoots favored by sucking pests.",
        "Use yellow sticky traps and neem-based botanical spray during calm morning/evening hours."
      ],
      guidance: {
        en: ["Check economic threshold (ETL) before spraying chemical insecticides to preserve natural ladybird predators."],
        te: ["మిత్ర పురుగులను కాపాడేందుకు ముందుగా వేప నూనె, పసుపు అంటు అట్టలు ఉపయోగించండి."]
      }
    },
    default: {
      disease: "Sucking Pest / Leaf Curl Stress (Aphids, Thrips, Whiteflies)",
      category: "Sap-Feeding Pest Stress",
      severity: "Moderate",
      severityTone: "moderate",
      symptoms: [
        "Upward or downward curling along tender leaf margins and puckered shoots",
        "Sticky honeydew residue, ants near stems, or tiny pale speckles"
      ],
      problem: "Sap-sucking insects piercing tender foliage and depleting plant sap.",
      solutions: [
        "Check leaf undersides with a hand lens; install yellow/blue sticky traps (6–8/acre).",
        "Use neem-based spray or KVK-recommended control during calm morning/evening hours."
      ],
      guidance: {
        en: ["Avoid spraying during strong midday sun or right before rain."],
        te: ["ముడుచుకున్న ఆకుల అడుగు భాగాన్ని తనిఖీ చేసి, అధిక యూరియా వాడకాన్ని తగ్గించండి."]
      }
    }
  },
  holes: {
    maize: {
      disease: "Fall Armyworm (FAW) / Leaf Feeder",
      category: "Chewing Caterpillar Pest",
      severity: "High",
      severityTone: "high",
      symptoms: [
        "Elongated window-pane scraping on young leaves and ragged shot-holes in the whorl",
        "Sawdust-like moist frass pellets inside the central leaf whorl"
      ],
      problem: "Spodoptera frugiperda larvae feeding inside the maize whorl can rapidly damage the growing point.",
      solutions: [
        "Inspect whorls of 20 plants/acre; crush egg masses and young larvae early.",
        "Use pheromone traps (4–5/acre) and consult KVK on whorl-directed neem/biopesticide (Bt / Metarhizium) application."
      ],
      guidance: {
        en: ["Direct sprays into the central whorl during early morning or late evening when larvae are active."],
        te: ["మొక్కజొన్న సుడిలో రంపపు పొట్టు లాంటి విసర్జన కనిపిస్తే వెంటనే KVK సూచించిన జీవ లేదా సురక్షిత నివారణ చర్యలు చేపట్టండి."]
      }
    },
    default: {
      disease: "Defoliator / Caterpillar / Bollworm Damage",
      category: "Chewing Insect Pest",
      severity: "Moderate–High",
      severityTone: "moderate",
      symptoms: [
        "Irregular chewed holes, skeletonized leaf patches, or notched leaf margins",
        "Dark fecal pellets on leaves or larvae hiding under leaves/whorls at dusk"
      ],
      problem: "Leaf-eating caterpillars (Spodoptera, Helicoverpa, or leaf folders) feeding on active foliage.",
      solutions: [
        "Set up pheromone traps and bird perches (10–12/acre) for natural caterpillar control.",
        "Hand-pick egg masses and use Neem/Bt or KVK-advised control at early larval stages."
      ],
      guidance: {
        en: ["Scout at dusk or early morning when caterpillars emerge to feed on upper leaves."],
        te: ["తెల్లవారుజామున లేదా సాయంత్రం ఆకుల కింద గొంగళి పురుగులు, గుడ్ల సముదాయాలను తనిఖీ చేయండి."]
      }
    }
  },
  powdery: {
    default: {
      disease: "Powdery Mildew",
      category: "Fungal Surface Mildew",
      severity: "Moderate",
      severityTone: "moderate",
      symptoms: [
        "White to ash-gray talcum-like powdery patches on upper leaf surfaces and stems",
        "Affected leaves curl slightly, turn yellow, and dry prematurely"
      ],
      problem: "Dry, warm days paired with cool humid nights trigger powdery mildew spores across pulses, chillies, and vegetables.",
      solutions: [
        "Improve airflow by removing crowded weed growth around field borders.",
        "Consult your agriculture officer regarding wettable sulphur or targeted mildew management (avoid sulphur on hot >35°C afternoons)."
      ],
      guidance: {
        en: ["Treat early when small white specks first appear on lower/middle leaves."],
        te: ["ఆకులపై తెల్లని పొడి లాంటి మచ్చలు కనిపించిన ప్రారంభ దశలోనే వ్యవసాయ అధికారిని సంప్రదించండి."]
      }
    }
  },
  wilt: {
    default: {
      disease: "Root / Collar Rot or Vascular Wilt Risk",
      category: "Soil-Borne Fungal / Moisture Stress",
      severity: "High",
      severityTone: "high",
      symptoms: [
        "Sudden drooping/wilting of green leaves during midday despite moist soil",
        "Browning or soft decay near the stem collar at soil level"
      ],
      problem: "Waterlogging, poor root aeration, or soil-borne Fusarium/Rhizoctonia/Sclerotium fungi blocking water transport.",
      solutions: [
        "Immediately improve field drainage and stop excess flood irrigation.",
        "Uproot and destroy severely wilted plants; discuss Trichoderma-enriched compost drenching with your KVK."
      ],
      guidance: {
        en: ["Split a wilted stem lengthwise near the base—dark brown vascular streaks confirm wilt."],
        te: ["మొక్క ఒక్కసారిగా వాడిపోతే నీరు నిల్వ లేకుండా చూసి, ట్రైకోడెర్మా వాడకంపై KVK సలహా తీసుకోండి."]
      }
    }
  },
  healthy: {
    default: {
      disease: "Healthy Foliage Signature (Low Visible Stress)",
      category: "Foliage Check Passed",
      severity: "Low Risk",
      severityTone: "low",
      symptoms: [
        "Predominantly vibrant green leaf surface with minimal yellowing or necrotic spotting",
        "No major powdery coating or severe lesion clusters detected in the image scan"
      ],
      problem: "Visual leaf pixels indicate good chlorophyll coverage. Continue routine field scouting on leaf undersides.",
      solutions: [
        "Maintain regular morning/evening irrigation and balanced Soil Health Card nutrition.",
        "Keep checking 5–10 plants weekly for early hidden pests on undersides."
      ],
      guidance: {
        en: ["If you still notice hidden insects or root wilting, pick the exact symptom from the dropdown above."],
        te: ["ఆకు ఆరోగ్యంగానే కనిపిస్తోంది; అయినా ఆకుల అడుగు భాగాన్ని వారానికి ఒకసారి తనిఖీ చేస్తూ ఉండండి."]
      }
    }
  }
};

function scanLeafImageMetrics(imgEl) {
  try {
    const size = 96;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return null;
    ctx.drawImage(imgEl, 0, 0, size, size);
    const { data } = ctx.getImageData(0, 0, size, size);
    let leafPixels = 0, green = 0, yellow = 0, brown = 0, pale = 0;

    for (let i = 0; i < data.length; i += 4) {
      const r = data[i], g = data[i + 1], b = data[i + 2], a = data[i + 3];
      if (a < 40) continue;
      // Exclude very dark shadows
      if (r < 22 && g < 22 && b < 22) continue;
      leafPixels++;
      const maxC = Math.max(r, g, b), minC = Math.min(r, g, b);
      if (g > r * 1.06 && g > b * 1.08 && g > 42) {
        green++;
      } else if (r > 125 && g > 110 && b < 115 && Math.abs(r - g) <= 65) {
        yellow++;
      } else if (r > g * 1.1 && r > b * 1.15 && r > 55 && r < 200 && g < 145 && b < 110) {
        brown++;
      } else if (r > 180 && g > 180 && b > 180 && (maxC - minC) < 28) {
        pale++;
      }
    }

    if (!leafPixels) return null;
    const classified = Math.max(1, green + yellow + brown + pale);
    const greenPct = Math.round((green / classified) * 100);
    const yellowPct = Math.round((yellow / classified) * 100);
    const brownPct = Math.round((brown / classified) * 100);
    const palePct = Math.max(0, 100 - greenPct - yellowPct - brownPct);

    let inferredSymptom = "healthy";
    if (brownPct >= 18) inferredSymptom = "spots";
    else if (yellowPct >= 24) inferredSymptom = "yellowing";
    else if (palePct >= 28 && greenPct < 55) inferredSymptom = "powdery";
    else if (greenPct < 55) inferredSymptom = "spots";

    const confidence = inferredSymptom === "healthy"
      ? Math.min(0.92, 0.72 + (greenPct / 400))
      : Math.min(0.91, 0.70 + ((brownPct + yellowPct + palePct) / 250));

    return { greenPct, yellowPct, brownPct, palePct, inferredSymptom, confidence };
  } catch {
    return null;
  }
}

function getLocalAnalyzerResult(cropKey, symptomKey, metrics = null) {
  const effectiveSymptom = (symptomKey && symptomKey !== "auto")
    ? symptomKey
    : (metrics?.inferredSymptom || "spots");
  const group = pestDiseaseCatalog[effectiveSymptom] || pestDiseaseCatalog.spots;
  const entry = group[cropKey] || group.default || pestDiseaseCatalog.spots.default;
  const confidence = metrics?.confidence || (symptomKey !== "auto" ? 0.85 : 0.78);
  return { ...entry, confidence, metrics, effectiveSymptom };
}

function addPestResultSection(container, title, value) {
  if (!value) return;
  const section = document.createElement("section");
  section.className = "pest-result-section";
  const heading = document.createElement("h3");
  heading.textContent = title;
  section.append(heading);
  if (Array.isArray(value)) {
    const list = document.createElement("ul");
    value.forEach(text => { const li = document.createElement("li"); li.textContent = text; list.append(li); });
    section.append(list);
  } else {
    const text = document.createElement("p");
    text.textContent = value;
    section.append(text);
  }
  container.append(section);
}

function showPestMessage(message, state = "") {
  const result = $("pestResult");
  result.replaceChildren();
  result.classList.toggle("is-loading", state === "loading");
  const text = document.createElement("p");
  text.className = "pest-status";
  text.setAttribute("role", state === "error" ? "alert" : "status");
  text.textContent = message;
  result.append(text);
}

let lastPlantAnalysis = null;
const pestResultTe = {
  "Plant Protection Analysis": "మొక్కల రక్షణ విశ్లేషణ",
  "Diagnostic Result": "రోగ నిర్ధారణ ఫలితం",
  "Symptoms to check on plant": "మొక్కలో గమనించాల్సిన లక్షణాలు",
  "Likely cause": "సంభావ్య కారణం",
  "Recommended prevention & safe action": "నివారణ మరియు సురక్షిత చర్యలు",
  "Low Risk": "తక్కువ ప్రమాదం",
  "Low": "తక్కువ",
  "Low–Moderate": "తక్కువ–మధ్యస్థం",
  "Moderate": "మధ్యస్థం",
  "Moderate–High": "మధ్యస్థం–అధికం",
  "High": "అధికం",

  // Spots - Rice
  "Rice Blast / Brown Leaf Spot": "వరి పొట్టుతెగులు / గోధుమ ఆకు మచ్చ",
  "Fungal Foliar Disease": "శిలీంధ్ర ఆకు తెగులు",
  "Spindle/diamond-shaped gray-centered lesions with brown margins (Blast) or oval brown spots": "బూడిద మధ్యభాగం, గోధుమ అంచులతో కుదురు లేదా వజ్రాకార మచ్చలు (పొట్టుతెగులు) లేదా గుండ్రని గోధుమ మచ్చలు కనిపించవచ్చు.",
  "Yellow halo around older leaf lesions; spotting intensifies after humid nights": "పాత ఆకు మచ్చల చుట్టూ పసుపు వలయం కనిపిస్తుంది; తేమ ఎక్కువగా ఉన్న రాత్రుల తర్వాత మచ్చలు పెరుగుతాయి.",
  "Lower and mid-canopy leaves dry prematurely in dense patches": "దట్టమైన ప్రాంతాల్లో దిగువ, మధ్య ఆకులు ముందుగానే ఎండిపోతాయి.",
  "Driven by Magnaporthe oryzae or Bipolaris oryzae under high humidity, excess nitrogen top-dressing, and prolonged leaf wetness.": "అధిక తేమ, మితిమీరిన నత్రజని ఎరువు, ఆకులు ఎక్కువసేపు తడిగా ఉండటం వల్ల Magnaporthe oryzae లేదా Bipolaris oryzae శిలీంధ్రాలు ఈ తెగులుకు కారణమవుతాయి.",
  "Avoid excess urea top-dressing; split nitrogen and maintain balanced potassium.": "యూరియాను అధికంగా వేయవద్దు; నత్రజని ఎరువును విడతలుగా వేసి, పొటాషియం సమతుల్యంగా అందించండి.",
  "Drain standing water temporarily if sheath/collar infection is spreading, then re-irrigate.": "తెగులు వ్యాపిస్తుంటే నిల్వ నీటిని తాత్కాలికంగా బయటకు పంపి, తర్వాత మళ్లీ నీరు పెట్టండి.",
  "Scout 10–15 hills; consult local KVK/agri-officer before applying Tricyclazole or Mancozeb.": "10–15 మొక్కల గుత్తులను పరిశీలించండి; ట్రైసైక్లాజోల్ లేదా మాంకోజెబ్ వాడే ముందు స్థానిక KVK లేదా వ్యవసాయ అధికారిని సంప్రదించండి.",

  // Spots - Groundnut
  "Tikka Leaf Spot (Early / Late)": "వేరుశనగ టిక్కా ఆకు మచ్చ తెగులు",
  "Fungal Leaf Spot": "శిలీంధ్ర ఆకు మచ్చ",
  "Dark brown to black circular spots on lower leaves with bright yellow halos": "కింది ఆకులపై పసుపు వలయంతో కూడిన ముదురు గోధుమ లేదా నలుపు గుండ్రని మచ్చలు.",
  "Spots coalesce during humid spells, leading to premature leaf drop": "తేమ ఎక్కువగా ఉన్నప్పుడు మచ్చలు కలిసిపోయి ఆకులు ముందుగానే రాలిపోతాయి.",
  "Cercospora fungal leaf spot commonly spreads during warm, humid monsoon conditions.": "వెచ్చని, తేమతో కూడిన వర్షాకాలంలో సెర్కోస్పోరా శిలీంధ్ర ఆకు మచ్చ తెగులు వేగంగా వ్యాపిస్తుంది.",
  "Remove heavily infected lower debris and ensure good inter-row airflow.": "తీవ్రంగా దెబ్బతిన్న కింది ఆకులను తొలగించి వరుసల మధ్య గాలి ఆడేలా చూడండి.",
  "Avoid evening sprinkler irrigation that keeps leaves wet overnight.": "రాత్రంతా ఆకులు తడిగా ఉండేలా సాయంత్రం స్ప్రింక్లర్ నీటిపారుదల చేయవద్దు.",
  "Check KVK guidance for timely Carbendazim / Mancozeb or Chlorothalonil rotation.": "కార్బెండజిమ్ / మాంకోజెబ్ లేదా క్లోరోథలోనిల్ మార్పిడి పిచికారీపై KVK సలహా తీసుకోండి.",

  // Spots - Cotton
  "Alternaria / Bacterial Leaf Blight": "పత్తి ఆల్టర్నేరియా / బాక్టీరియల్ ఆకు మచ్చ తెగులు",
  "Fungal / Bacterial Spot": "శిలీంధ్ర / బాక్టీరియా మచ్చ",
  "Concentric brown target-like rings or angular water-soaked spots along veins": "గోధుమ రంగు వలయాకార మచ్చలు లేదా ఈనెల వెంట నీటితో తడిసిన కోణాకార మచ్చలు.",
  "Reddish-purple margins on older leaves with occasional defoliation": "పాత ఆకుల అంచులు ఎరుపు-ఊదా రంగులోకి మారి ఆకులు రాలిపోవచ్చు.",
  "Triggered by splashing rain, potassium deficiency, or humid canopy microclimate.": "వాన జల్లులు, పొటాషియం లోపం లేదా పంటలో అధిక తేమ వల్ల ఇది వస్తుంది.",
  "Support plant vigor with balanced NPK + foliar potassium if deficient.": "పొటాషియం లోపం ఉంటే సమతుల్య NPK మరియు ఆకులపై పొటాషియం పిచికారీ చేయండి.",
  "Clear waterlogging in furrows and confirm fungal vs. bacterial cause with your agri-officer.": "సాళ్లలో నీరు నిల్వ లేకుండా చూసి, ఇది శిలీంధ్రమో లేదా బాక్టీరియానో వ్యవసాయ అధికారితో నిర్ధారించండి.",

  // Spots - Chilli
  "Cercospora Frog-Eye / Anthracnose Spot": "మిరప కప్పకన్ను మచ్చ / కొమ్మ ఎండు తెగులు",
  "Fungal Leaf & Fruit Disease": "శిలీంధ్ర ఆకు & కాయ తెగులు",
  "Circular spots with light-gray centers and dark brown borders ('frog-eye' look)": "లేత బూడిద మధ్యభాగం, ముదురు గోధుమ అంచులతో గుండ్రని మచ్చలు ('కప్పకన్ను' ఆకారం).",
  "Yellowing around lesions and premature leaf drop in humid beds": "మచ్చల చుట్టూ పసుపు రంగు ఏర్పడి ఆకులు ముందుగానే రాలిపోతాయి.",
  "Fungal spore spread from infected crop residue, splash irrigation, or dense nursery/field spacing.": "పాత పంట అవశేషాలు, పైనుండి నీరు చల్లడం లేదా మొక్కలు దగ్గరగా ఉండటం వల్ల ఈ శిలీంధ్రం వ్యాపిస్తుంది.",
  "Pluck and destroy severely spotted lower leaves away from the plot.": "తీవ్రంగా మచ్చలు ఉన్న కింది ఆకులను కోసి పొలం నుండి దూరంగా నాశనం చేయండి.",
  "Use drip/furrow irrigation instead of overhead watering; verify fungicide choice with KVK.": "పైనుండి నీరు చల్లకుండా డ్రిప్ లేదా సాళ్ల ద్వారా నీరు పెట్టండి; మందుల ఎంపికపై KVK సలహా తీసుకోండి.",

  // Spots - Default
  "Fungal Leaf Spot / Blight Complex": "శిలీంధ్ర ఆకు మచ్చ / ఎండు తెగులు",
  "Fungal Foliar Stress": "శిలీంధ్ర ఆకు ఒత్తిడి",
  "Brown or dark necrotic spots with faint yellow halos on leaves": "ఆకులపై లేత పసుపు వలయంతో కూడిన గోధుమ లేదా నలుపు మచ్చలు.",
  "Lesions expanding from lower older foliage toward middle leaves": "కింది పాత ఆకుల నుండి మధ్య ఆకుల వైపు మచ్చలు విస్తరించడం.",
  "Common foliar fungal infection favored by morning dew, splash watering, and dense canopy.": "ఉదయపు మంచు, పైనుండి నీరు చల్లడం మరియు దట్టమైన పంట వల్ల వచ్చే సాధారణ శిలీంధ్ర తెగులు.",
  "Remove severely infected lower leaves and avoid late-evening overhead watering.": "తీవ్రంగా దెబ్బతిన్న కింది ఆకులను తొలగించి, సాయంత్రం ఆకులపై నీరు చల్లడం మానండి.",
  "Confirm exact pathogen and safe dosage with a local KVK or agriculture officer.": "సరైన తెగులు నిర్ధారణ మరియు సురక్షిత మోతాదు కోసం స్థానిక KVK లేదా వ్యవసాయ అధికారిని సంప్రదించండి.",

  // Yellowing - Rice
  "Nitrogen / Zinc (Khaira) Deficiency": "నత్రజని / జింక్ (ఖైరా) పోషక లోపం",
  "Nutrient Chlorosis": "పోషక లోప పసుపు రంగు",
  "Pale yellowish-green leaves starting on older leaves (N) or rusty-brown flecks on mid-leaves (Zn)": "పాత ఆకులు లేత పసుపు-ఆకుపచ్చగా మారడం (నత్రజని) లేదా మధ్య ఆకులపై తుప్పు రంగు మచ్చలు (జింక్).",
  "Stunted tillering in patches, especially in high-pH or waterlogged pockets": "అధిక pH లేదా నీరు నిల్వ ఉన్న చోట్ల పిలకలు సరిగ్గా రాకపోవడం.",
  "Low available Nitrogen or Zinc lockup in alkaline/flooded soils reducing chlorophyll synthesis.": "క్షార లేదా ముంపు నేలల్లో నత్రజని తక్కువగా ఉండటం లేదా జింక్ అందకపోవడం వల్ల పత్రహరితం తగ్గడం.",
  "Verify with your Soil Health Card pH and nutrient values before top-dressing.": "పైపాటు ఎరువు వేసే ముందు మీ సాయిల్ హెల్త్ కార్డ్ pH మరియు పోషక విలువలను సరిచూడండి.",
  "Correct water stagnation and consult KVK on split Urea or 0.5% Zinc Sulphate foliar spray.": "నీటి నిల్వను తొలగించి, యూరియా విడతలు లేదా 0.5% జింక్ సల్ఫేట్ పిచికారీపై KVK సలహా తీసుకోండి.",

  // Yellowing - Default
  "Chlorosis / Micronutrient Imbalance (N, Mg, Fe, Zn)": "క్లోరోసిస్ / సూక్ష్మ పోషక లోపం (N, Mg, Fe, Zn)",
  "Nutrient & Soil pH Stress": "పోషక & నేల pH ఒత్తిడి",
  "Yellowing between green leaf veins (interveinal chlorosis) or uniform pale foliage": "ఆకుపచ్చ ఈనెల మధ్య పసుపు రంగు రావడం లేదా మొత్తం ఆకు పాలిపోవడం.",
  "Patchy low vigor without distinct fungal spore rings or insect chewing": "శిలీంధ్ర మచ్చలు లేదా పురుగులు కొరికిన ఆనవాళ్లు లేకుండా అక్కడక్కడ పెరుగుదల తగ్గడం.",
  "Nutrient deficiency or root-zone stress caused by extreme soil pH, waterlogging, or drought.": "నేల pH ఎక్కువ/తక్కువ కావడం, నీరు నిల్వ ఉండటం లేదా బెట్ట వల్ల వేర్లు పోషకాలను తీసుకోలేకపోవడం.",
  "Use your Soil Health Card or consult your local KVK to review soil nutrients.": "మీ SHC నివేదికతో పై నేల ఆరోగ్య కాలిక్యులేటర్‌లో pH, N, Zn, Fe స్థితిని తనిఖీ చేయండి.",
  "Ensure proper drainage and apply well-rotted compost or KVK-recommended foliar nutrition.": "నీరు బయటకు వెళ్లేలా చూసి, బాగా కుళ్లిన కంపోస్ట్ లేదా KVK సూచించిన పోషకాలను పిచికారీ చేయండి.",

  // Curl - Chilli
  "Thrips / Mite Leaf Curl (Murda Complex)": "తామర పురుగులు / నల్లి ఆకు ముడత (ముర్దా)",
  "Sucking Pest & Vector Stress": "రసం పీల్చే పురుగులు & వైరస్ వాహక ఒత్తిడి",
  "Upward boat-shaped curling (thrips) or downward margin curling (mites)": "ఆకులు పైకి పడవలా ముడుచుకోవడం (తామర) లేదా అంచులు కిందికి ముడుచుకోవడం (నల్లి).",
  "Silvery-brown scarring on leaf underside and stunted flower buds": "ఆకుల అడుగు భాగంలో వెండి-గోధుమ గీతలు మరియు పూత మొగ్గలు ఎదగకపోవడం.",
  "Tiny rasping-sucking thrips and broad mites feeding on tender shoots, which can also transmit viral leaf curl.": "లేత చిగుళ్ల రసం పీల్చే తామర పురుగులు, నల్లి వల్ల ఆకు ముడత వచ్చి వైరస్ వ్యాప్తి చెందే ప్రమాదం ఉంది.",
  "Install blue/yellow sticky traps (8–10 per acre) to monitor and reduce adult vectors.": "పురుగులను పట్టుకోవడానికి ఎకరాకు 8–10 నీలి/పసుపు అంటు అట్టలు అమర్చండి.",
  "Spray neem oil (1500 ppm) early on; consult KVK if mites vs. thrips require targeted miticide.": "ప్రారంభంలో వేప నూనె (1500 ppm) పిచికారీ చేయండి; నల్లి లేదా తామర కోసం KVK సలహా తీసుకోండి.",

  // Curl - Cotton
  "Whitefly / Aphid Sucking Pest & Leaf Curl Risk": "తెల్లదోమ / పేనుబంక & ఆకు ముడత ప్రమాదం",
  "Sap-Feeding Insect Pest": "రసం పీల్చే కీటక సమస్య",
  "Upward/downward leaf cupping with thickened veins and honeydew stickiness": "ఆకులు పైకి/కిందికి గిన్నెలా ముడుచుకుని ఈనెలు మందంగా మారడం, జిగురుగా ఉండటం.",
  "Tiny white flies or green aphids clustered under young leaves; black sooty mold": "లేత ఆకుల కింద చిన్న తెల్లదోమలు లేదా ఆకుపచ్చ పేనుబంక, నల్లటి బూజు కనిపించడం.",
  "Sap-feeding whiteflies, jassids, or aphids weakening shoots and potentially vectoring Cotton Leaf Curl Virus.": "తెల్లదోమ, పచ్చదోమ, పేనుబంక రసం పీల్చడం వల్ల మొక్క బలహీనపడి వైరస్ వ్యాపించవచ్చు.",
  "Avoid excess nitrogen fertilizers that produce soft succulent shoots favored by sucking pests.": "లేత చిగుళ్లు ఎక్కువై పురుగులను ఆకర్షించే అధిక నత్రజని ఎరువులను తగ్గించండి.",
  "Use yellow sticky traps and neem-based botanical spray during calm morning/evening hours.": "ఉదయం లేదా సాయంత్రం ప్రశాంత వేళల్లో పసుపు అంటు అట్టలు, వేప ఆధారిత పిచికారీ వాడండి.",

  // Curl - Default
  "Sucking Pest / Leaf Curl Stress (Aphids, Thrips, Whiteflies)": "రసం పీల్చే పురుగులు / ఆకు ముడత (పేను, తామర, తెల్లదోమ)",
  "Sap-Feeding Pest Stress": "రసం పీల్చే పురుగుల ఒత్తిడి",
  "Upward or downward curling along tender leaf margins and puckered shoots": "లేత ఆకుల అంచులు పైకి లేదా కిందికి ముడుచుకోవడం, చిగుళ్లు వంకరపోవడం.",
  "Sticky honeydew residue, ants near stems, or tiny pale speckles": "ఆకులపై జిగురు పదార్థం, కాండం దగ్గర చీమలు లేదా చిన్న తెల్లని చుక్కలు.",
  "Sap-sucking insects piercing tender foliage and depleting plant sap.": "రసం పీల్చే పురుగులు లేత ఆకుల నుండి సారాన్ని పీల్చి మొక్కను బలహీనపరుస్తాయి.",
  "Check leaf undersides with a hand lens; install yellow/blue sticky traps (6–8/acre).": "ఆకుల అడుగు భాగాన్ని భూతద్దంతో తనిఖీ చేసి ఎకరాకు 6–8 పసుపు/నీలి అంటు అట్టలు పెట్టండి.",
  "Use neem-based spray or KVK-recommended control during calm morning/evening hours.": "చల్లని ఉదయం/సాయంత్రం వేళల్లో వేప నూనె లేదా KVK సూచించిన నియంత్రణ చర్యలు తీసుకోండి.",

  // Holes - Maize
  "Fall Armyworm (FAW) / Leaf Feeder": "కత్తెర పురుగు (Fall Armyworm) / ఆకు తినే పురుగు",
  "Chewing Caterpillar Pest": "ఆకులను కొరికే గొంగళి పురుగు",
  "Elongated window-pane scraping on young leaves and ragged shot-holes in the whorl": "లేత ఆకులపై పొడవాటి గీతలు మరియు సుడిలో చిరిగిన రంధ్రాలు.",
  "Sawdust-like moist frass pellets inside the central leaf whorl": "మొక్క మధ్య సుడిలో తడి రంపపు పొట్టు లాంటి పురుగు విసర్జన కనిపించడం.",
  "Spodoptera frugiperda larvae feeding inside the maize whorl can rapidly damage the growing point.": "మొక్కజొన్న సుడిలో ఉండే ఫాల్ ఆర్మీవార్మ్ లార్వా పెరుగుతున్న భాగాన్ని త్వరగా నాశనం చేస్తుంది.",
  "Inspect whorls of 20 plants/acre; crush egg masses and young larvae early.": "ఎకరాకు 20 మొక్కల సుడులను పరిశీలించి గుడ్ల సముదాయాలను, చిన్న లార్వాలను తొలగించండి.",
  "Use pheromone traps (4–5/acre) and consult KVK on whorl-directed neem/biopesticide (Bt / Metarhizium) application.": "ఎకరాకు 4–5 లింగాకర్షక బుట్టలు పెట్టి, సుడిలో వేప/జీవ పురుగుమందు (Bt / మెటారైజియం) వాడకంపై KVK సలహా తీసుకోండి.",

  // Holes - Default
  "Defoliator / Caterpillar / Bollworm Damage": "ఆకు తినే గొంగళి పురుగు / కాయతొలుచు పురుగు నష్టం",
  "Chewing Insect Pest": "ఆకు కొరికే పురుగు",
  "Irregular chewed holes, skeletonized leaf patches, or notched leaf margins": "ఆకులపై అస్తవ్యస్తమైన రంధ్రాలు, ఈనెలు మాత్రమే మిగలడం లేదా కొరికిన అంచులు.",
  "Dark fecal pellets on leaves or larvae hiding under leaves/whorls at dusk": "ఆకులపై నల్లటి విసర్జన లేదా సాయంత్రం వేళ ఆకుల కింద దాక్కున్న పురుగులు.",
  "Leaf-eating caterpillars (Spodoptera, Helicoverpa, or leaf folders) feeding on active foliage.": "ఆకులను తినే గొంగళి పురుగులు (స్పోడోప్టెరా, హెలికోవర్పా, ఆకుముడత) పంటను ఆశించడం.",
  "Set up pheromone traps and bird perches (10–12/acre) for natural caterpillar control.": "సహజ నియంత్రణ కోసం లింగాకర్షక బుట్టలు, ఎకరాకు 10–12 పక్షి స్థావరాలు ఏర్పాటు చేయండి.",
  "Hand-pick egg masses and use Neem/Bt or KVK-advised control at early larval stages.": "గుడ్ల సముదాయాలను తొలగించి, ప్రారంభ దశలో వేప/Bt లేదా KVK సూచించిన మందులు వాడండి.",

  // Powdery Mildew
  "Powdery Mildew": "బూడిద తెగులు (Powdery Mildew)",
  "Fungal Surface Mildew": "శిలీంధ్ర బూజు తెగులు",
  "White to ash-gray talcum-like powdery patches on upper leaf surfaces and stems": "ఆకుల పైభాగంలో, కాండంపై తెల్లని లేదా బూడిద రంగు పొడి లాంటి పూత.",
  "Affected leaves curl slightly, turn yellow, and dry prematurely": "సోకిన ఆకులు కొద్దిగా ముడుచుకుని, పసుపు రంగులోకి మారి ముందుగానే ఎండిపోతాయి.",
  "Dry, warm days paired with cool humid nights trigger powdery mildew spores across pulses, chillies, and vegetables.": "పగలు వెచ్చగా ఉండి రాత్రి చల్లని తేమ ఉంటే పప్పుధాన్యాలు, మిరప, కూరగాయల్లో బూడిద తెగులు వస్తుంది.",
  "Improve airflow by removing crowded weed growth around field borders.": "పొలం గట్ల చుట్టూ ఉన్న కలుపును తొలగించి గాలి బాగా ఆడేలా చూడండి.",
  "Consult your agriculture officer regarding wettable sulphur or targeted mildew management (avoid sulphur on hot >35°C afternoons).": "నీటిలో కరిగే గంధకం (Wettable Sulphur) లేదా తెగులు నివారణపై వ్యవసాయ అధికారి సలహా తీసుకోండి (>35°C ఎండలో వాడవద్దు).",

  // Wilt
  "Root / Collar Rot or Vascular Wilt Risk": "వేరుకుళ్లు / కాండం కుళ్లు లేదా ఎండు తెగులు ప్రమాదం",
  "Soil-Borne Fungal / Moisture Stress": "నేల ద్వారా వచ్చే శిలీంధ్ర / తేమ ఒత్తిడి",
  "Sudden drooping/wilting of green leaves during midday despite moist soil": "నేలలో తేమ ఉన్నప్పటికీ మధ్యాహ్నం సమయంలో ఆకుపచ్చ ఆకులు అకస్మాత్తుగా వడలిపోవడం.",
  "Browning or soft decay near the stem collar at soil level": "నేల మట్టంలో కాండం మొదలు వద్ద గోధుమ రంగు మారడం లేదా మెత్తగా కుళ్లిపోవడం.",
  "Waterlogging, poor root aeration, or soil-borne Fusarium/Rhizoctonia/Sclerotium fungi blocking water transport.": "నీరు నిల్వ ఉండటం, వేర్లకు గాలి అందకపోవడం లేదా ఫ్యుసేరియం/రైజోక్టోనియా శిలీంధ్రాలు నీటి సరఫరాను అడ్డుకోవడం.",
  "Immediately improve field drainage and stop excess flood irrigation.": "వెంటనే పొలంలో మురుగునీటి కాలువలు సరిచేసి అధిక నీటి పారుదల ఆపండి.",
  "Uproot and destroy severely wilted plants; discuss Trichoderma-enriched compost drenching with your KVK.": "తీవ్రంగా వాడిన మొక్కలను పీకి నాశనం చేయండి; ట్రైకోడెర్మా కలిపిన కంపోస్ట్/డ్రెంచింగ్ పై KVK సలహా తీసుకోండి.",

  // Healthy
  "Healthy Foliage Signature (Low Visible Stress)": "ఆరోగ్యకరమైన ఆకు స్థితి (తక్కువ ఒత్తిడి)",
  "Foliage Check Passed": "ఆకు ఆరోగ్య తనిఖీ బాగుంది",
  "Predominantly vibrant green leaf surface with minimal yellowing or necrotic spotting": "చాలా తక్కువ పసుపు లేదా మచ్చలతో ఎక్కువగా ఆరోగ్యకరమైన ఆకుపచ్చ ఆకు.",
  "No major powdery coating or severe lesion clusters detected in the image scan": "చిత్ర స్కాన్‌లో పెద్ద బూజు పూత లేదా తీవ్రమైన తెగులు మచ్చలు గుర్తించబడలేదు.",
  "Visual leaf pixels indicate good chlorophyll coverage. Continue routine field scouting on leaf undersides.": "ఆకులో పత్రహరితం బాగుంది. సాధారణ పొల పరిశీలన కొనసాగించండి.",
  "Maintain regular morning/evening irrigation and balanced Soil Health Card nutrition.": "క్రమమైన ఉదయం/సాయంత్రం నీటిపారుదల మరియు సాయిల్ హెల్త్ కార్డ్ ప్రకారం పోషకాలను కొనసాగించండి.",
  "Keep checking 5–10 plants weekly for early hidden pests on undersides.": "ఆకుల అడుగు భాగాన దాగి ఉండే పురుగుల కోసం వారానికి 5–10 మొక్కలను తనిఖీ చేయండి."
};
function pestText(value) { return currentLanguage === "te" ? (pestResultTe[value] || value) : value; }

function renderPlantAnalysis(data, isLocalEstimate = false) {
  lastPlantAnalysis = { data, isLocalEstimate };
  const isTe = currentLanguage === "te";
  const result = $("pestResult");
  result.replaceChildren();
  result.classList.remove("is-loading");

  if (isLocalEstimate) {
    const notice = document.createElement("div");
    notice.className = "pest-demo-notice";
    notice.setAttribute("role", "status");
    const badge = document.createElement("strong");
    badge.textContent = isTe
      ? (data.metrics ? "AI ఫోటో + లక్షణాల ఆధారిత అంచనా" : "AI లక్షణాల ఆధారిత అంచనా")
      : (data.metrics ? "ON-DEVICE AI VISUAL + SYMPTOM ESTIMATE" : "AI SYMPTOM DIAGNOSTIC ESTIMATE");
    const copy = document.createElement("span");
    copy.textContent = isTe
      ? (data.metrics
        ? "అప్‌లోడ్ చేసిన ఆకు రంగు నమూనా మరియు ఎంచుకున్న పంట/లక్షణాల ఆధారంగా స్థానికంగా విశ్లేషించబడింది. KVK లేదా వ్యవసాయ అధికారితో నిర్ధారించండి."
        : "పంట మరియు లక్షణాల ఆధారంగా రూపొందించిన ప్రాథమిక అంచనా. స్పష్టమైన ఆకు ఫోటోను అప్‌లోడ్ చేసి, KVK లేదా వ్యవసాయ అధికారితో నిర్ధారించండి.")
      : (data.metrics
        ? "Analyzed leaf color distribution & selected crop/symptom locally (no external /api/analyze-plant server connected). Verify with a KVK or agriculture officer."
        : "Generated from crop & symptom patterns. Upload a clear leaf photo for visual foliage scanning and verify with a KVK or agriculture officer.");
    notice.append(badge, copy);
    result.append(notice);
  }

  // Structured Report Header
  const head = document.createElement("div");
  head.className = "analyzer-report-head";
  const titleWrap = document.createElement("div");
  titleWrap.className = "analyzer-report-title";
  const cat = document.createElement("span");
  cat.className = "analyzer-type-tag";
  cat.textContent = pestText(data.category || "Plant Protection Analysis");
  const h3 = document.createElement("h3");
  h3.textContent = pestText(data.disease || "Diagnostic Result");
  titleWrap.append(cat, h3);

  const badges = document.createElement("div");
  badges.className = "analyzer-badges";
  if (data.severity) {
    const sev = document.createElement("span");
    const tone = data.severityTone || (/high/i.test(data.severity) ? "high" : /low/i.test(data.severity) ? "low" : "moderate");
    sev.className = `analyzer-severity-pill is-${tone}`;
    sev.textContent = isTe ? `తీవ్రత: ${pestText(data.severity)}` : `Severity: ${data.severity}`;
    badges.append(sev);
  }
  if (data.confidence != null) {
    const conf = document.createElement("span");
    conf.className = "analyzer-conf-pill";
    conf.textContent = `${isTe ? "సరిపోలిక" : "Match"} ${Math.round(Number(data.confidence) * 100)}%`;
    badges.append(conf);
  }
  head.append(titleWrap, badges);
  result.append(head);

  // Visual Leaf Pixel Scan Metrics (when a photo was scanned)
  if (data.metrics) {
    const m = data.metrics;
    const scanCard = document.createElement("div");
    scanCard.className = "leaf-scan-card";
    scanCard.innerHTML = `
      <div class="leaf-scan-card-head">
        <span>${isTe ? "🍃 దృశ్య ఆకు స్కాన్ వివరాలు" : "🍃 Visual Leaf Scan Breakdown"}</span>
        <span>${isTe ? (m.greenPct >= 65 ? "ఎక్కువగా ఆరోగ్యకరమైన ఆకు" : "ఒత్తిడి సంకేతాలు గుర్తించబడ్డాయి") : (m.greenPct >= 65 ? "Mostly Green Canopy" : "Visible Stress Signature")}</span>
      </div>
      <div class="leaf-scan-grid">
        <div class="leaf-scan-metric">
          <div class="leaf-scan-metric-row"><span>${isTe ? "ఆరోగ్యకరమైన ఆకుపచ్చ" : "Healthy Green"}</span><span>${m.greenPct}%</span></div>
          <div class="leaf-scan-track"><div class="leaf-scan-fill is-green" style="width:${m.greenPct}%"></div></div>
        </div>
        <div class="leaf-scan-metric">
          <div class="leaf-scan-metric-row"><span>${isTe ? "పసుపు రంగు / క్లోరోసిస్" : "Yellowing / Chlorosis"}</span><span>${m.yellowPct}%</span></div>
          <div class="leaf-scan-track"><div class="leaf-scan-fill is-yellow" style="width:${m.yellowPct}%"></div></div>
        </div>
        <div class="leaf-scan-metric">
          <div class="leaf-scan-metric-row"><span>${isTe ? "గోధుమ మచ్చలు / గాయాలు" : "Brown Spots / Lesions"}</span><span>${m.brownPct}%</span></div>
          <div class="leaf-scan-track"><div class="leaf-scan-fill is-brown" style="width:${m.brownPct}%"></div></div>
        </div>
        <div class="leaf-scan-metric">
          <div class="leaf-scan-metric-row"><span>${isTe ? "తెల్లని / బూజు ప్రాంతాలు" : "Pale / Powdery Zones"}</span><span>${m.palePct}%</span></div>
          <div class="leaf-scan-track"><div class="leaf-scan-fill is-pale" style="width:${m.palePct}%"></div></div>
        </div>
      </div>
    `;
    result.append(scanCard);
  }

  addPestResultSection(result, pestText("Symptoms to check on plant"), data.symptoms?.map(pestText));
  addPestResultSection(result, pestText("Likely cause"), pestText(data.problem));
  addPestResultSection(result, pestText("Recommended prevention & safe action"), data.solutions?.map(pestText));
  if (isTe) addPestResultSection(result, "రైతులకు సూచనలు", data.guidance?.te);
  else addPestResultSection(result, "Farmer guidance · English", data.guidance?.en);

  if (!result.children.length) showPestMessage(isTe ? "ఫలితాలు లభించలేదు. దయచేసి మరో స్పష్టమైన ఫోటో లేదా లక్షణం ప్రయత్నించండి." : "No usable findings returned. Please try another clear photo or symptom.", "error");
}

function runSymptomAnalyzer(showToastAlert = false) {
  const cropKey = $("analyzerCrop")?.value || "rice";
  const symptomKey = $("analyzerSymptom")?.value || "auto";
  if (symptomKey === "auto" && !lastLeafMetrics) {
    const fallback = getLocalAnalyzerResult(cropKey, "spots", null);
    renderPlantAnalysis(fallback, true);
    if (showToastAlert) showToast(currentLanguage === "te" ? "ఖచ్చితమైన నిర్ధారణ కోసం లక్షణాన్ని ఎంచుకోండి లేదా ఆకు ఫోటో అప్‌లోడ్ చేయండి." : "Select a symptom or upload a leaf photo for targeted diagnosis.");
    return;
  }
  const result = getLocalAnalyzerResult(cropKey, symptomKey, lastLeafMetrics);
  renderPlantAnalysis(result, true);
}

async function analyzePlantImage(file) {
  const isTe = currentLanguage === "te";
  if (!file) return;
  if (!file.type.startsWith("image/")) return showPestMessage(isTe ? "దయచేసి చిత్రం (image) ఫైల్ ఎంచుకోండి." : "Please choose an image file.", "error");
  if (file.size > 10 * 1024 * 1024) return showPestMessage(isTe ? "దయచేసి 10 MB కంటే తక్కువ సైజు ఉన్న ఫోటో ఎంచుకోండి." : "Please choose an image smaller than 10 MB.", "error");
  if (currentPlantImageUrl) URL.revokeObjectURL(currentPlantImageUrl);
  currentPlantImageUrl = URL.createObjectURL(file);
  lastUploadedFile = file;
  const imgEl = $("plantImage");
  imgEl.src = currentPlantImageUrl;
  $("plantImagePreview").hidden = false;
  if ($("plantPhotoName")) $("plantPhotoName").textContent = file.name || t("selectedLeafPhoto");
  showPestMessage(isTe ? "ఆకు ఫోటోను స్కాన్ చేసి లక్షణాలను విశ్లేషిస్తున్నాము…" : "Scanning leaf image & analyzing symptoms…", "loading");

  // Wait for image decode to perform client-side foliage scan
  await new Promise(resolve => {
    if (imgEl.complete) resolve();
    else {
      imgEl.onload = resolve;
      imgEl.onerror = resolve;
    }
  });
  lastLeafMetrics = scanLeafImageMetrics(imgEl);

  const cropKey = $("analyzerCrop")?.value || "rice";
  const symptomKey = $("analyzerSymptom")?.value || "auto";
  if (lastLeafMetrics && symptomKey === "auto") {
    const inferred = lastLeafMetrics.inferredSymptom;
    document.querySelectorAll(".symptom-chip").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.symptom === inferred);
    });
  }

  const formData = new FormData();
  formData.append("image", file, file.name || "plant-photo.jpg");
  formData.append("crop", cropKey);
  formData.append("symptom", symptomKey);

  try {
    const response = await fetch(plantAnalysisEndpoint, { method: "POST", body: formData });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      if (response.status === 404 || response.status === 405 || response.status === 501) {
        renderPlantAnalysis(getLocalAnalyzerResult(cropKey, symptomKey, lastLeafMetrics), true);
        return;
      }
      throw new Error(payload.error || `Analysis failed (${response.status}).`);
    }
    const apiResult = payload.result || payload;
    if (lastLeafMetrics && !apiResult.metrics) apiResult.metrics = lastLeafMetrics;
    renderPlantAnalysis(apiResult, false);
  } catch (error) {
    if (error instanceof TypeError) {
      renderPlantAnalysis(getLocalAnalyzerResult(cropKey, symptomKey, lastLeafMetrics), true);
      return;
    }
    showPestMessage(error.message || "Could not analyze this photo. Please try again.", "error");
  }
}

$("pestAnalyzerForm")?.addEventListener("submit", e => {
  e.preventDefault();
  runSymptomAnalyzer(true);
});
$("analyzerCrop")?.addEventListener("change", () => {
  if ($("analyzerSymptom")?.value !== "auto" || lastLeafMetrics) runSymptomAnalyzer(false);
});
$("analyzerSymptom")?.addEventListener("change", e => {
  const val = e.target.value;
  document.querySelectorAll(".symptom-chip").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.symptom === val);
  });
  if (val !== "auto" || lastLeafMetrics) runSymptomAnalyzer(false);
});
document.querySelectorAll(".symptom-chip").forEach(btn => {
  btn.addEventListener("click", () => {
    const sym = btn.dataset.symptom;
    if ($("analyzerSymptom")) $("analyzerSymptom").value = sym;
    document.querySelectorAll(".symptom-chip").forEach(b => b.classList.toggle("active", b === btn));
    runSymptomAnalyzer(false);
  });
});

$("plantCameraInput").addEventListener("change", e => { analyzePlantImage(e.target.files[0]); e.target.value = ""; });
$("plantGalleryInput").addEventListener("change", e => { analyzePlantImage(e.target.files[0]); e.target.value = ""; });
$("removePlantImage").addEventListener("click", () => {
  if (currentPlantImageUrl) URL.revokeObjectURL(currentPlantImageUrl);
  currentPlantImageUrl = "";
  lastLeafMetrics = null;
  lastUploadedFile = null;
  $("plantImage").removeAttribute("src");
  $("plantImagePreview").hidden = true;
  if ($("analyzerSymptom")?.value !== "auto") {
    runSymptomAnalyzer(false);
  } else {
    document.querySelectorAll(".symptom-chip").forEach(b => b.classList.remove("active"));
    showPestMessage(t("pestHint"));
  }
});

// AI Medicine Analyzer (local active-ingredient reference guide)
let lastPesticideAnalysis = null;
let currentPesticideImageUrl = "";
let pesticideOcrWorkerPromise = null;
let pesticidePhotoScanId = 0;
let lastPesticideOcrText = "";
let pesticideDemoMode = false;

const pesticideKnowledgeBase = {
  neem: {
    match: /(neem|azadirachtin|nimbecidine|వేప|అజాడిరాక్టిన్|नीम)/i,
    band: "green",
    bandLabel: { en: "Green Triangle · Botanical / Low Toxicity", te: "ఆకుపచ్చ త్రిభుజం · తక్కువ విషపూరితం (వృక్షజన్య)", hi: "हरा त्रिकोण · कम विषाक्तता (वनस्पति)" },
    category: { en: "Botanical Bio-Insecticide", te: "వృక్షజన్య జీవ పురుగుమందు", hi: "वानस्पतिक जैव-कीटनाशक" },
    title: { en: "Azadirachtin / Neem Oil (Botanical Repellent)", te: "అజాడిరాక్టిన్ / వేప నూనె (సహజ నివారిణి)", hi: "अज़ादिरेक्टिन / नीम तेल" },
    targets: {
      en: ["Early-stage aphids, whiteflies, thrips, jassids, and young chewing larvae."],
      te: ["ప్రారంభ దశలోని పేనుబంక, తెల్లదోమ, తామర పురుగులు మరియు చిన్న గొంగళి పురుగులు."]
    },
    options: {
      en: [
        "Bio-botanical option: Azadirachtin 1500 ppm or 3000 ppm neem-based emulsifiable formulations.",
        "Works best as a preventive or early-threshold spray before pest populations multiply."
      ],
      te: [
        "జీవ-వృక్షజన్య ఎంపిక: అజాడిరాక్టిన్ 1500 ppm లేదా 3000 ppm వేప ఆధారిత మందులు.",
        "పురుగుల ఉధృతి పెరగకముందే ప్రారంభ దశలో పిచికారీ చేస్తే మెరుగైన ఫలితం ఉంటుంది."
      ]
    },
    safety: {
      en: [
        "Spray during cool morning or evening hours to avoid leaf scorch and protect honeybees.",
        "Do not mix indiscriminately with strong alkaline sprays (such as Bordeaux mixture) without a jar test.",
        "Confirm label ppm strength and crop compatibility with your local KVK or dealer."
      ],
      te: [
        "ఆకులు మాడిపోకుండా మరియు తేనెటీగల రక్షణ కోసం ఉదయం లేదా సాయంత్రం చల్లని వేళల్లో పిచికారీ చేయండి.",
        "బోర్డో మిశ్రమం వంటి క్షార ద్రావణాలతో కలిపే ముందు పరీక్షించండి.",
        "మీ పంటకు తగిన ppm మోతాదును KVK లేదా వ్యవసాయ అధికారి వద్ద నిర్ధారించుకోండి."
      ]
    }
  },
  bio: {
    match: /(trichoderma|pseudomonas|beauveria|metarhizium|bacillus|\bbt\b|bio|ట్రైకోడెర్మా|బయో|ट्राइकोडर्मा)/i,
    band: "green",
    bandLabel: { en: "Green Triangle · Bio-Control Agent", te: "ఆకుపచ్చ త్రిభుజం · జీవ నియంత్రణ", hi: "हरा त्रिकोण · जैव-नियंत्रण" },
    category: { en: "Microbial Bio-Shield", te: "సూక్ష్మజీవ రక్షణ మందు", hi: "सूक्ष्मजीव जैव-रक्षक" },
    title: { en: "Trichoderma / Pseudomonas / Bt Bio-Formulations", te: "ట్రైకోడెర్మా / సూడోమోనాస్ / Bt జీవ మందులు", hi: "ट्राइकोडर्मा / स्यूडोमोनास / Bt जैव-दवाएँ" },
    targets: {
      en: ["Trichoderma & Pseudomonas target soil-borne wilt and root rot; Bacillus thuringiensis (Bt) & Beauveria target caterpillars and soft-bodied pests."],
      te: ["ట్రైకోడెర్మా, సూడోమోనాస్ నేల ద్వారా వచ్చే వాడు మరియు వేరు కుళ్లు తెగుళ్లను నియంత్రిస్తాయి; Bt మరియు బ్యూవేరియా గొంగళి పురుగులపై పనిచేస్తాయి."]
    },
    options: {
      en: [
        "Seed treatment / soil drench with well-decomposed farmyard manure (FYM) for Trichoderma viride or Pseudomonas fluorescens.",
        "Foliar spray of Bacillus thuringiensis (Bt) for young caterpillars without harming beneficial predators."
      ],
      te: [
        "విత్తన శుద్ధి లేదా బాగా చివికిన పశువుల ఎరువుతో కలిపి ట్రైకోడెర్మా విరిడే లేదా సూడోమోనాస్ వాడకం.",
        "మిత్ర పురుగులకు హాని కలగకుండా చిన్న గొంగళి పురుగుల నియంత్రణకు Bt పిచికారీ."
      ]
    },
    safety: {
      en: [
        "Never tank-mix live bio-agents (Trichoderma, Pseudomonas, Bt) with chemical fungicides or bactericides.",
        "Store bio-formulations away from direct sunlight and check expiry date & CFU count on the packet.",
        "Verify strain suitability for your soil and crop with a KVK specialist."
      ],
      te: [
        "ట్రైకోడెర్మా, సూడోమోనాస్, Bt వంటి జీవ మందులను రసాయన ఫంగిసైడ్లతో ఎప్పుడూ కలిపి పిచికారీ చేయవద్దు.",
        "ఎండ తగలని చల్లని చోట నిల్వ చేసి ప్యాకెట్ గడువు తేదీ మరియు CFU వివరాలను చూడండి.",
        "మీ నేల మరియు పంటకు సరైన రకాన్ని KVK నిపుణులతో నిర్ధారించుకోండి."
      ]
    }
  },
  fungal: {
    match: /(mancozeb|carbendazim|tricyclazole|azoxystrobin|copper|hexaconazole|propiconazole|fungal|blight|blast|మాంకోజెబ్|ఫంగల్|मैंकोज़ेब)/i,
    band: "blue",
    bandLabel: { en: "Blue / Green Triangle · Check Exact Label", te: "నీలం / ఆకుపచ్చ త్రిభుజం · లేబుల్ చూడండి", hi: "नीला / हरा त्रिकोण · लेबल जाँचें" },
    category: { en: "Fungicide & Disease Control", te: "ఫంగిసైడ్ · తెగుళ్ల నియంత్రణ", hi: "फफूंदनाशी मार्गदर्शन" },
    title: { en: "Fungal Spot, Blast & Blight Management", te: "ఆకు మచ్చలు, బ్లాస్ట్ & బ్లైట్ నియంత్రణ మందులు", hi: "पत्ती धब्बा, ब्लास्ट व झुलसा प्रबंधन" },
    targets: {
      en: ["Leaf spots, paddy blast, sheath blight, anthracnose, and early/late blight."],
      te: ["ఆకు మచ్చలు, వరి అగ్గితెగులు (బ్లాస్ట్), పొట్ట కుళ్లు మరియు ఆకు మాడు తెగుళ్లు."]
    },
    options: {
      en: [
        "Bio/preventive: Pseudomonas fluorescens or Copper-based protectants (where crop-safe).",
        "Registered fungicide classes to verify with KVK: Contact protectants (Mancozeb) or systemic actives (Tricyclazole for paddy blast, Azoxystrobin / Tebuconazole blends) rotated to prevent resistance."
      ],
      te: [
        "జీవ/నివారణ: సూడోమోనాస్ ఫ్లోరోసెన్స్ లేదా పంటకు సురక్షితమైన కాపర్ ఆధారిత రక్షణ మందులు.",
        "KVK సలహాతో నిర్ధారించాల్సిన నమోదిత రకాలు: కాంటాక్ట్ మందులు (మాంకోజెబ్) లేదా సిస్టమిక్ మందులు (వరి బ్లాస్ట్‌కు ట్రైసైక్లాజోల్, అజాక్సిస్ట్రోబిన్) మార్చి మార్చి వాడాలి."
      ]
    },
    safety: {
      en: [
        "Avoid repeating the exact same fungicide group (FRAC code) back-to-back to prevent fungal resistance.",
        "Wear gloves, face mask, and full sleeves; maintain the label's Pre-Harvest Interval (PHI) before picking produce.",
        "Remove severely infected leaves and avoid excess nitrogen fertilizer."
      ],
      te: [
        "తెగుళ్లకు నిరోధక శక్తి పెరగకుండా ఒకే రకమైన ఫంగిసైడ్‌ను వరుసగా పదేపదే పిచికారీ చేయవద్దు.",
        "చేతి తొడుగులు, మాస్క్, పూర్తి చేతుల దుస్తులు ధరించి, కోతకు ముందు వేచి ఉండే సమయం (PHI) పాటించండి.",
        "ఎక్కువగా సోకిన ఆకులను తొలగించి, అధిక నత్రజని ఎరువులను తగ్గించండి."
      ]
    }
  },
  sucking: {
    match: /(imidacloprid|thiamethoxam|acetamiprid|flonicamid|dimethoate|sucking|aphid|thrip|whitefly|ఇమిడాక్లోప్రిడ్|తామర|इमिडाक्लोप्रिड)/i,
    band: "yellow",
    bandLabel: { en: "Yellow / Blue Triangle · Pollinator Caution", te: "పసుపు / నీలం త్రిభుజం · తేనెటీగల జాగ్రత్త", hi: "पीला / नीला त्रिकोण · मधुमक्खी सावधानी" },
    category: { en: "Sucking Pest Insecticide Guide", te: "రసం పీల్చే పురుగుల నియంత్రణ", hi: "रस चूसक कीट नियंत्रण" },
    title: { en: "Aphids, Thrips, Whiteflies & Jassids Control", te: "పేనుబంక, తామర, తెల్లదోమ & పచ్చదోమ నియంత్రణ", hi: "माहू, थ्रिप्स व सफेद मक्खी नियंत्रण" },
    targets: {
      en: ["Sap-sucking insects that cause leaf curl, sticky honeydew, and viral spread (such as leaf curl virus or thrips necrosis)."],
      te: ["ఆకు ముడత, తేనెమంచు మరియు వైరస్ వ్యాధులను వ్యాపింపజేసే రసం పీల్చే పురుగులు."]
    },
    options: {
      en: [
        "Start with yellow/blue sticky traps and Neem oil (Azadirachtin) or Beauveria bassiana at low pest counts.",
        "If economic threshold is crossed, ask an agriculture officer about selective registered actives (e.g., Flonicamid or regulated neonicotinoids like Imidacloprid / Thiamethoxam where permitted for that crop)."
      ],
      te: [
        "తక్కువ ఉధృతిలో పసుపు/నీలం జిగురు అట్టలు, వేప నూనె లేదా బ్యూవేరియా బస్సియానాతో ప్రారంభించండి.",
        "నష్ట పరిమితి దాటితే మాత్రమే వ్యవసాయ అధికారి సలహాతో ఫ్లోనికామిడ్ లేదా పంటకు అనుమతించిన ఇమిడాక్లోప్రిడ్ / థయామెథాక్సామ్ వంటి మందులను పరిశీలించండి."
      ]
    },
    safety: {
      en: [
        "CRITICAL BEE SAFETY: Avoid spraying neonicotinoids or broad insecticides during flowering when honeybees are active.",
        "Check the color triangle on the bottle—never handle Yellow or Red triangle concentrates with bare hands.",
        "Do not mix multiple sucking-pest insecticides together in one tank."
      ],
      te: [
        "ముఖ్యమైన తేనెటీగల జాగ్రత్త: పూత దశలో తేనెటీగలు తిరిగే సమయంలో రసాయన పురుగుమందులు పిచికారీ చేయవద్దు.",
        "బాటిల్‌పై ఉన్న విషపూరిత రంగు త్రిభుజాన్ని గమనించండి—పసుపు లేదా ఎరుపు రంగు మందులను చేతులతో తాకవద్దు.",
        "రెండు మూడు రకాల పురుగుమందులను ఒకే ట్యాంక్‌లో కలపవద్దు."
      ]
    }
  },
  caterpillar: {
    match: /(chlorantraniliprole|coragen|emamectin|spinosad|flubendiamide|caterpillar|borer|larva|కోరాజెన్|గొంగళి|क्लोरैंट्रानिलिप्रोल)/i,
    band: "blue",
    bandLabel: { en: "Green / Blue Triangle · Check Exact Label", te: "ఆకుపచ్చ / నీలం త్రిభుజం · లేబుల్ చూడండి", hi: "हरा / नीला त्रिकोण · लेबल जाँचें" },
    category: { en: "Chewing Pest & Borer Guide", te: "గొంగళి & తొలుచు పురుగుల మందులు", hi: "इल्ली व छेदक नियंत्रण" },
    title: { en: "Caterpillars, Pod Borers & Stem Borers", te: "గొంగళి పురుగులు, కాయ తొలుచు & కాండం తొలుచు పురుగులు", hi: "इल्ली, फली व तना छेदक प्रबंधन" },
    targets: {
      en: ["Fall armyworm, bollworms, fruit/pod borers, leaf folders, and stem borers."],
      te: ["కత్తెర పురుగు (ఫాల్ ఆర్మీవార్మ్), పచ్చ పురుగు, కాయ తొలుచు పురుగు, ఆకు ముడత మరియు కాండం తొలుచు పురుగులు."]
    },
    options: {
      en: [
        "Bio-control: Pheromone traps + Trichogramma egg cards + Bacillus thuringiensis (Bt) or NPV for early larvae.",
        "Registered active ingredients to confirm with KVK: Chlorantraniliprole, Emamectin benzoate, or Spinosad matched to crop stage and label dosage."
      ],
      te: [
        "జీవ నియంత్రణ: లింగాకర్షక బుట్టలు + ట్రైకోగ్రామా కార్డులు + చిన్న లార్వాలకు Bt లేదా NPV ద్రావణం.",
        "KVK సలహాతో నిర్ధారించాల్సిన నమోదిత మందులు: క్లోరాంట్రానిలిప్రోల్, ఎమామెక్టిన్ బెంజోయేట్ లేదా స్పైనోసాడ్."
      ]
    },
    safety: {
      en: [
        "Target young larvae early; older caterpillars inside pods or stems are much harder to reach.",
        "Use a calibrated hollow-cone or flat nozzle and direct spray toward whorls/pods where larvae feed.",
        "Strictly follow Pre-Harvest Interval (PHI) before harvesting vegetables, chilli, or pulses."
      ],
      te: [
        "పురుగులు చిన్న లార్వా దశలో ఉన్నప్పుడే నియంత్రించండి; కాయలు లేదా కాండం లోపలికి వెళ్లాక నియంత్రణ కష్టం.",
        "సరైన నాజిల్ ఉపయోగించి మొవ్వు లేదా కాయల భాగంలో పిచికారీ చేయండి.",
        "కూరగాయలు, మిరప, పప్పుధాన్యాల కోతకు ముందు వేచి ఉండే సమయం (PHI) తప్పకుండా పాటించండి."
      ]
    }
  },
  mildew: {
    match: /(sulphur|sulfur|myclobutanil|penconazole|metalaxyl|mildew|గంధకం|బూజు|सल्फर)/i,
    band: "green",
    bandLabel: { en: "Green / Blue Triangle · Weather Check", te: "ఆకుపచ్చ / నీలం త్రిభుజం · వాతావరణ జాగ్రత్త", hi: "हरा / नीला त्रिकोण · मौसम सावधानी" },
    category: { en: "Mildew & Sulphur Safety Guide", te: "బూజు తెగులు & గంధకం భద్రత", hi: "मिल्ड्यू व सल्फर सुरक्षा" },
    title: { en: "Powdery & Downy Mildew Management", te: "పౌడరీ & డౌనీ మిల్డ్యూ (బూజు తెగులు) నియంత్రణ", hi: "चूर्णिल व मृदुरोमिल आसिता प्रबंधन" },
    targets: {
      en: ["White powdery patches (powdery mildew) or yellow angular spots with underside fuzz (downy mildew)."],
      te: ["ఆకులపై తెల్లని పొడి మచ్చలు (పౌడరీ మిల్డ్యూ) లేదా ఆకు అడుగున బూజు (డౌనీ మిల్డ్యూ)."]
    },
    options: {
      en: [
        "Powdery mildew bio/protectant: Wettable Sulphur or Ampelomyces quisqualis / Potassium bicarbonate (verify crop tolerance).",
        "Downy mildew differs from powdery mildew—verify exact disease with KVK before choosing oomycete-specific fungicides."
      ],
      te: [
        "పౌడరీ మిల్డ్యూ రక్షణ: వెటబుల్ సల్ఫర్ (గంధకం) లేదా ఆమోదిత మందులు (పంట సున్నితత్వం తనిఖీ చేయండి).",
        "డౌనీ మిల్డ్యూకు వేరే రకమైన మందులు అవసరం కాబట్టి KVK ద్వారా వ్యాధిని నిర్ధారించుకోండి."
      ]
    },
    safety: {
      en: [
        "HEAT WARNING: Do not spray Wettable Sulphur when daytime temperatures exceed 32–35°C or within 14 days of oil sprays, as it can scorch leaves.",
        "Improve airflow and avoid evening overhead irrigation."
      ],
      te: [
        "ఎండ జాగ్రత్త: పగటి ఉష్ణోగ్రత 32–35°C దాటినప్పుడు లేదా నూనె మందులు కొట్టిన 14 రోజులలోపు సల్ఫర్ పిచికారీ చేస్తే ఆకులు మాడిపోతాయి.",
        "పంటలో గాలి వెలుతురు ఉండేలా చూసి, సాయంత్రం పైనుండి నీరు చల్లడం తగ్గించండి."
      ]
    }
  },
  wilt: {
    match: /(wilt|root rot|thiophanate|carbendazim|drench|వాడు|వేరు కుళ్లు|उकठा)/i,
    band: "green",
    bandLabel: { en: "Green / Blue Triangle · Soil Drench Focus", te: "ఆకుపచ్చ / నీలం త్రిభుజం · నేల శుద్ధి", hi: "हरा / नीला त्रिकोण · मृदा उपचार" },
    category: { en: "Soil & Root Health Protection", te: "వేరు & నేల సంరక్షణ మందులు", hi: "जड़ व मृदा सुरक्षा" },
    title: { en: "Root Rot & Soil-Borne Wilt Care", te: "వేరు కుళ్లు & వాడు తెగులు నివారణ", hi: "जड़ सड़न व उकठा नियंत्रण" },
    targets: {
      en: ["Sudden plant wilting, root browning, collar rot, and damping-off in seedlings."],
      te: ["మొక్కలు అకస్మాత్తుగా వాడిపోవడం, వేర్లు కుళ్లడం మరియు నారు కుళ్లు తెగులు."]
    },
    options: {
      en: [
        "Preventive bio-shield: Trichoderma viride or Pseudomonas fluorescens applied with moist compost/FYM or seed treatment.",
        "Drainage correction first; if severe fungal collar rot is confirmed by KVK, targeted root-zone drenching is preferred over foliar sprays."
      ],
      te: [
        "నివారణ బయో పద్ధతి: ట్రైకోడెర్మా విరిడే లేదా సూడోమోనాస్‌ను తడి కంపోస్ట్/పశువుల ఎరువుతో కలిపి నేలలో వేయడం లేదా విత్తన శుద్ధి.",
        "ముందుగా మురుగునీటి పారుదల సరిచేయండి; అవసరమైతే KVK సూచనతో వేరు భాగానికి డ్రెంచింగ్ చేయండి."
      ]
    },
    safety: {
      en: [
        "Foliar sprays rarely fix root-zone wilt; confirm whether the cause is fungal rot, bacterial wilt, or waterlogging.",
        "Uproot and destroy severely wilted plants away from irrigation channels."
      ],
      te: [
        "ఆకులపై మందు కొట్టడం వల్ల వేరు కుళ్లు తగ్గదు; ఇది ఫంగల్, బ్యాక్టీరియా లేదా నీరు నిలవడం వల్ల వచ్చిందో నిర్ధారించుకోండి.",
        "తీవ్రంగా వాడిన మొక్కలను పీకి సాగునీటి కాలువలకు దూరంగా నాశనం చేయండి."
      ]
    }
  },
  weed: {
    match: /(herbicide|weed|pendimethalin|bispyribac|pretilachlor|glyphosate|2,4-d|కలుపు|खरपतवार)/i,
    band: "blue",
    bandLabel: { en: "Yellow / Blue Triangle · Drift & Crop Injury Risk", te: "పసుపు / నీలం త్రిభుజం · పంట నష్టం జాగ్రత్త", hi: "पीला / नीला त्रिकोण · फसल क्षति सावधानी" },
    category: { en: "Herbicide & Weed Safety Guide", te: "కలుపు మందుల భద్రతా గైడ్", hi: "खरपतवारनाशी सुरक्षा गाइड" },
    title: { en: "Selective & Non-Selective Weed Control", te: "కలుపు నియంత్రణ & హెర్బిసైడ్ జాగ్రత్తలు", hi: "खरपतवार प्रबंधन व सावधानियाँ" },
    targets: {
      en: ["Grassy weeds, sedges, and broadleaf weeds competing with young crops."],
      te: ["లేత పంటతో పోటీపడే గడ్డి, తుంగ మరియు వెడల్పాటి ఆకు కలుపు మొక్కలు."]
    },
    options: {
      en: [
        "Mechanical / cultural first: Inter-cultivation, mulching, and timely hand weeding protect soil health.",
        "Pre-emergence vs. post-emergence selective herbicides vary strictly by crop (for example, paddy vs. cotton vs. pulses)—always verify exact crop registration on the label."
      ],
      te: [
        "ముందుగా యాంత్రిక పద్ధతులు: అంతరకృషి, మల్చింగ్ మరియు సమయానికి కలుపు తీత నేల ఆరోగ్యానికి మేలు చేస్తాయి.",
        "పంటను బట్టి ప్రీ-ఎమర్జెన్స్ లేదా పోస్ట్-ఎమర్జెన్స్ కలుపు మందులు మారతాయి—లేబుల్‌పై మీ పంట పేరు ఉందో తప్పక చూడండి."
      ]
    },
    safety: {
      en: [
        "DEDICATED SPRAYER RULE: Wash herbicide sprayers thoroughly with washing soda/clean water, or keep a separate sprayer so residue does not burn sensitive crops later.",
        "Use a flood-jet / flat-fan nozzle with a protective hood on calm days to prevent spray drift onto crops.",
        "Never apply non-selective herbicides (like Glyphosate) over standing green crops."
      ],
      te: [
        "ప్రత్యేక స్ప్రేయర్ నియమం: కలుపు మందు కొట్టిన స్ప్రేయర్‌ను బాగా శుభ్రం చేయండి లేదా కలుపు మందుల కోసం వేరే స్ప్రేయర్ వాడండి.",
        "గాలి లేని సమయంలో ఫ్లాట్-ఫ్యాన్ నాజిల్ మరియు హుడ్ వాడి పక్క పంటలపై పడకుండా చూడండి.",
        "నాన్-సెలెక్టివ్ కలుపు మందులను పచ్చని పంటపై ఎప్పుడూ పిచికారీ చేయవద్దు."
      ]
    }
  }
};

function resolvePesticideAnalysis() {
  const query = ($("pesticideQuery")?.value || "").trim();

  let matchedKey = null;
  if (query) {
    for (const [key, item] of Object.entries(pesticideKnowledgeBase)) {
      if (item.match.test(query)) {
        matchedKey = key;
        break;
      }
    }
  }

  return {
    key: matchedKey,
    query,
    demo: pesticideDemoMode,
    hasLabelPhoto: Boolean(currentPesticideImageUrl)
  };
}

function renderPesticideAnalysis(analysis) {
  lastPesticideAnalysis = analysis;
  const container = $("pesticideResult");
  if (!container) return;

  const item = pesticideKnowledgeBase[analysis.key] || pesticideKnowledgeBase.fungal;
  const isTe = currentLanguage === "te";
  const langKey = isTe ? "te" : "en";

  container.replaceChildren();

  if (!analysis.query) {
    container.textContent = "Enter the medicine name or active ingredient printed on the bottle to see what it is generally used for.";
    return;
  }
  if (!analysis.key) {
    const unknown = document.createElement("div");
    unknown.className = "pest-demo-notice";
    unknown.setAttribute("role", "status");
    const title = document.createElement("strong");
    title.textContent = `Medicine not recognized: ${analysis.query}`;
    const detail = document.createElement("span");
    detail.textContent = "This local guide does not contain that name. Check the active ingredient on the label and ask your KVK or agricultural officer. Do not choose a product or dose based on a guess.";
    unknown.append(title, detail);
    container.append(unknown);
    if (analysis.hasLabelPhoto) addPestResultSection(container, "About the label photo", "This demo displays the photo but does not read its text. Type the active ingredient shown on the label above.");
    return;
  }

  const notice = document.createElement("div");
  notice.className = "pest-demo-notice";
  notice.setAttribute("role", "status");
  const badge = document.createElement("strong");
  badge.textContent = analysis.demo
    ? "DEMO SAMPLE — NOT IDENTIFIED FROM YOUR PHOTO"
    : isTe ? "AI మందు & భద్రతా విశ్లేషణ (విద్యాపరమైన గైడ్)" : "AI MEDICINE IDENTIFICATION (EDUCATIONAL GUIDE)";
  const copy = document.createElement("span");
  copy.textContent = isTe
    ? "ఇది సాధారణ గుర్తింపు మాత్రమే. వాడే ముందు మీ పంటకు బాటిల్ లేబుల్‌లో అనుమతి ఉందో KVKతో నిర్ధారించండి."
    : analysis.demo
      ? "This is a sample result for Mancozeb to demonstrate the feature. It does not identify or describe the bottle photo."
      : "General product information only. Check that your crop and target are listed on the bottle label, and confirm with your local KVK before use.";
  notice.append(badge, copy);
  container.append(notice);

  const head = document.createElement("div");
  head.className = "analyzer-report-head";
  const titleWrap = document.createElement("div");
  titleWrap.className = "analyzer-report-title";
  const cat = document.createElement("span");
  cat.className = "analyzer-type-tag";
  cat.textContent = item.category[currentLanguage] || item.category.en;
  const h3 = document.createElement("h3");
  h3.textContent = item.title[currentLanguage] || item.title.en;
  titleWrap.append(cat, h3);

  const badges = document.createElement("div");
  badges.className = "analyzer-badges";
  const bandPill = document.createElement("span");
  bandPill.className = `pesticide-band-pill is-${item.band || "blue"}`;
  bandPill.textContent = item.bandLabel[currentLanguage] || item.bandLabel.en;
  badges.append(bandPill);

  if (analysis.query) {
    const queryPill = document.createElement("span");
    queryPill.className = "analyzer-conf-pill";
    queryPill.textContent = isTe ? `శోధన: ${analysis.query}` : `Matched: ${analysis.query}`;
    badges.append(queryPill);
  }
  head.append(titleWrap, badges);
  container.append(head);

  if (analysis.hasLabelPhoto) {
    addPestResultSection(
      container,
      isTe ? "లేబుల్ ఫోటో తనిఖీ సూచన" : "Label photo check reminder",
      isTe
        ? "ఈ స్టాటిక్ డెమో బాటిల్ ఫోటోలోని అక్షరాలను స్వయంగా చదవదు (OCR). లేబుల్‌పై ఉన్న Active Ingredient పేరును పై బాక్స్‌లో టైప్ చేసి, రంగు త్రిభుజం మరియు గడువు తేదీని పరిశీలించండి."
        : "This static demo does not run server OCR on bottle labels. Type the active ingredient printed on your bottle above and verify the toxicity color triangle and expiry date."
    );
  }

  addPestResultSection(container, isTe ? "ఈ మందు సాధారణంగా దేనికి వాడతారు" : "What this medicine is generally used for", item.targets[langKey] || item.targets.en);
  addPestResultSection(container, isTe ? "భద్రతా తనిఖీలు" : "Safety checks", item.safety[langKey] || item.safety.en);
}

function runPesticideAnalyzer() {
  const analysis = resolvePesticideAnalysis();
  renderPesticideAnalysis(analysis);
}

function appendPesticideOcrText() {
  if (!lastPesticideOcrText) return;
  const container = $("pesticideResult");
  const details = document.createElement("details");
  details.className = "pesticide-ocr-details";
  const summary = document.createElement("summary");
  summary.textContent = "Check text read from the bottle";
  const text = document.createElement("p");
  text.textContent = lastPesticideOcrText.slice(0, 1600);
  details.append(summary, text);
  container.append(details);
}

function showPesticideOcrStatus(message) {
  const container = $("pesticideResult");
  if (container) container.textContent = message;
  const hint = $("pesticidePhotoHint");
  if (hint) hint.textContent = message;
}

async function readPesticideBottleLabel(file, scanId) {
  if (!window.Tesseract) {
    showPesticideOcrStatus("Bottle text reader did not load. Check your internet connection, then reload and scan again.");
    return;
  }
  showPesticideOcrStatus("Reading bottle label… The first scan may take a little longer while the text reader loads.");

  try {
    if (!pesticideOcrWorkerPromise) {
      pesticideOcrWorkerPromise = window.Tesseract.createWorker("eng", 1, {
        logger: status => {
          if (scanId !== pesticidePhotoScanId || !$("pesticidePhotoHint")) return;
          if (status.status === "recognizing text") {
            $("pesticidePhotoHint").textContent = `Reading bottle label… ${Math.round((status.progress || 0) * 100)}%`;
          }
        }
      });
    }
    const worker = await pesticideOcrWorkerPromise;
    const result = await worker.recognize(file);
    if (scanId !== pesticidePhotoScanId) return;

    const ocrText = (result.data.text || "").replace(/\s+/g, " ").trim();
    lastPesticideOcrText = ocrText;
    let match = null;
    for (const [key, item] of Object.entries(pesticideKnowledgeBase)) {
      const found = ocrText.match(item.match);
      if (found) {
        match = { key, text: found[0] };
        break;
      }
    }

    if (match) {
      $("pesticideQuery").value = match.text;
      runPesticideAnalyzer();
      appendPesticideOcrText();
      if ($("pesticidePhotoHint")) $("pesticidePhotoHint").textContent = `Bottle text read. Possible match: ${match.text}. Check the read text and confirm it against the printed label.`;
      return;
    }

    const container = $("pesticideResult");
    container.replaceChildren();
    const notice = document.createElement("div");
    notice.className = "pest-demo-notice";
    const title = document.createElement("strong");
    title.textContent = ocrText ? "Bottle text read, but medicine not identified" : "Could not read the bottle text";
    const copy = document.createElement("span");
    copy.textContent = ocrText
      ? "Check the text read below. If the active ingredient is visible, type it into the medicine name box and identify it."
      : "Try a closer, well-lit photo with the label facing the camera, or type the active ingredient printed on the bottle.";
    notice.append(title, copy);
    container.append(notice);
    appendPesticideOcrText();
    if ($("pesticidePhotoHint")) $("pesticidePhotoHint").textContent = ocrText ? "Text read from label. Review it below and confirm the medicine name." : "No readable label text detected. Try a clearer photo.";
  } catch (error) {
    pesticideOcrWorkerPromise = null;
    if (scanId !== pesticidePhotoScanId) return;
    showPesticideOcrStatus("Could not read this label. Check your connection and try a clearer photo, or type the active ingredient above.");
  }
}

$("pesticideAnalyzerForm")?.addEventListener("submit", e => {
  e.preventDefault();
  pesticideDemoMode = false;
  runPesticideAnalyzer();
});

$("pesticideQuery")?.addEventListener("input", () => { pesticideDemoMode = false; });
$("medicineDemoButton")?.addEventListener("click", () => {
  pesticideDemoMode = true;
  if ($("pesticideQuery")) $("pesticideQuery").value = "Mancozeb";
  runPesticideAnalyzer();
});

function handlePesticidePhoto(file) {
  if (!file) return;
  const isTe = currentLanguage === "te";
  if (!file.type.startsWith("image/")) {
    showToast(isTe ? "దయచేసి చిత్రం ఫైల్ ఎంచుకోండి." : "Please choose an image file.");
    return;
  }
  if (currentPesticideImageUrl) URL.revokeObjectURL(currentPesticideImageUrl);
  const scanId = ++pesticidePhotoScanId;
  pesticideDemoMode = false;
  lastPesticideOcrText = "";
  if ($("pesticideQuery")) $("pesticideQuery").value = "";
  currentPesticideImageUrl = URL.createObjectURL(file);
  if ($("pesticideImage")) $("pesticideImage").src = currentPesticideImageUrl;
  if ($("pesticideImagePreview")) $("pesticideImagePreview").hidden = false;
  if ($("pesticidePhotoName")) $("pesticidePhotoName").textContent = file.name || t("selectedLabelPhoto");
  readPesticideBottleLabel(file, scanId);
}

$("pesticideCameraInput")?.addEventListener("change", e => { handlePesticidePhoto(e.target.files[0]); e.target.value = ""; });
$("pesticideGalleryInput")?.addEventListener("change", e => { handlePesticidePhoto(e.target.files[0]); e.target.value = ""; });
$("removePesticideImage")?.addEventListener("click", () => {
  pesticidePhotoScanId += 1;
  lastPesticideOcrText = "";
  if (currentPesticideImageUrl) URL.revokeObjectURL(currentPesticideImageUrl);
  currentPesticideImageUrl = "";
  $("pesticideImage")?.removeAttribute("src");
  if ($("pesticideImagePreview")) $("pesticideImagePreview").hidden = true;
  if (lastPesticideAnalysis) runPesticideAnalyzer();
});

// Local-only demo account. Not secure authentication; never use for production.
let authMode="login";
let authRequired=false;
function setAuthMode(mode){
 authMode=mode;
 document.querySelectorAll(".auth-tab").forEach(b=>b.classList.toggle("active",b.dataset.mode===mode));
 $("nameField").hidden=mode!=="register";
 $("authName").required=mode==="register";
 $("authSubmit").textContent=t(mode);
 $("authTitle").textContent=mode==="login"?t("welcomeBack"):t("register");
 $("authMessage").textContent="";
}
document.querySelectorAll(".auth-tab").forEach(b=>b.addEventListener("click",()=>setAuthMode(b.dataset.mode)));
function getUser(){try{return JSON.parse(localStorage.getItem("smartKrushiUser")||"null");}catch{return null;}}
function updateAccount(){
 const user=getUser();
 $("accountName").textContent=user?.name||t("farmerAccountTitle");
 $("accountStatus").textContent=user?user.mobile:t("accountSignInHint");
 $("avatar").textContent=(user?.name||(currentLanguage==="te"?"రై":"F")).charAt(0).toUpperCase();
 $("logoutButton").hidden=!user;
}
function openAuth(){const user=getUser();$("authModal").hidden=false;$("authMobile").value=user?.mobile||"";$("authPassword").value="";$("authMessage").textContent="";setAuthMode("login");}
function updateAuthExit(){const button=$("closeModal");button.hidden=false;button.setAttribute("aria-label",authRequired?"Back to landing page":"Close");button.title=authRequired?"Back to landing page":"Close";}
function closeAuth(){if(authRequired){window.location.assign("index.html");return;}$("authModal").hidden=true;}
$("accountButton").addEventListener("click",openAuth);$("accountTop").addEventListener("click",openAuth);
$("closeModal").addEventListener("click",closeAuth);
$("authModal").addEventListener("click",e=>{if(e.target===$("authModal"))closeAuth();});
$("authForm").addEventListener("submit",e=>{
 e.preventDefault();const mobile=$("authMobile").value.trim(),password=$("authPassword").value;
 let users={};try{users=JSON.parse(localStorage.getItem("smartKrushiUsers")||"{}");}catch{}
 if(authMode==="register"){
  const name=$("authName").value.trim();if(!name){$("authMessage").textContent=currentLanguage==="te"?"దయచేసి మీ పేరు నమోదు చేయండి.":"Enter your name.";return;}
  if(users[mobile]){$("authMessage").textContent=currentLanguage==="te"?"ఈ మొబైల్ నంబర్‌తో ఖాతా ఇప్పటికే ఉంది.":"An account with this mobile number already exists.";return;}
  users[mobile]={name,mobile,password};localStorage.setItem("smartKrushiUsers",JSON.stringify(users));localStorage.setItem("smartKrushiUser",JSON.stringify({name,mobile}));
  $("authMessage").textContent=currentLanguage==="te"?"ఈ పరికరంలో డెమో ప్రొఫైల్ సృష్టించబడింది.":"Demo profile created on this device.";showToast(currentLanguage==="te"?`రైతు మిత్రకు స్వాగతం, ${name}!`:"Welcome to RythuMitra, "+name+"!");
 }else{
  const user=users[mobile];if(!user||user.password!==password){$("authMessage").textContent=currentLanguage==="te"?"మొబైల్ నంబర్ లేదా పాస్‌వర్డ్ తప్పుగా ఉంది.":"Mobile number or password is incorrect.";return;}
  localStorage.setItem("smartKrushiUser",JSON.stringify({name:user.name,mobile:user.mobile}));$("authMessage").textContent=currentLanguage==="te"?"మీరు ఈ పరికరంలో సైన్ ఇన్ అయ్యారు.":"You are signed in on this device.";showToast(currentLanguage==="te"?`మళ్లీ స్వాగతం, ${user.name}!`:"Welcome back, "+user.name+"!");
 }
 authRequired=false;updateAuthExit();updateAccount();setTimeout(()=>$("authModal").hidden=true,700);
});
$("logoutButton").addEventListener("click",()=>{localStorage.removeItem("smartKrushiUser");authRequired=true;updateAuthExit();setAuthMode("login");updateAccount();$("authMessage").textContent=currentLanguage==="te"?"మీరు లాగ్ అవుట్ అయ్యారు.":"You have logged out.";showToast(currentLanguage==="te"?"లాగ్ అవుట్ పూర్తయింది.":"Logged out.");});
updateAccount();

// Latest daily mandi observations sourced from AGMARKNET via a public API mirror.
const mandiApiBase = "https://api.dharun.dev/v1/mandi";
let marketRequestNumber = 0;
let lastMarketRecords = [];
let lastMarketMeta = null;
function renderMarketStatusText() {
  const status = $("marketPriceStatus");
  if (!status || !lastMarketMeta) return;
  const isTe = currentLanguage === "te";
  if (lastMarketMeta.state === "loading") {
    status.textContent = isTe ? "తాజా మండీ ధరలు లోడ్ అవుతున్నాయి…" : "Loading reported mandi prices…";
  } else if (lastMarketMeta.state === "ok") {
    const { count, region, commodity, reportDate } = lastMarketMeta;
    status.textContent = count
      ? (isTe ? `${count} ధరల నివేదికలు · ${region} · ${commodity} · తాజా తేదీ: ${reportDate} · క్వింటాల్‌కు ₹ ధరలు` : `${count} price record(s) · ${region} · ${commodity} · Latest report date: ${reportDate} · Prices in ₹ per quintal`)
      : (isTe ? `${region} లో ${commodity} కోసం తాజా మార్కెట్ నివేదికలు లేవు.` : `No recent market reports found for ${commodity} in ${region}.`);
  } else if (lastMarketMeta.state === "error") {
    status.textContent = isTe ? "మార్కెట్ ధరలు లోడ్ కాలేదు. ఇంటర్నెట్ కనెక్షన్ తనిఖీ చేసి మళ్లీ ప్రయత్నించండి." : `${lastMarketMeta.message || "Could not load market prices."} Check your internet connection or try again.`;
  }
}
function marketField(record, ...names) {
  for (const name of names) {
    if (record[name] != null && record[name] !== "") return record[name];
  }
  const normalized = Object.fromEntries(Object.entries(record).map(([key, value]) => [key.toLowerCase().replace(/[^a-z0-9]/g, ""), value]));
  for (const name of names) {
    const value = normalized[name.toLowerCase().replace(/[^a-z0-9]/g, "")];
    if (value != null && value !== "") return value;
  }
  return "—";
}
function formatMarketPrice(value) {
  const number = Number(String(value).replace(/,/g, ""));
  return Number.isFinite(number) ? `₹${new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(number)}` : "—";
}
function renderMarketPriceRows(records) {
  const body = $("marketPriceRows");
  body.replaceChildren();
  if (!records.length) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");
    cell.colSpan = 7;
    cell.textContent = currentLanguage === "te" ? "ఈ ఎంపికకు ధరలు లభించలేదు. మరో పంట లేదా రాష్ట్రాన్ని ప్రయత్నించండి." : "No reported prices found for this selection. Try another commodity or state.";
    row.append(cell);
    body.append(row);
    return;
  }
  records.forEach(record => {
    const row = document.createElement("tr");
    const values = [
      marketField(record, "market", "market_name"),
      marketField(record, "district", "district_name"),
      marketField(record, "variety"),
      formatMarketPrice(marketField(record, "min_price", "min_price_rs_qtl", "min_price_rs_quintal")),
      formatMarketPrice(marketField(record, "modal_price", "modal_price_rs_qtl", "modal_price_rs_quintal")),
      formatMarketPrice(marketField(record, "max_price", "max_price_rs_qtl", "max_price_rs_quintal")),
      marketField(record, "arrival_date", "price_date", "date")
    ];
    values.forEach(value => { const cell = document.createElement("td"); cell.textContent = value; row.append(cell); });
    body.append(row);
  });
}
async function loadMarketPrices() {
  const requestNumber = ++marketRequestNumber;
  const state = $("marketState").value;
  const commodity = $("marketCommodity").value;
  const status = $("marketPriceStatus");
  const button = $("marketSearchButton");
  lastMarketMeta = { state: "loading" };
  renderMarketStatusText();
  button.disabled = true;
  const query = new URLSearchParams({ state, commodity, limit: "100" });
  try {
    const response = await fetch(`${mandiApiBase}?${query}`);
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.error?.message || "Market price service is unavailable.");
    if (requestNumber !== marketRequestNumber) return;
    const records = Array.isArray(payload.data) ? payload.data : [];
    lastMarketRecords = records;
    renderMarketPriceRows(records);
    const reportDate = records.length ? marketField(records[0], "arrival_date", "price_date", "date") : "—";
    lastMarketMeta = { state: "ok", count: records.length, region: state, commodity, reportDate };
    renderMarketStatusText();
  } catch (error) {
    if (requestNumber !== marketRequestNumber) return;
    lastMarketRecords = [];
    renderMarketPriceRows([]);
    lastMarketMeta = { state: "error", message: error.message };
    renderMarketStatusText();
  } finally {
    if (requestNumber === marketRequestNumber) button.disabled = false;
  }
}
$("marketPriceForm").addEventListener("submit", event => { event.preventDefault(); loadMarketPrices(); });
$("marketState").addEventListener("change", loadMarketPrices);
$("marketCommodity").addEventListener("change", loadMarketPrices);
loadMarketPrices();

// Shared demo image preview modal for Farm Machinery & Drone Features.
const demoPreviewCatalog = {
  machinery: {
    disclaimerKey: "machineryDemoDisclaimer",
    order: ["tractor", "planter", "transplanter", "sprayer", "irrigation", "harvester"],
    items: {
      tractor: {
        image: "assets/machinery-tractor.jpg",
        titleKey: "tractorTitle",
        textKey: "tractorText",
        stageKey: "landPrep",
        tips: {
          en: ["Suitable for ploughing, rotavating, harrowing, and farm trailer transport.", "Match tractor HP or power tiller width to plot size and soil hardness."],
          te: ["దుక్కి దున్నడం, రోటావేటర్‌తో మట్టి పొడి చేయడం, ట్రాలీ రవాణాకు అనుకూలం.", "పొలం పరిమాణం, నేల గట్టిదనానికి తగిన హార్స్‌పవర్ లేదా పవర్ టిల్లర్ ఎంచుకోండి."],
          hi: ["जुताई, रोटावेटर से मिट्टी भुरभुरी करने और ट्रॉली ढुलाई के लिए उपयोगी।", "खेत के आकार और मिट्टी के अनुसार सही हॉर्सपावर या पावर टिलर चुनें।"]
        }
      },
      planter: {
        image: "assets/machinery-planter.jpg",
        titleKey: "planterTitle",
        textKey: "planterText",
        stageKey: "sowingStage",
        tips: {
          en: ["Maintains uniform row-to-row spacing and seed depth for even germination.", "Calibrate seed and fertilizer metering plates before starting the field."],
          te: ["వరుసల మధ్య సమాన దూరం, లోతుతో విత్తనాలు నాటి మంచి మొలకెత్తడానికి తోడ్పడుతుంది.", "పొలంలో ప్రారంభించే ముందు విత్తనం, ఎరువుల మోతాదును సరిచేయండి."],
          hi: ["समान कतार दूरी और गहराई से अंकुरण बेहतर होता है और बीज की बचत होती है।", "बुवाई शुरू करने से पहले बीज और खाद की दर कैलिब्रेट करें।"]
        }
      },
      transplanter: {
        image: "assets/machinery-transplanter.jpg",
        titleKey: "transplanterTitle",
        textKey: "transplanterText",
        stageKey: "transplantStage",
        tips: {
          en: ["Reduces transplanting labor and keeps uniform hill spacing in paddy.", "Requires well-leveled puddled fields with shallow water and mat-type nursery."],
          te: ["వరి నాట్ల కూలీ ఖర్చును తగ్గించి, మొక్కల మధ్య సమాన దూరాన్ని ఉంచుతుంది.", "చదును చేసిన బురద పొలం, తక్కువ నీరు, మ్యాట్ నారుమడి అవసరం."],
          hi: ["धान रोपाई में श्रम बचाता है और पौधों की समान दूरी बनाए रखता है।", "समतल कीचड़ वाले खेत, हल्के पानी और मैट नर्सरी की ज़रूरत होती है।"]
        }
      },
      sprayer: {
        image: "assets/machinery-sprayer.jpg",
        titleKey: "sprayerTitle",
        textKey: "sprayerText",
        stageKey: "cropCareStage",
        tips: {
          en: ["Use flat-fan or hollow-cone nozzles depending on herbicide or foliar spray.", "Spray during calm morning/evening hours and wear gloves, mask, and goggles."],
          te: ["కలుపు లేదా పైరు మందులను బట్టి సరైన నాజిల్ ఎంచుకుని సమానంగా పిచికారీ చేయండి.", "గాలి తక్కువగా ఉన్న ఉదయం లేదా సాయంత్రం వేళల్లో రక్షణ కవచాలు ధరించి పిచికారీ చేయండి."],
          hi: ["खरपतवारनाशी या पत्तियों के छिड़काव के अनुसार सही नोज़ल चुनें।", "कम हवा में सुबह या शाम को सुरक्षा गियर पहनकर ही छिड़काव करें।"]
        }
      },
      irrigation: {
        image: "assets/machinery-irrigation.jpg",
        titleKey: "irrigationTitle",
        textKey: "irrigationText",
        stageKey: "irrigationStage",
        tips: {
          en: ["Drip and sprinkler systems reduce water evaporation and deliver uniform moisture.", "Clean inline filters and check pressure gauges regularly to avoid clogging."],
          te: ["డ్రిప్, స్ప్రింక్లర్ వ్యవస్థలు నీటి వృథాను తగ్గించి మొక్కలకు సమానంగా తేమను అందిస్తాయి.", "అడ్డుపడకుండా ఉండేందుకు ఫిల్టర్లను, ప్రెషర్ గేజ్‌లను తరచూ శుభ్రం చేయండి."],
          hi: ["ड्रिप और स्प्रिंकलर सिंचाई पानी की बचत कर फसलों को समान नमी देती है।", "जाम होने से बचाने के लिए फ़िल्टर और प्रेशर की नियमित जाँच करें।"]
        }
      },
      harvester: {
        image: "assets/machinery-harvester.jpg",
        titleKey: "harvestTitle",
        textKey: "harvestText",
        stageKey: "harvestStage",
        tips: {
          en: ["Cuts, threshes, and cleans grain quickly when crop reaches harvest moisture.", "Check field dryness and cutter-bar height to minimize grain loss."],
          te: ["పంట సరైన తేమకు చేరినప్పుడు వేగంగా కోత, నూర్పిడి, శుభ్రపరచడం పూర్తి చేస్తుంది.", "గింజల నష్టం తగ్గించేందుకు పొలం తేమ, కట్టర్ ఎత్తును సరిచూసుకోండి."],
          hi: ["सही नमी पर फसल की कटाई, गहाई और सफाई तेज़ी से पूरी करता है।", "दाने झड़ने से बचाने के लिए खेत की नमी और कटर ऊँचाई जाँचें।"]
        }
      }
    }
  },
  drone: {
    disclaimerKey: "droneDemoDisclaimer",
    order: ["health", "count", "hotspot", "water", "spray", "map"],
    items: {
      health: {
        image: "assets/drone-health.jpg",
        titleKey: "droneHealthTitle",
        textKey: "droneHealthText",
        stageKey: "droneHealthStage",
        tips: {
          en: ["Compare canopy vigor across large plots in minutes before walking the field.", "Follow up pale-green patches with leaf checks and soil nutrient testing."],
          te: ["పొలం మొత్తం తిరిగే ముందు కొన్ని నిమిషాల్లోనే పంట పచ్చదనం తేడాలను గుర్తించవచ్చు.", "లేత ఆకుపచ్చ భాగాలను ఆకులు, నేల పరీక్షలతో ప్రత్యక్షంగా తనిఖీ చేయండి."],
          hi: ["पूरे खेत में चलने से पहले कुछ मिनटों में फसल की हरियाली का अंतर देखें।", "हल्के हरे हिस्सों की पत्तियों और मिट्टी की जाँच करें।"]
        }
      },
      count: {
        image: "assets/drone-count.jpg",
        titleKey: "droneCountTitle",
        textKey: "droneCountText",
        stageKey: "droneCountStage",
        tips: {
          en: ["Spot uneven emergence or missing rows early enough for timely gap filling.", "Best captured 10–20 days after sowing or transplanting when rows are distinct."],
          te: ["విత్తనం నాటిన 10–20 రోజుల్లోనే ఖాళీ వరుసలను గుర్తించి మళ్లీ నాటుకోవచ్చు.", "వరుసలు స్పష్టంగా కనిపించే ప్రారంభ దశలో చిత్రాలు తీస్తే ఖచ్చితంగా ఉంటుంది."],
          hi: ["बुवाई या रोपाई के 10–20 दिनों में खाली जगहों की पहचान कर समय पर गैप फिलिंग करें।", "शुरुआती अवस्था में कतारें साफ दिखने पर सटीक जाँच होती है।"]
        }
      },
      hotspot: {
        image: "assets/drone-hotspot.jpg",
        titleKey: "droneHotspotTitle",
        textKey: "droneHotspotText",
        stageKey: "droneHotspotStage",
        tips: {
          en: ["Pinpoint localized yellowing or wilting before pests or disease spread further.", "Inspect leaf undersides in flagged hotspots or upload a close photo in the Pest guide."],
          te: ["చీడపీడలు లేదా తెగుళ్లు విస్తరించకముందే ప్రభావిత భాగాలను త్వరగా గుర్తించవచ్చు.", "గుర్తించిన ప్రాంతాల్లో ఆకుల అడుగు భాగాన్ని చూడండి లేదా చీడపీడల గైడ్‌లో ఫోటో అప్‌లోడ్ చేయండి."],
          hi: ["कीट या रोग फैलने से पहले प्रभावित हिस्सों की तुरंत पहचान करें।", "चिह्नित जगह पर पत्तियों के नीचे जाँचें या कीट मार्गदर्शिका में फोटो अपलोड करें।"]
        }
      },
      water: {
        image: "assets/drone-irrigation.jpg",
        titleKey: "droneWaterTitle",
        textKey: "droneWaterText",
        stageKey: "droneWaterStage",
        tips: {
          en: ["Identify dry edges, blocked emitters, or waterlogged low spots across the field.", "Schedule irrigation and clear drainage channels based on on-ground moisture checks."],
          te: ["పొలం అంచుల్లో ఎండిన భాగాలు, అడ్డుపడిన డ్రిప్పర్లు లేదా నీరు నిలిచే లోతట్టు ప్రాంతాలను గుర్తించండి.", "నేల తేమను సరిచూసి నీటిపారుదల, మురుగునీటి కాలువలను సర్దుబాటు చేయండి."],
          hi: ["खेत के सूखे किनारों, बंद ड्रिपर या जलभराव वाले निचले हिस्सों की पहचान करें।", "ज़मीनी नमी जाँचकर सिंचाई और जल निकासी की योजना बनाएँ।"]
        }
      },
      spray: {
        image: "assets/drone-spray.jpg",
        titleKey: "droneSprayTitle",
        textKey: "droneSprayText",
        stageKey: "droneSprayStage",
        tips: {
          en: ["Target only affected strips instead of blanket spraying the entire field.", "Always follow approved drone-spray labels, wind limits, and local aviation rules."],
          te: ["పొలం మొత్తం కాకుండా అవసరం ఉన్న భాగాల్లోనే పిచికారీ ప్రణాళిక చేయవచ్చు.", "అనుమతించిన మందుల లేబుల్, గాలి వేగం, స్థానిక డ్రోన్ నియమాలను తప్పనిసరిగా పాటించండి."],
          hi: ["पूरे खेत के बजाय केवल प्रभावित हिस्सों में लक्षित छिड़काव की योजना बनाएँ।", "अनुमोदित लेबल, हवा की गति और स्थानीय ड्रोन नियमों का पालन करें।"]
        }
      },
      map: {
        image: "assets/drone-map.jpg",
        titleKey: "droneMapTitle",
        textKey: "droneMapText",
        stageKey: "droneMapStage",
        tips: {
          en: ["Keep season-by-season visual maps of bunds, channels, and crop growth stages.", "Helpful for comparing yield outcomes across plots and crop varieties."],
          te: ["గట్లు, కాలువలు, పంట దశల చిత్రాలను సీజన్ వారీగా పోల్చి చూడటానికి ఉపయోగపడుతుంది.", "వేర్వేరు మడులు, రకాల దిగుబడి ఫలితాలను అంచనా వేయడానికి సహాయపడుతుంది."],
          hi: ["मेड़, नालियों और फसल वृद्धि के मौसम-वार दृश्य रिकॉर्ड सहेजकर रखें।", "विभिन्न प्लॉट और किस्मों की उपज तुलना करने में सहायक।"]
        }
      }
    }
  }
};
let activeDemoPreview = null;
function renderDemoModal(group, key) {
  const catalog = demoPreviewCatalog[group];
  const item = catalog?.items?.[key];
  if (!item) return;
  activeDemoPreview = { group, key };
  const title = t(item.titleKey);
  $("machineryModalImg").src = item.image;
  $("machineryModalImg").alt = title;
  $("machineryModalStage").textContent = t(item.stageKey);
  $("machineryModalTitle").textContent = title;
  $("machineryModalDesc").textContent = t(item.textKey);
  if ($("machineryModalDisclaimer")) $("machineryModalDisclaimer").textContent = t(catalog.disclaimerKey);
  const tipsList = $("machineryModalTips");
  tipsList.replaceChildren();
  const tips = item.tips[currentLanguage] || item.tips.en;
  tips.forEach(text => {
    const li = document.createElement("li");
    li.textContent = text;
    tipsList.append(li);
  });
}
function openDemoModal(group, key) {
  renderDemoModal(group, key);
  $("machineryModal").hidden = false;
}
function closeDemoModal() {
  $("machineryModal").hidden = true;
  activeDemoPreview = null;
}
function stepDemoModal(delta) {
  if (!activeDemoPreview) return;
  const order = demoPreviewCatalog[activeDemoPreview.group]?.order || [];
  if (!order.length) return;
  const currentIdx = order.indexOf(activeDemoPreview.key);
  const nextIdx = (currentIdx + delta + order.length) % order.length;
  renderDemoModal(activeDemoPreview.group, order[nextIdx]);
}
function bindDemoCards(selector, group, attr) {
  document.querySelectorAll(selector).forEach(card => {
    card.addEventListener("click", () => openDemoModal(group, card.dataset[attr]));
    card.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openDemoModal(group, card.dataset[attr]);
      }
    });
  });
}
bindDemoCards(".machinery-card[data-machinery]", "machinery", "machinery");
bindDemoCards(".drone-feature-card[data-drone]", "drone", "drone");
$("closeMachineryModal")?.addEventListener("click", closeDemoModal);
$("machineryModal")?.addEventListener("click", e => {
  if (e.target === $("machineryModal")) closeDemoModal();
});
$("machineryPrevBtn")?.addEventListener("click", () => stepDemoModal(-1));
$("machineryNextBtn")?.addEventListener("click", () => stepDemoModal(1));
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && $("machineryModal") && !$("machineryModal").hidden) closeDemoModal();
});

// Sidebar navigation & scroll-spy.
$("menuButton").addEventListener("click",()=>$("sidebar").classList.toggle("open"));
$("closeSidebar")?.addEventListener("click",()=>$("sidebar").classList.remove("open"));
const sidebarNavLinks = Array.from(document.querySelectorAll(".nav-link"));
sidebarNavLinks.forEach(link=>link.addEventListener("click",()=>{
 const target=link.getAttribute("href");
 sidebarNavLinks.forEach(a=>a.classList.toggle("active",a.getAttribute("href")===target));
 $("sidebar").classList.remove("open");
}));
if ("IntersectionObserver" in window) {
  const sectionIds = sidebarNavLinks.map(l => l.getAttribute("href")?.replace("#", "")).filter(Boolean);
  const navObserver = new IntersectionObserver(entries => {
    const visible = entries.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
    if (visible.length) {
      const activeHref = `#${visible[0].target.id}`;
      sidebarNavLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === activeHref));
    }
  }, { rootMargin: "-20% 0px -65% 0px", threshold: 0.05 });
  sectionIds.forEach(id => { const el = $(id); if (el) navObserver.observe(el); });
}

try {
  const savedLang = localStorage.getItem("smartKrushiLang");
  if (savedLang && translations[savedLang]) {
    $("languageSelect").value = savedLang;
    applyLanguage(savedLang);
  }
} catch {}


if (!getUser()) {
  let savedUsers = {};
  try { savedUsers = JSON.parse(localStorage.getItem("smartKrushiUsers") || "{}"); } catch {}
  authRequired = true;
  updateAuthExit();
  $('authModal').hidden = false;
  setAuthMode(Object.keys(savedUsers).length ? "login" : "register");
}
