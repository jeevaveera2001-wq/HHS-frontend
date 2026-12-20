import hogenakkalFallsImg from "../../assets/images/hogenakkal-falls.jpg";
import coracleImg from "../../assets/images/Coracleride.jpg";
import metturDamImg from "../../assets/images/metturdam.jpg";

const IMAGES = [
  hogenakkalFallsImg,
  coracleImg,
  metturDamImg,
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Hogenakkal_2.jpg/960px-Hogenakkal_2.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Hogenakkal_3.jpg/960px-Hogenakkal_3.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c6/Hogenakkal_Falls%2C_area_view.JPG/960px-Hogenakkal_Falls%2C_area_view.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/9/9b/Hogenakkal_Falls.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Hogenakkal_Falls_%289032106667%29.jpg/960px-Hogenakkal_Falls_%289032106667%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Hogenakkal_Falls_%289032110331%29.jpg/960px-Hogenakkal_Falls_%289032110331%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Hogenakkal_Falls_%289032111253%29.jpg/960px-Hogenakkal_Falls_%289032111253%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Hogenakkal_Falls_%289034339800%29.jpg/960px-Hogenakkal_Falls_%289034339800%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Hogenakkal_Falls_2a.jpg/960px-Hogenakkal_Falls_2a.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Hogenakkal_Falls_4.jpg/960px-Hogenakkal_Falls_4.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a9/Hogenakkal_Falls_5.jpg/960px-Hogenakkal_Falls_5.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Hogenakkal_Falls_9.jpg/960px-Hogenakkal_Falls_9.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Hogenakkal_Falls_Approaching.jpg/960px-Hogenakkal_Falls_Approaching.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Hogenakkal_Falls_Close.jpg/960px-Hogenakkal_Falls_Close.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Hogenakkal_Falls_bathing_area.jpg/960px-Hogenakkal_Falls_bathing_area.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Hogenakkal_Tamil_Nadu.JPG/960px-Hogenakkal_Tamil_Nadu.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Hogenakkal_close_up.jpg/960px-Hogenakkal_close_up.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Hogenakkal_falls.jpg/960px-Hogenakkal_falls.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Hogenakkal_falls_no_water.jpg/960px-Hogenakkal_falls_no_water.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Hogenakkal_five_falls.jpg/960px-Hogenakkal_five_falls.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Hogenakkal_view.jpg/960px-Hogenakkal_view.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Hogenakkal_waterfall.jpg/960px-Hogenakkal_waterfall.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Hogenakkal_waterfalls.jpg/960px-Hogenakkal_waterfalls.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/e/ee/Tamil-nadu-hogenakkal-falls.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Water_above_the_Hogenakkal_falls.jpg/960px-Water_above_the_Hogenakkal_falls.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/A_deserted_rural_Indian_mandapa%2C_a_stone_structure%2C_nestled_between_greenery_on_the_banks_of_river_Kaveri.jpg/960px-A_deserted_rural_Indian_mandapa%2C_a_stone_structure%2C_nestled_between_greenery_on_the_banks_of_river_Kaveri.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/Bridges_Kaveri_Mist_Balamuri_Coorg_Feb24_A7C_09471.jpg/960px-Bridges_Kaveri_Mist_Balamuri_Coorg_Feb24_A7C_09471.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Garbage_in_Hogenakkal%2C_Kaveri_River.jpg/960px-Garbage_in_Hogenakkal%2C_Kaveri_River.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/e/ef/KAVERI_RIVER.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Kaveri..._%2828821516408%29.jpg/960px-Kaveri..._%2828821516408%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/2/2c/Kaveri_1955_film.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/2/21/Kaveri_Coorg.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://upload.wikimedia.org/wikipedia/commons/d/de/Kaveri_Priyam.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Kaveri_Rail_Bridge.jpg/960px-Kaveri_Rail_Bridge.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Kaveri_River.jpg/960px-Kaveri_River.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Kaveri_River_Landcape_%2815249728898%29.jpg/960px-Kaveri_River_Landcape_%2815249728898%29.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/3/3b/Kaveri_River_in_navapatti_village.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Kaveri_River_photo.jpg/960px-Kaveri_River_photo.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Kaveri_River_water.jpg/960px-Kaveri_River_water.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Kaveri_Spate_Mandya_Karnataka_Jul24_A7CR_01964.jpg/960px-Kaveri_Spate_Mandya_Karnataka_Jul24_A7CR_01964.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Kaveri_Srirangam.jpg/960px-Kaveri_Srirangam.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Kaveri_banks_near_Nimishamba_temple%2C_Mysore.jpg/960px-Kaveri_banks_near_Nimishamba_temple%2C_Mysore.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://upload.wikimedia.org/wikipedia/commons/c/cf/Kaveri_river..JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail_unscaled",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Kaveri_river.JPG/960px-Kaveri_river.JPG?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Kaveri_river_goddess_Madikeri.jpg/960px-Kaveri_river_goddess_Madikeri.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Mangrove_roots_along_the_Kaveri_river.jpg/960px-Mangrove_roots_along_the_Kaveri_river.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Men_taking_a_dip_in_the_holy_Indian_river_Kaveri.jpg/960px-Men_taking_a_dip_in_the_holy_Indian_river_Kaveri.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Rapids_Kaveri_Doddegaudana_Koppalu_Mandya_Aug24_A7CR_02167.jpg/960px-Rapids_Kaveri_Doddegaudana_Koppalu_Mandya_Aug24_A7CR_02167.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Shivanasamudra_Falls_on_Kaveri.jpg/960px-Shivanasamudra_Falls_on_Kaveri.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Acacia_planifrons_in_Tamil_Nadu_IMG_4091.jpg/960px-Acacia_planifrons_in_Tamil_Nadu_IMG_4091.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Acacia_planifrons_in_Tamil_Nadu_IMG_4092.jpg/960px-Acacia_planifrons_in_Tamil_Nadu_IMG_4092.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5e/Acacia_planifrons_in_Tamil_Nadu_IMG_4093.jpg/960px-Acacia_planifrons_in_Tamil_Nadu_IMG_4093.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Acacia_planifrons_in_Tamil_Nadu_IMG_4094.jpg/960px-Acacia_planifrons_in_Tamil_Nadu_IMG_4094.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Acacia_planifrons_in_Tamil_Nadu_IMG_4095.jpg/960px-Acacia_planifrons_in_Tamil_Nadu_IMG_4095.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Acacia_planifrons_in_Tamil_Nadu_IMG_4096.jpg/960px-Acacia_planifrons_in_Tamil_Nadu_IMG_4096.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Acacia_planifrons_in_Tamil_Nadu_IMG_4097.jpg/960px-Acacia_planifrons_in_Tamil_Nadu_IMG_4097.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Acacia_planifrons_in_Tamil_Nadu_IMG_4099.jpg/960px-Acacia_planifrons_in_Tamil_Nadu_IMG_4099.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Acacia_planifrons_in_Tamil_Nadu_IMG_4100.jpg/960px-Acacia_planifrons_in_Tamil_Nadu_IMG_4100.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Acacia_planifrons_in_Tamil_Nadu_IMG_4164.jpg/960px-Acacia_planifrons_in_Tamil_Nadu_IMG_4164.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Coffee_Berries_in_Yercaud%2C_Tamil_Nadu%2C_India.jpg/960px-Coffee_Berries_in_Yercaud%2C_Tamil_Nadu%2C_India.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Fields_Akoni_Nilgiris_Tamil_Nadu_Nov24_A7CR_05287.jpg/960px-Fields_Akoni_Nilgiris_Tamil_Nadu_Nov24_A7CR_05287.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Gladiolus_dalenii_flower_Ooty_Jul25_A7CR_06187-224_zsp.jpg/960px-Gladiolus_dalenii_flower_Ooty_Jul25_A7CR_06187-224_zsp.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Glendale_Tea_Fields_Kattery_Jul25_A7CR_06095.jpg/960px-Glendale_Tea_Fields_Kattery_Jul25_A7CR_06095.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Wind_turbines_and_chickpea_field_in_Tamil_Nadu_JEG6245.jpg/960px-Wind_turbines_and_chickpea_field_in_Tamil_Nadu_JEG6245.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Wind_turbines_and_chickpea_field_in_Tamil_Nadu_JEG6246.jpg/960px-Wind_turbines_and_chickpea_field_in_Tamil_Nadu_JEG6246.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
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
