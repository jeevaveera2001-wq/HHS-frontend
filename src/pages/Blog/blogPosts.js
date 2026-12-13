import hogenakkalFallsImg from "../../assets/images/hogenakkal-falls.jpg";
import coracleImg from "../../assets/images/Coracleride.jpg";
import metturDamImg from "../../assets/images/metturdam.jpg";

const IMAGES = [
  hogenakkalFallsImg,
  "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=900",
  coracleImg,
  "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=900",
  metturDamImg,
  "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900",
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=900",
  "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=900",
  "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=900",
  "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=900",
];

const BANGALORE_ONE_DAY_TOPICS = [
  {
    id: "blr-1day-it-engineers-reset",
    title: "Bangalore to Hogenakkal 1-Day Reset for IT Engineers",
    content:
      "Leave Electronic City or Silk Board at 5:30 AM via Hosur-Rayakottai-Palacode to reach Hogenakkal Falls by 9:00 AM. Enjoy a 2-hour Kaveri coracle ride, riverside oil massage, fresh fish fry, and freshen up at a verified day-use homestay before heading back to Bengaluru by 8:30 PM.",
  },
  {
    id: "blr-electronic-city-express",
    title: "Electronic City to Hogenakkal: 3-Hour Morning Drive Guide",
    content:
      "Techies in Electronic City have the shortest route to Hogenakkal Falls—just 125 km via NH 44 and Anchetty forest road. Beat the weekend traffic, park safely near verified cottages, and enjoy a stress-free river day.",
  },
  {
    id: "blr-whitefield-saturday-chill",
    title: "Whitefield to Hogenakkal: Saturday One-Day Waterfall Escape",
    content:
      "Skip crowded malls in Whitefield and take the Sarjapur–Attibele–Denkanikottai route to Hogenakkal. Book a private cottage room for afternoon rest between morning coracle boating and sunset waterfall views.",
  },
  {
    id: "blr-koramangala-bike-ride",
    title: "Koramangala Riders: Early Morning Bike Trip to Hogenakkal",
    content:
      "Start from Koramangala at 5:15 AM through the scenic Anchetty-Natrampalayam ghat curves. Stop for filter coffee near Denkanikottai, ride to the falls, and book a cool homestay shower before the evening return.",
  },
  {
    id: "blr-indiranagar-corporate-outing",
    title: "Indiranagar Startup & Team 1-Day Outing at Hogenakkal",
    content:
      "Looking for a refreshing team offsite outside Bengaluru? Hogenakkal offers group cottages, Kaveri coracle adventures, Crocodile Park walks, and authentic village feasts within 3.5 hours of Indiranagar.",
  },
  {
    id: "blr-anchetty-forest-route",
    title: "Anchetty Forest Route: Scenic Bangalore-Hogenakkal Drive",
    content:
      "Take the green Anchetty-Biligundlu forest stretch instead of the busy highway. Mist-covered hills, Cauvery wildlife views, and peaceful riverside homestays make it a favorite for working professionals.",
  },
  {
    id: "blr-wfh-friday-evening",
    title: "Log Off Friday at 6 PM: Bangalore to Hogenakkal Staycation",
    content:
      "Close your laptop on Friday evening in Bengaluru and check into a riverside cottage in Hogenakkal by 9:30 PM. Wake up to the roar of the falls, take the first morning coracle, and return Saturday night with Sunday free.",
  },
  {
    id: "blr-solo-professional-chill",
    title: "Solo Working Professional's 1-Day Chill Plan in Hogenakkal",
    content:
      "Need a quiet solo break from sprint deadlines? Take a KSRTC or TNSTC bus from Satellite/Shantinagar to Dharmapuri and Hogenakkal, book a safe verified lodge, and unwind by the Kaveri rapids.",
  },
  {
    id: "blr-sarjapur-family-daytrip",
    title: "Sarjapur Road Families: Safe 1-Day Hogenakkal Itinerary",
    content:
      "Families from Sarjapur can comfortably do a 1-day Hogenakkal trip with kids—visit the Crocodile Rehabilitation Park, ride the calm upper-pool coracle, and book an AC family suite for midday rest.",
  },
  {
    id: "blr-marathahalli-friends-gang",
    title: "Marathahalli Friends Gang: Budget 1-Day Waterfall Chill",
    content:
      "Split fuel and a spacious 4-sharing cottage among friends from Marathahalli. Enjoy waterfall showers, fresh Kaveri fish fry, and golden-hour photos at the hanging bridge—all under ₹1,500 per person.",
  },
  {
    id: "blr-hebbal-north-route",
    title: "North Bangalore (Hebbal/Yelahanka) to Hogenakkal 1-Day Plan",
    content:
      "Hop onto NICE Road early from Hebbal or Yelahanka to connect cleanly to Hosur Road. Reach Hogenakkal by 9:30 AM, explore Main Falls and Cine Falls, and relax in a verified cottage.",
  },
  {
    id: "blr-hsr-couples-day-retreat",
    title: "HSR Layout Couples: Peaceful 1-Day Riverfront Retreat",
    content:
      "Trade HSR traffic for Kaveri river breezes. Book a private river-view room on HogenakkalHomeStays for the day, enjoy a quiet coracle cruise, and return to Bengaluru refreshed.",
  },
  {
    id: "blr-budget-under-2000",
    title: "Bangalore to Hogenakkal Under ₹2,000: Complete 1-Day Cost",
    content:
      "Breakdown of tolls, fuel, coracle tickets, fish fry lunch, and verified homestay day-rest for Bangaloreans planning an affordable weekend escape without hidden charges.",
  },
  {
    id: "blr-monsoon-weekend-guide",
    title: "Post-Monsoon Hogenakkal: Best Weekend Chill from Bengaluru",
    content:
      "Right after the monsoon, Hogenakkal transforms into India's Niagara. See how working professionals from Bangalore time their visit for safe water levels and lush green gorge views.",
  },
  {
    id: "blr-ev-roadtrip-charging",
    title: "EV Road Trip from Bangalore to Hogenakkal: Charging & Stays",
    content:
      "Driving a Nexon EV or MG ZS from Bangalore? Top up at Hosur or Krishnagiri fast chargers on NH 44 and pick a Hogenakkal homestay with convenient parking.",
  },
  {
    id: "blr-photography-daytrip",
    title: "Hogenakkal Photography 1-Day Trail for Bangalore Creators",
    content:
      "Capture misty sunrise waterfalls, circular bamboo coracles, and basalt gorge cliffs in one day from Bengaluru—complete with best viewpoints and safe gear storage at local stays.",
  },
  {
    id: "blr-stress-free-oil-massage",
    title: "Desk-Job Recovery: Hogenakkal Waterfall & Herbal Oil Massage",
    content:
      "Hours of coding and meetings take a toll on shoulders and back. Pair Hogenakkal's famous riverside herbal oil bath with a restful afternoon at a quiet homestay.",
  },
  {
    id: "blr-jayanagar-jpnagar-seniors",
    title: "Jayanagar & JP Nagar Parents: Relaxed 1-Day Hogenakkal Trip",
    content:
      "Easy-paced itinerary for parents and seniors from South Bangalore—flat viewpoint access, comfortable ground-floor cottages, and clean home-cooked Tamil meals.",
  },
  {
    id: "blr-night-out-morning-falls",
    title: "5 AM Bangalore Departure Checklist for Hogenakkal Falls",
    content:
      "Everything working professionals need to pack for a crisp 1-day Hogenakkal trip: quick-dry clothes, UPI cash for coracles, sunscreen, and a pre-booked verified stay.",
  },
  {
    id: "blr-rainy-day-coracle-check",
    title: "Checking Water Levels Before Leaving Bangalore for Hogenakkal",
    content:
      "Avoid surprise boat closures during peak monsoon—learn how local Hogenakkal hosts update guests on daily coracle status and safe bathing zones before you drive from Bengaluru.",
  },
  {
    id: "blr-bellandur-team-offsite",
    title: "Bellandur ORR Tech Teams: Why Hogenakkal Beats Nandi Hills",
    content:
      "Tired of 4 AM Nandi Hills crowds? Drive south for 3 hours instead to experience roaring waterfalls, bamboo boat rides, and private cottages for your Bellandur crew.",
  },
  {
    id: "blr-hosur-krishnagiri-breakfast",
    title: "Best Highway Breakfast Stops on Bangalore–Hogenakkal Route",
    content:
      "From crispy masala dosa near Hosur to hot filter coffee at Rayakottai, discover the cleanest pit stops for your morning drive to Hogenakkal.",
  },
  {
    id: "blr-long-weekend-combo",
    title: "Bangalore Long Weekend: Hogenakkal + Mettur Dam + Yercaud",
    content:
      "Turn a 1-day Hogenakkal chill trip into a 2-night circuit covering Mettur Dam and Yercaud hills, using a verified Hogenakkal homestay as your riverfront base.",
  },
  {
    id: "blr-workation-river-wifi",
    title: "Workation Near Kaveri: Remote Work & Weekend Chill from BLR",
    content:
      "Take Monday WFH from a peaceful Hogenakkal cottage after a weekend by the falls—quiet surroundings, reliable mobile data, and home-style meals.",
  },
  {
    id: "blr-carpool-weekend-tips",
    title: "Bangalore to Hogenakkal Carpool & Cab Guide for Professionals",
    content:
      "No car? Compare outstation cab rates, self-drive rentals, and KSRTC buses from Bengaluru to Hogenakkal for a smooth 1-day round trip.",
  },
  {
    id: "blr-summer-cool-escape",
    title: "Beat Bangalore Summer Heat: Cool Kaveri Spray at Hogenakkal",
    content:
      "When Bengaluru afternoons heat up, Hogenakkal's river breeze, shaded bamboo groves, and cool waterfall mist offer the ultimate 1-day refresher.",
  },
];

const CHENNAI_AND_STAYS_TOPICS = [
  {
    id: "chn-weekend-roadtrip",
    tag: "Chennai Getaways",
    title: "Chennai to Hogenakkal Weekend Drive: NH 48 & Dharmapuri Guide",
    content:
      "Plan a smooth 330 km weekend drive from Chennai via Vellore, Krishnagiri, and Dharmapuri. Leave Friday night or early Saturday morning and check into a verified Hogenakkal homestay.",
  },
  {
    id: "chn-train-bus-overnight",
    tag: "Chennai Getaways",
    title: "Overnight Train from Chennai to Dharmapuri + Hogenakkal Stay",
    content:
      "Take the overnight Yercaud or Dharmapuri express from Chennai Central, hop a 45-minute local bus or cab to Hogenakkal, and spend two relaxing days by the falls.",
  },
  {
    id: "chn-it-corridor-omr-escape",
    tag: "Chennai Getaways",
    title: "OMR & Guindy Techies: 2-Day Waterfall Escape from Chennai",
    content:
      "Swap Chennai's humid coast for lush Kaveri gorges. Ideal 2-day weekend itinerary for OMR and Guindy professionals including coracle rides, fish fry, and comfortable AC cottages.",
  },
  {
    id: "chn-family-3day-circuit",
    tag: "Chennai Getaways",
    title: "Chennai Families: Hogenakkal, Mettur Dam & Melagiri Hills",
    content:
      "A relaxed 3-day family road trip from Chennai combining Hogenakkal Falls, Mettur Dam park, and peaceful village homestays with safe parking and home-cooked meals.",
  },
  {
    id: "chn-group-college-reunion",
    tag: "Chennai Getaways",
    title: "Chennai Friends Reunion: Book Group Cottages at Hogenakkal",
    content:
      "Reconnect with your Chennai gang at spacious multi-bedroom Hogenakkal cottages featuring bonfires, river walks, and group coracle rides.",
  },
  {
    id: "chn-velachery-tambaram-route",
    tag: "Chennai Getaways",
    title: "Tambaram & Velachery to Hogenakkal: Best Pit Stops & Timing",
    content:
      "Start from Tambaram at 4:30 AM to cross Vellore before breakfast, reach Dharmapuri by 9:30 AM, and enjoy a full afternoon at Hogenakkal Falls.",
  },
  {
    id: "chn-couples-peaceful-stay",
    tag: "Chennai Getaways",
    title: "Chennai Couples Guide: Quiet Riverside Stays in Hogenakkal",
    content:
      "Escape city noise with a peaceful 2-night stay in Hogenakkal—verified private cottages, morning river mist, and sunset views away from crowds.",
  },
  {
    id: "chn-budget-bus-itinerary",
    tag: "Chennai Getaways",
    title: "Chennai to Hogenakkal by SETC Bus: Budget Weekend Plan",
    content:
      "Catch an overnight SETC bus from Koyambedu or Kilambakkam to Dharmapuri, check into an affordable Hogenakkal lodge, and explore everything on a student-friendly budget.",
  },
  {
    id: "stay-sri-priya-lodge",
    tag: "Stays & Resorts",
    title: "Why Guests Love Sri Priya Lodge Near Hogenakkal Falls",
    content:
      "Clean rooms, walkable access to the main falls road, and helpful local hosts make Sri Priya Lodge a dependable choice for families and weekend travelers.",
  },
  {
    id: "stay-rv-resort-comfort",
    tag: "Stays & Resorts",
    title: "RV Resort Hogenakkal: Spacious Stays for Groups & Families",
    content:
      "Surrounded by greenery with comfortable rooms and parking, RV Resort offers a calm retreat after a full day of coracle boating and waterfall walks.",
  },
  {
    id: "stay-ttdc-tamil-nadu",
    tag: "Stays & Resorts",
    title: "Hotel TamilNadu (TTDC) Hogenakkal: Classic Riverside Stay",
    content:
      "Set right near the falls and viewpoints, TTDC Hotel TamilNadu blends heritage government hospitality with unbeatable proximity to Kaveri attractions.",
  },
  {
    id: "stay-malar-residence",
    tag: "Stays & Resorts",
    title: "Malar Residence: Quiet Homely Comfort in Hogenakkal",
    content:
      "Ideal for couples and small families seeking a peaceful, clean, and budget-friendly stay close to local dining and boat boarding points.",
  },
  {
    id: "stay-dk-grand-stay",
    tag: "Stays & Resorts",
    title: "DK Grand Hogenakkal: Modern Amenities Near the Gorge",
    content:
      "Enjoy crisp air-conditioned rooms, prompt service, and easy check-in for late-night arrivals from Bangalore and Chennai.",
  },
  {
    id: "stay-cs-resort-nature",
    tag: "Stays & Resorts",
    title: "CS Resort Hogenakkal: Nature-Wrapped Weekend Cottages",
    content:
      "Wake up to birdsong and green hills at CS Resort—a top pick for working professionals wanting to unplug for a weekend.",
  },
  {
    id: "stay-gtr-royal-palace",
    tag: "Stays & Resorts",
    title: "GTR Royal Palace Cottage: Group & Family Friendly Stay",
    content:
      "Generous room layouts, convenient parking, and warm Tamil hospitality make GTR Royal Palace Cottage great for weekend road-trippers.",
  },
  {
    id: "stay-arupadaiyappan-cottage",
    tag: "Stays & Resorts",
    title: "Arupadaiyappan Cottage: Cozy Budget Stay Near Main Falls",
    content:
      "Clean, reliable, and close to the falls market—perfect for travelers who want to spend more time exploring the river than sitting in traffic.",
  },
  {
    id: "stay-gypsies-habitat",
    tag: "Stays & Resorts",
    title: "Gypsies Habitat Hogenakkal: Eco-Style Stay & Camp Vibes",
    content:
      "Designed for nature lovers, bikers, and friend groups from Bangalore and Chennai seeking an earthy, memorable Hogenakkal experience.",
  },
  {
    id: "exp-best-time-oct-mar",
    tag: "Experiences & Food",
    title: "Best Time to Visit Hogenakkal Falls & Book Verified Stays",
    content:
      "October to March brings steady Kaveri river flow and cool breezes. Book your verified homestay early on weekends for guaranteed room availability.",
  },
  {
    id: "exp-coracle-crocodile-park",
    tag: "Experiences & Food",
    title: "Coracle Boating & Crocodile Park: Complete Half-Day Plan",
    content:
      "Ride a traditional bamboo Parisal coracle through the Kaveri gorge (official Dharmapuri District rate: ₹1,500 per boat for up to 4 adults + 1 child, life jackets included), cross the hanging bridge, and visit the Crocodile Rehabilitation Park.",
  },
  {
    id: "exp-fish-fry-village-meals",
    tag: "Experiences & Food",
    title: "Authentic Hogenakkal Fish Fry & Plantain-Leaf Village Meals",
    content:
      "Taste freshly caught Kaveri fish marinated in local masala and fried crisp by the riverbank, paired with hot rice, rasam, and village curries.",
  },
  {
    id: "exp-packages-coming-soon",
    tag: "Experiences & Food",
    title: "All-Inclusive Hogenakkal Packages: Food, Stay & Coracles",
    content:
      "Exciting updates ahead: curated Hogenakkal packages combining verified stays, traditional meals, coracle rides, Crocodile Park access, and online entry tickets.",
  },
  {
    id: "exp-mettur-dam-drive",
    tag: "Experiences & Food",
    title: "Hogenakkal to Mettur Dam Scenic Riverbank Drive",
    content:
      "Extend your Hogenakkal stay with a 1-hour drive along the Kaveri valley to Mettur Dam and Ellis Park for panoramic reservoir views.",
  },
  {
    id: "exp-hanging-bridge-views",
    tag: "Experiences & Food",
    title: "Walking the Hogenakkal Hanging Bridge & Carbonatite Rocks",
    content:
      "See some of the oldest carbonatite rock formations in the world from the Hogenakkal footbridge—best visited before 10:00 AM.",
  },
  {
    id: "exp-safety-river-tips",
    tag: "Experiences & Food",
    title: "River Safety Tips for First-Time Hogenakkal Visitors",
    content:
      "Always wear life jackets during coracle rides, stick to marked bathing zones, and ask your verified homestay host for current water-flow advisories.",
  },
  {
    id: "exp-biligundlu-border",
    tag: "Experiences & Food",
    title: "Biligundlu & Tamil Nadu–Karnataka River Border Trail",
    content:
      "Explore the peaceful Kaveri river border at Biligundlu just upstream from Hogenakkal—a hidden gem for morning nature walks.",
  },
  {
    id: "exp-family-packing-list",
    tag: "Experiences & Food",
    title: "What to Pack for a Weekend Homestay in Hogenakkal",
    content:
      "Quick-dry towels, waterproof phone pouches, grip sandals for wet rocks, and light cottons—your complete weekend checklist.",
  },
  {
    id: "exp-direct-booking-benefits",
    tag: "Stays & Resorts",
    title: "Why Direct Booking on HogenakkalHomeStays Saves You Money",
    content:
      "Book verified local lodges and cottages directly with transparent pricing, instant confirmation, and local host support without middleman markups.",
  },
  {
    id: "exp-guest-story-weekend",
    tag: "Experiences & Food",
    title: "Guest Story: How One Weekend in Hogenakkal Beat Burnout",
    content:
      "Read how a group of Bengaluru and Chennai friends traded screen fatigue for misty river mornings, coracle songs, and warm homestay hospitality.",
  },
  {
    id: "ota-hotels-near-falls",
    tag: "Stays & Resorts",
    title: "Best Hotels Near Hogenakkal Falls for Families & Groups",
    content:
      "Compare top-rated hotels near Hogenakkal Falls including TTDC Hotel Tamil Nadu, RV Residency, and verified family cottages with parking and easy check-in.",
  },
  {
    id: "ota-budget-lodges-guide",
    tag: "Stays & Resorts",
    title: "Budget Hotels & Lodges in Hogenakkal Under ₹3,500",
    content:
      "Looking for clean budget stays in Hogenakkal and Wodapatti? Discover verified lodges like Sri Priya Lodge and Arupadaiyappan Cottage with transparent direct rates.",
  },
  {
    id: "ota-couple-friendly-stays",
    tag: "Stays & Resorts",
    title: "Couple-Friendly River View Resorts & Cottages in Hogenakkal",
    content:
      "Safe, private, and peaceful couple-friendly stays near the Kaveri gorge—complete with verified ID check-in, scenic balconies, and local support.",
  },
  {
    id: "ota-wodapatti-dharmapuri-stays",
    tag: "Stays & Resorts",
    title: "Wodapatti & Dharmapuri Stays Near Hogenakkal Waterfalls",
    content:
      "Explore quiet stays along the Wodapatti and Dharmapuri approach roads—ideal when main falls properties sell out on long weekends.",
  },
  {
    id: "ota-resorts-comparison-guide",
    tag: "Stays & Resorts",
    title: "Hogenakkal Resorts Guide: CS Resort River Point vs Homestays",
    content:
      "Deciding between full-service river-point resorts and cozy local homestays? Compare amenities, group space, and direct booking perks.",
  },
  {
    id: "ota-last-minute-booking-tips",
    tag: "Experiences & Food",
    title: "Weekend Hogenakkal Room Booking: Beat Sold-Out OTA Rates",
    content:
      "Skip inflated weekend OTA markups by booking verified Hogenakkal stays directly with instant confirmation and no surprise convenience fees.",
  },
];

export const BLOG_POSTS = [
  ...BANGALORE_ONE_DAY_TOPICS.map((post, index) => ({
    ...post,
    tag: "Bangalore 1-Day Trips",
    image: IMAGES[index % IMAGES.length],
    readTime: `${3 + (index % 3)} min read`,
  })),
  ...CHENNAI_AND_STAYS_TOPICS.map((post, index) => ({
    ...post,
    image: IMAGES[(index + 3) % IMAGES.length],
    readTime: `${3 + (index % 3)} min read`,
  })),
];
