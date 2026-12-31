// Pickup deal data. PICKUP ONLY: never add delivery-only offers here.
// item = EXACTLY what the discount or free item is (e.g. "Bag of chips", "Second footlong, half off", "Whole order of $20+").
// save = estimated dollars saved on that item at menu price. Ranking uses save ($8+ = full marks).
// value = old fallback (0 to 1), used at half weight only when save is missing.
// windows: when the deal runs. days: 0=Sun..6=Sat. from/to: local hour (24h). No windows = any time.
// verified: false when the terms came from a headline or summary and need checking in the app.
window.DEALS_CHECKED = "2026-12-31";
window.DEALS = [
  {
    id: "subway-happyhour", item: "Second footlong, half off", save: 5.0, chain: "Subway", cuisine: "subs",
    title: "Second footlong 50% off",
    code: "BOGO50", how: "Subway app or website. 4 PM to close on weekdays, all day on weekends",
    value: 0.25, end: "2027-01-04", windows: [{ days: [1, 2, 3, 4, 5], from: 16, to: 24 }, { days: [0, 6] }], verified: true,
    source: "https://sporked.com/article/every-fast-food-deal-this-week-9/"
  },
  {
    id: "subway-fritos", item: "Footlong Fritos Enchilada sub, 40% off", save: 4.4, chain: "Subway", cuisine: "subs",
    title: "40% off a Footlong Fritos Enchilada sub",
    how: "Subway app, Sub Club members. Limited time, no end date listed",
    value: 0.4, verified: false,
    source: "https://sporked.com/article/every-fast-food-deal-this-week-9/"
  },
  {
    id: "popeyes-wings", item: "6-piece wings", save: 7.5, chain: "Popeyes", cuisine: "chicken",
    title: "Wing Mondays: free 6-piece wings with a $10+ order",
    how: "Popeyes app or website",
    value: 0.45, end: "2027-01-04", windows: [{ days: [1] }], verified: true,
    source: "https://sporked.com/article/every-fast-food-deal-this-week-9/"
  },
  {
    id: "popeyes-20", item: "Bundle: 3 proteins and 2 regular sides", save: 4.0, chain: "Popeyes", cuisine: "chicken",
    title: "3 proteins and 2 regular sides for $20",
    how: "Popeyes app or website. No end date listed",
    value: 0.2, verified: false,
    source: "https://sporked.com/article/every-fast-food-deal-this-week-9/"
  },
  {
    id: "mcd-fries", item: "Medium fries", save: 3.3, chain: "McDonald's", cuisine: "burgers",
    title: "Free medium fries with a $1+ purchase, once a week",
    how: "McDonald's app, Rewards. Not valid on McDelivery. Newer listings say it runs through Mar 31; older ones say Dec 31",
    value: 0.4, end: "2027-03-31", verified: false,
    source: "https://dealsfinders.com/fastfood-coupons/"
  },
  {
    id: "jm-chips", item: "Chips and a regular drink", save: 4.0, chain: "Jersey Mike's", cuisine: "subs",
    title: "Free chips and a regular drink with a Regular or Giant sub",
    how: "Jersey Mike's app, Offers tab. Check it is in your account",
    value: 0.25, end: "2027-02-28", verified: false,
    source: "https://dealsfinders.com/fastfood-coupons/"
  },
  {
    id: "hardees-goodness", item: "Whole order of $10+", save: 5.0, chain: "Hardee's", cuisine: "burgers",
    title: "$5 off $10+ with the Goodness Pass",
    how: "Hardee's app or website only, order for pickup. Refreshes weekly through Dec 31",
    value: 0.5, start: "2026-12-01", end: "2026-12-31", verified: true,
    source: "https://www.mealslash.com/deals/this-week"
  },
  {
    id: "dominos-carryout", item: "Any 1-topping pizza (not XL), or 8-piece wings or boneless chicken, for $7.99", save: 6.0, chain: "Domino's", cuisine: "pizza",
    title: "Carryout special: 1-topping pizza or 8-piece wings for $7.99",
    how: "Order carryout in the Domino's app or online. Some stores charge $8.99. No end date listed",
    value: 0.4, verified: false,
    source: "https://www.brandeating.com/p/current-menu-promotions.html"
  },
  {
    id: "jj-app20", item: "Whole app order, 20% off", save: 2.5, chain: "Jimmy John's", cuisine: "subs",
    title: "20% off app orders",
    code: "APP20", how: "Jimmy John's app, choose pickup. No end date listed",
    value: 0.2, verified: false,
    source: "https://fabulesslyfrugal.com/deals/dining-deals/"
  },
  {
    id: "jm-giant-half", item: "One Giant sub, half off", save: 9.0, chain: "Jersey Mike's", cuisine: "subs",
    title: "50% off a Giant sub for MyMike's members",
    how: "Jersey Mike's app, MyMike's Rewards. Check the Offers tab, it may be targeted. No end date listed",
    value: 0.5, verified: false,
    source: "https://fabulesslyfrugal.com/deals/dining-deals/"
  },
  {
    id: "wendys-wed-nuggets", item: "6-piece chicken nuggets", save: 3.0, chain: "Wendy's", cuisine: "chicken",
    title: "Nugget Wednesdays: free 6-piece nuggets with a $5+ purchase",
    how: "Wendy's app, Rewards offer. No end date listed",
    value: 0.3, windows: [{ days: [3] }], verified: false,
    source: "https://www.brandeating.com/p/current-menu-promotions.html"
  },
  {
    id: "wendys-fri-fries", item: "Fries (free with a $5+ purchase)", save: 2.8, chain: "Wendy's", cuisine: "burgers",
    title: "Fry Fridays: free fries with a $5+ purchase",
    how: "Wendy's app, Rewards offer. No end date listed",
    value: 0.25, windows: [{ days: [5] }], verified: false,
    source: "https://www.brandeating.com/p/current-menu-promotions.html"
  },
  {
    id: "wendys-chili", item: "Small chili", save: 2.9, chain: "Wendy's", cuisine: "burgers",
    title: "Free small chili with a $5+ purchase",
    how: "Wendy's app, Rewards offer. No end date listed",
    value: 0.25, verified: false,
    source: "https://www.brandeating.com/p/current-menu-promotions.html"
  },
  {
    id: "wendys-3off20", item: "Whole order of $20+", save: 3.0, chain: "Wendy's", cuisine: "burgers",
    title: "$3 off a $20+ purchase",
    how: "Wendy's app, Rewards offer. No end date listed",
    value: 0.15, verified: false,
    source: "https://www.brandeating.com/p/current-menu-promotions.html"
  },
  {
    id: "bk-fries", item: "Fries (free with a $3+ purchase)", save: 3.0, chain: "Burger King", cuisine: "burgers",
    title: "Free fries with a $3+ purchase, once a week",
    how: "Burger King app, Royal Perks members. No end date listed",
    value: 0.3, verified: false,
    source: "https://www.brandeating.com/p/current-menu-promotions.html"
  },
  {
    id: "papajohns-bogo-large", item: "Second large 1-topping pizza free with a regular-price large", save: 13.0, chain: "Papa Johns", cuisine: "pizza",
    title: "Buy a large pizza at menu price, get a large 1-topping free",
    how: "Papa Johns app or website, choose carryout. Terms and end date not confirmed",
    value: 0.5, verified: false,
    source: "https://www.brandeating.com/p/current-menu-promotions.html"
  },
  {
    id: "tacobell-happier-hour", item: "Medium fountain drink or Freeze for $1", save: 2.0, chain: "Taco Bell", cuisine: "mexican",
    title: "Happier Hour: $1 medium drink or Freeze, 2 to 5 PM",
    how: "Taco Bell app or in store, 2 to 5 PM. No end date listed",
    value: 0.2, windows: [{ days: [0, 1, 2, 3, 4, 5, 6], from: 14, to: 17 }], verified: false,
    source: "https://www.brandeating.com/p/current-menu-promotions.html"
  },
  {
    id: "dunkin-6meal", item: "Bacon, Egg & Cheese, hash browns and a medium coffee for $6", save: 3.0, chain: "Dunkin'", cuisine: "coffee",
    title: "$6 Meal Deal: Bacon, Egg & Cheese, hash browns and medium coffee",
    how: "Dunkin' app or in store. One listing says it continues into 2027, older ones say Dec 31, so check the app. No end date confirmed",
    value: 0.3, verified: false,
    source: "https://www.eatdrinkdeals.com/dunkin-donuts-coupon-dunkin-menu/"
  },
  {
    id: "dunkin-wed-donut", item: "One classic donut (free with a full-price medium or larger drink)", save: 1.8, chain: "Dunkin'", cuisine: "coffee",
    title: "Free classic donut with a medium drink on Wednesdays",
    how: "Dunkin' app, weekly Rewards offer in the Offers tab",
    value: 0.2, end: "2027-02-28", windows: [{ days: [3] }], verified: false,
    source: "https://dealsfinders.com/fastfood-coupons/"
  },
  {
    id: "jm-2off-email", item: "One Regular or Giant sub, $2 off", save: 2.0, chain: "Jersey Mike's", cuisine: "subs",
    title: "$2 off a Regular or Giant sub with an Email and Text Club code",
    how: "Promo code sent to Jersey Mike's Email and Text Club members in MyMike's. Use in the app or online for pickup",
    value: 0.15, end: "2027-02-28", verified: false,
    source: "https://dealsfinders.com/fastfood-coupons/"
  },
  {
    id: "popeyes-12for12", item: "12 bone-in or boneless wings, or 12 tenders, for $12", save: 6.0, chain: "Popeyes", cuisine: "chicken",
    title: "12 wings or tenders for $12",
    how: "Popeyes app or website, Rewards members, order for pickup. No end date listed",
    value: 0.35, verified: false,
    source: "https://sporked.com/article/every-fast-food-deal-this-week-10/"
  },
  {
    id: "chipotle-pga-bogo", item: "Second entree free (buy one entree)", save: 11.0, chain: "Chipotle", cuisine: "mexican",
    title: "BOGO entree code from PGA TOUR keyword drops",
    how: "During select PGA TOUR broadcasts, @PGATOUR posts a keyword on X or Instagram; text it to 888222 for a BOGO code. 5,000 codes per drop, while codes last",
    value: 0.5, end: "2026-12-31", verified: false,
    source: "https://thekrazycouponlady.com/tips/money/food-deals-near-me"
  },
  {
    id: "mcd-2-breakfast", item: "One breakfast sandwich for $2 (not bagel sandwiches)", save: 2.8, chain: "McDonald's", cuisine: "breakfast",
    title: "$2 breakfast sandwich, once a week",
    how: "McDonald's app deal, order for pickup during breakfast hours. Once a week, participating locations. Newer listings say it runs through Mar 31; older ones say Dec 31",
    value: 0.4, end: "2027-03-31", windows: [{ days: [0, 1, 2, 3, 4, 5, 6], from: 5, to: 11 }], verified: false,
    source: "https://dealsfinders.com/fastfood-coupons/"
  },
  {
    id: "mcd-qpc-meal-8", item: "Quarter Pounder with Cheese meal (medium fries and drink) for $8", save: 3.0, chain: "McDonald's", cuisine: "burgers",
    title: "$8 Quarter Pounder with Cheese meal",
    how: "McDonald's, limited time, no end date listed. Whether it needs the app is not stated",
    value: 0.25, verified: false,
    source: "https://www.brandeating.com/2026/11/mcdonalds-8-dollar-quarter-pounder-with-cheese-meal-deal.html"
  },
  {
    id: "tacobell-tuesday-drops", chain: "Taco Bell", cuisine: "mexican",
    title: "Tuesday Drops: weekly app deal ($1 tacos, burritos or nachos, or a free item)",
    how: "Taco Bell app, Rewards members. Drops Tuesdays at 5 PM Eastern; the item changes each week and supplies are limited",
    value: 0.3, windows: [{ days: [2], from: 17, to: 24 }], verified: false,
    source: "https://dealsfinders.com/fastfood-coupons/"
  },
  {
    id: "wendys-frosty-keytag", item: "Jr. Classic Frosty (free with any in-store purchase, after buying a $3 Frosty Key Tag)", save: 2.0, chain: "Wendy's", cuisine: "dessert",
    title: "$3 Frosty Key Tag: free Jr. Frosty with each purchase through Dec 31, 2027",
    how: "Buy the 2027 tag by Jan 31, then show it for one free Jr. Frosty per transaction. Participating stores",
    value: 0.2, end: "2027-01-31", verified: true,
    source: "https://sporked.com/article/every-fast-food-deal-this-week-10/"
  },
  {
    id: "huddle-wed-waffle", item: "Golden waffle (free with an $8+ purchase or an entree)", save: 4.0, chain: "Huddle House", cuisine: "breakfast",
    title: "Waffle Wednesdays: free golden waffle with an $8+ purchase",
    how: "Huddle House, Wednesdays. Whether it works for app pickup is not stated; ask in store. No end date listed",
    value: 0.3, windows: [{ days: [3] }], verified: false,
    source: "https://thekrazycouponlady.com/tips/money/food-deals-near-me"
  },
  {
    id: "bk-free-ocs-3", item: "Original Chicken Sandwich (free with a $3+ purchase)", save: 5.5, chain: "Burger King", cuisine: "burgers",
    title: "Free Original Chicken Sandwich with a $3+ purchase",
    how: "Burger King app or website, Royal Perks members, order for pickup. No end date listed",
    value: 0.45, verified: false,
    source: "https://sporked.com/article/every-fast-food-deal-this-week-9/"
  },
  {
    id: "panda-wok-wed", chain: "Panda Express", cuisine: "asian",
    title: "Wok Wednesdays: play the app game for a random deal",
    how: "Panda Express app, Panda Rewards members, Wednesdays. The prize is random, so the item varies. Limited time, no end date listed",
    value: 0.2, windows: [{ days: [3] }], verified: false,
    source: "https://www.brandeating.com/p/current-menu-promotions.html"
  },
  {
    id: "wendys-1off-combo", item: "One Premium Combo, $1 off", save: 1.0, chain: "Wendy's", cuisine: "burgers",
    title: "$1 off a Premium Combo",
    how: "Wendy's app, Rewards offer, order for pickup. No end date listed",
    value: 0.1, verified: false,
    source: "https://www.brandeating.com/p/current-menu-promotions.html"
  },
  {
    id: "sonic-bogo-entree", item: "Second a la carte entree free (excludes Sonic Smashers and limited-time items)", save: 5.0, chain: "Sonic", cuisine: "burgers",
    title: "BOGO entree once a week for Sonic Rewards members",
    how: "Sonic app, Rewards members, order ahead for pickup. Once a week through Jan 3 (one listing says Dec 27). Some users say it is not showing in the app",
    value: 0.45, end: "2027-01-03", verified: false,
    source: "https://daily.slickdeals.net/food/best-fast-food-deals-this-week/"
  },
  {
    id: "bojangles-iced-coffee", item: "Bo's iced coffee (free with a $1+ purchase)", save: 2.5, chain: "Bojangles", cuisine: "chicken",
    title: "Free Bo's iced coffee with a $1+ purchase, 2 to 4 PM",
    code: "ICEICEBABY", how: "Bojangles app or website, enter the code at checkout and choose pickup. Daily 2 to 4 PM. No end date listed",
    value: 0.25, windows: [{ days: [0, 1, 2, 3, 4, 5, 6], from: 14, to: 16 }], verified: false,
    source: "https://thekrazycouponlady.com/tips/money/food-deals-near-me"
  },
  {
    id: "applebees-wing-ticket", item: "6 boneless wings (free with a $15+ online order)", save: 7.0, chain: "Applebee's", cuisine: "sitdown",
    title: "NFL Wing Ticket: 6 free boneless wings each week with a $15+ online order",
    how: "Applebee's Club members get a weekly code. Use it Sunday to Thursday on an online or app order for pickup. Through Jan 10",
    value: 0.4, end: "2027-01-10", windows: [{ days: [0, 1, 2, 3, 4] }], verified: false,
    source: "https://thekrazycouponlady.com/tips/money/food-deals-near-me"
  },
  {
    id: "sonic-half-drinks", item: "Drinks and slushes, half off", save: 1.5, chain: "Sonic", cuisine: "burgers",
    title: "Half-price drinks and slushes every day",
    how: "Sonic app, Rewards members, order ahead for pickup. Daily through Jan 4",
    value: 0.2, end: "2027-01-04", verified: false,
    source: "https://daily.slickdeals.net/food/best-fast-food-deals-this-week/"
  },
  {
    id: "shakeshack-app-sides", item: "Fountain soda for $1, fries for $3, or a shake for $5 (not limited-time shakes)", save: 2.0, chain: "Shake Shack", cuisine: "burgers",
    title: "$1 sodas, $3 fries and $5 shakes on app or web orders",
    how: "Shake Shack app or website, order for pickup. Participating Shacks. An older listing shows $2 sodas, $4 fries and $6 shakes, so check the app. No end date listed",
    value: 0.15, verified: false,
    source: "https://www.eatdrinkdeals.com/shake-shack-coupons-specials/"
  },
  {
    id: "krystal-holiday-haul", item: "10 Krystal sliders for $9.94", save: 8.0, chain: "Krystal", cuisine: "burgers",
    title: "Holiday Haul: 10 sliders for $9.94 on weekends",
    how: "Krystal, Saturdays and Sundays through Jan 3. Order in store or in the Krystal app for pickup",
    value: 0.4, end: "2027-01-03", windows: [{ days: [0, 6] }], verified: false,
    source: "https://dealseek.com/shopping-guides/december-food-deals-and-freebies"
  },
  {
    id: "popeyes-2-sandwiches-9", item: "Two chicken sandwiches for $9", save: 3.5, chain: "Popeyes", cuisine: "chicken",
    title: "2 chicken sandwiches for $9",
    how: "Popeyes app offer, order for pickup. No end date listed",
    value: 0.25, verified: false,
    source: "https://thekrazycouponlady.com/tips/money/food-deals-near-me"
  },
  {
    id: "tacobell-chalupa-combo-3", item: "Naked Chicken Chalupa and a medium fountain drink for $3", save: 4.5, chain: "Taco Bell", cuisine: "mexican",
    title: "$3 Naked Chicken Chalupa and medium drink combo",
    how: "Taco Bell app or website, order for pickup. Up to four combos per order, participating locations. Limited time, no end date listed",
    value: 0.4, start: "2026-12-01", verified: true,
    source: "https://www.brandeating.com/2026/12/taco-bell-3-dollar-naked-chicken-chalupa-and-drink-combo.html"
  },
  {
    id: "jm-2offreg4u", item: "One Regular sub, $2 off", save: 2.0, chain: "Jersey Mike's", cuisine: "subs",
    title: "$2 off any Regular sub with code 2OFFREG4U",
    code: "2OFFREG4U", how: "Jersey Mike's app only, signed in to MyMike's Rewards, order for pickup. Listed through Sep 16, 2027",
    value: 0.15, end: "2027-09-16", verified: false,
    source: "https://dealsfinders.com/fastfood-coupons/"
  },
  {
    id: "arbys-1-fries", item: "Any-size curly or crinkle fries for $1", save: 2.3, chain: "Arby's", cuisine: "burgers",
    title: "$1 fries, any size, once a week in December",
    how: "Arby's app or website, Loaded Rewards members, order for pickup. Once a week through Dec 31",
    value: 0.2, end: "2026-12-31", verified: false,
    source: "https://dealsfinders.com/fastfood-coupons/"
  },
  {
    id: "wingstop-30for30", item: "30 classic bone-in wings for $30", save: 8.0, chain: "Wingstop", cuisine: "chicken",
    title: "30 wings for $30 on Thursdays and Sundays",
    how: "Wingstop, Thursdays and Sundays through Jan 3. Up to three flavors. Order in store, online or in the app for carryout",
    value: 0.35, end: "2027-01-03", windows: [{ days: [0, 4] }], verified: false,
    source: "https://dealsfinders.com/fastfood-coupons/"
  },
  {
    id: "smashburger-bogo50", item: "Second menu item, half off", save: 4.5, chain: "Smashburger", cuisine: "burgers",
    title: "Weekday afternoons: buy one item, get a second half off",
    code: "SABOGO50", how: "Smashburger app, SmashRewards members, order for pickup. Weekdays 2 to 5 PM local, once a day, through Dec 31",
    value: 0.3, end: "2026-12-31", windows: [{ days: [1, 2, 3, 4, 5], from: 14, to: 17 }], verified: true,
    source: "https://sporked.com/article/every-fast-food-deal-this-week-11/"
  },
  {
    id: "daves-app-bites-5", item: "6-piece Dave's Bites for $5 (also $3 fries or a $1 small drink, one per order)", save: 3.0, chain: "Dave's Hot Chicken", cuisine: "chicken",
    title: "App deals: $5 six-piece Dave's Bites, $3 fries, $1 small drink",
    how: "Dave's Hot Chicken app, order for pickup. One per order. No end date listed",
    value: 0.25, verified: false,
    source: "https://sporked.com/article/every-fast-food-deal-this-week-11/"
  },
  {
    id: "krystal-jingle-thursdays", item: "Original Krystal sliders for $1 each, up to 5", save: 4.5, chain: "Krystal", cuisine: "burgers",
    title: "Jingle Bucks Thursdays: $1 Original Krystals (up to 5)",
    how: "Club Krystal members, Thursdays in December. Use the Krystal app and order for pickup, or scan in store",
    value: 0.35, start: "2026-12-01", end: "2026-12-31", windows: [{ days: [4] }], verified: false,
    source: "https://sporked.com/article/krystal-has-31-days-of-christmas-deals-this-year/"
  },
  {
    id: "jj-8inch-599", item: "8-inch Turkey Tom, Pepe, Vito or Veggie for $5.99 (meal $8.99)", save: 2.5, chain: "Jimmy John's", cuisine: "subs",
    title: "$5.99 8-inch Turkey Tom, Pepe, Vito or Veggie",
    how: "Jimmy John's, order in the app or online for pickup. No end date listed",
    value: 0.2, verified: false,
    source: "https://thekrazycouponlady.com/tips/money/food-deals-near-me"
  },
  {
    id: "dunkin-2-coffee", item: "Medium hot or iced coffee for $2", save: 1.5, chain: "Dunkin'", cuisine: "coffee",
    title: "$2 medium hot or iced coffee on app orders",
    how: "Dunkin' app, Rewards Offers tab, order ahead for pickup. Check it is in your account",
    value: 0.15, end: "2027-02-28", verified: false,
    source: "https://dealsfinders.com/fastfood-coupons/"
  },
  {
    id: "pizzahut-3-pan-tue", item: "1-topping Personal Pan pizza for $3", save: 3.5, chain: "Pizza Hut", cuisine: "pizza",
    title: "$3 1-topping Personal Pan pizza on carryout Tuesdays",
    how: "Pizza Hut carryout orders on Tuesdays (app or website). No end date listed",
    value: 0.3, windows: [{ days: [2] }], verified: false,
    source: "https://www.brandeating.com/p/current-menu-promotions.html"
  },
  {
    id: "pizzahut-bogo-wings-wed", item: "Second order of boneless wings free with one bought", save: 8.0, chain: "Pizza Hut", cuisine: "pizza",
    title: "BOGO boneless wings on Wednesdays",
    code: "BOGOWINGS", how: "Pizza Hut, Wednesdays. Order for carryout in the app or website; check the deal shows for carryout. No end date listed",
    value: 0.45, windows: [{ days: [3] }], verified: false,
    source: "https://www.brandeating.com/p/current-menu-promotions.html"
  },
  {
    id: "subway-sotd-499", item: "6-inch Sub of the Day for $4.99 ($6.99 as a meal)", save: 2.5, chain: "Subway", cuisine: "subs",
    title: "$4.99 6-inch Sub of the Day",
    how: "Subway, in store or app pickup. The featured sub changes daily. No end date listed",
    value: 0.2, verified: false,
    source: "https://www.brandeating.com/p/current-menu-promotions.html"
  },
  {
    id: "potbelly-shakes-half", item: "One shake, half off (with a $5+ purchase)", save: 2.8, chain: "Potbelly", cuisine: "dessert",
    title: "50% off a shake with $5+, weekday afternoons and weekends",
    how: "Potbelly, weekdays after 3 PM and all weekend through Dec 31. One per transaction. App pickup or in shop",
    value: 0.2, end: "2026-12-31", windows: [{ days: [1, 2, 3, 4, 5], from: 15, to: 24 }, { days: [0, 6] }], verified: false,
    source: "https://thekrazycouponlady.com/tips/money/food-deals-near-me"
  },
  {
    id: "zaxbys-bogo-boneless", item: "Second 10-count Boneless Wings Meal free with one bought", save: 11.0, chain: "Zaxby's", cuisine: "chicken",
    title: "BOGO 10-count Boneless Wings Meal in the app",
    how: "Zaxby's app offer, order for pickup. Check the Offers tab, it may rotate. Listed through Feb 28",
    value: 0.5, end: "2027-02-28", verified: false,
    source: "https://dealsfinders.com/fastfood-coupons/"
  },
  {
    id: "bww-20boneless-1799", item: "Bundle: 20 boneless wings, large fries and 4 dips for $17.99", save: 7.0, chain: "Buffalo Wild Wings", cuisine: "chicken",
    title: "$17.99 bundle: 20 boneless wings, large fries, 4 dips",
    how: "Buffalo Wild Wings app or website, order for pickup. Limited time, no end date listed",
    value: 0.35, verified: false,
    source: "https://thekrazycouponlady.com/tips/money/food-deals-near-me"
  },
  {
    id: "moes-value-meal", item: "Moe Value Meal: junior burrito, two tacos or two burrito dippers, plus queso, chips, salsa and a drink for $9.95", save: 3.0, chain: "Moe's", cuisine: "mexican",
    title: "$9.95 Moe Value Meal with queso, chips and drink",
    how: "Moe's in store or app pickup. No end date listed",
    value: 0.25, verified: false,
    source: "https://thekrazycouponlady.com/tips/money/food-deals-near-me"
  },
  {
    id: "cfa-12days", chain: "Chick-fil-A", cuisine: "chicken",
    title: "12 Days of Christmas: a free item each day at participating restaurants",
    how: "Run by local Chick-fil-A owners, so the item (waffle fries, brownie, biscuit, etc.) and dates vary by location. Check the Chick-fil-A app Rewards tab for your restaurant",
    value: 0.25, end: "2026-12-31", verified: false,
    source: "https://www.nerdwallet.com/finance/news/december-restaurant-deals"
  },
  {
    id: "wingstop-bogo-10", item: "Second 10-piece wings free with one bought ($10+ order)", save: 13.0, chain: "Wingstop", cuisine: "chicken",
    title: "BOGO 10-piece wings with a $10+ order",
    how: "Wingstop app or website, order for carryout. Listed as a headline only, so check the app's offers before ordering. No end date listed",
    value: 0.5, verified: false,
    source: "https://www.mealslash.com/deals/this-week"
  },
  {
    id: "cinnabon-cinnapack-tue", item: "Any CinnaPack, 20% off", save: 3.0, chain: "Cinnabon", cuisine: "dessert",
    title: "Tuesdays: 20% off any CinnaPack, plus a $5 reward for a later order",
    how: "Cinnabon Rewards members, online or in the app for pickup. The $5 reward is good through Dec 31",
    value: 0.2, end: "2026-12-31", windows: [{ days: [2] }], verified: false,
    source: "https://thekrazycouponlady.com/tips/money/food-deals-near-me"
  },
  {
    id: "bww-bogo-boneless-thu", item: "Second order of boneless wings free (equal or lesser value)", save: 10.0, chain: "Buffalo Wild Wings", cuisine: "chicken",
    title: "Boneless Thursdays: buy one order of boneless wings, get one free",
    how: "Buffalo Wild Wings app or website, order for takeout, or dine in. Not on third-party apps. One per customer, participating locations. No end date listed",
    value: 0.5, windows: [{ days: [4] }], verified: false,
    source: "https://www.chowhound.com/2132338/best-time-bogo-buffalo-wild-wings"
  },
  {
    id: "bww-bogo50-trad-tue", item: "Second order of traditional bone-in wings, half off", save: 7.0, chain: "Buffalo Wild Wings", cuisine: "chicken",
    title: "Tuesdays: buy traditional wings, get a second order half off",
    how: "Buffalo Wild Wings app or website, order for takeout, or dine in. Not on third-party apps. One per customer, participating locations. No end date listed",
    value: 0.3, windows: [{ days: [2] }], verified: false,
    source: "https://www.chowhound.com/2132338/best-time-bogo-buffalo-wild-wings"
  },
  {
    id: "huddle-699-breakfast", item: "MVP Sausage or MVP Chicken English Muffin Sandwich plus a drink for $6.99", save: 2.0, chain: "Huddle House", cuisine: "breakfast",
    title: "$6.99 MVP English Muffin Sandwich and drink",
    how: "Huddle House, dine in or takeout. Limited time, no end date listed",
    value: 0.2, verified: false,
    source: "https://thekrazycouponlady.com/tips/money/food-deals-near-me"
  },
  {
    id: "mcd-5-sausage-mcmuffin-meal", item: "Sausage McMuffin with Egg meal for $5", save: 2.5, chain: "McDonald's", cuisine: "breakfast",
    title: "$5 Sausage McMuffin with Egg meal",
    how: "McDonald's, breakfast hours, in store or app pickup. Limited time, no end date listed",
    value: 0.25, windows: [{ days: [0, 1, 2, 3, 4, 5, 6], from: 5, to: 11 }], verified: false,
    source: "https://thekrazycouponlady.com/tips/money/food-deals-near-me"
  },
  {
    id: "tacobell-quesarito-venmo", item: "Quesarito (free on a later $5+ order)", save: 5.5, chain: "Taco Bell", cuisine: "mexican",
    title: "Free Quesarito: pay with Venmo in the app challenge, get one free on a later $5+ order",
    how: "Taco Bell app, Rewards members. Join the in-app challenge and pay with Venmo between Dec 10 and Jan 6, then use the free Quesarito on a $5+ pickup order within 14 days",
    value: 0.4, start: "2026-12-10", end: "2027-01-20", verified: false,
    source: "https://dealsfinders.com/fastfood-coupons/"
  },
  {
    id: "wendys-daves-single-half", item: "One Dave's Single, half off", save: 3.5, chain: "Wendy's", cuisine: "burgers",
    title: "50% off a Dave's Single with code FOXBigNoon",
    code: "FOXBigNoon", how: "Wendy's app, enter the code and order for pickup. No end date listed",
    value: 0.3, verified: false,
    source: "https://www.brandeating.com/p/current-menu-promotions.html"
  },
  {
    id: "daves-shake-15", item: "Small shake (free with a $15+ app order)", save: 5.0, chain: "Dave's Hot Chicken", cuisine: "dessert",
    title: "Free small shake with a $15+ in-app order",
    how: "Dave's Hot Chicken app, Frequent Fryer members. Order ahead for pickup",
    value: 0.3, start: "2026-12-19", end: "2027-01-03", verified: false,
    source: "https://thekrazycouponlady.com/tips/money/food-deals-near-me"
  },
  {
    id: "panda-family-meal", item: "Family Meal: 3 large entrees and 2 large sides, from about $35", save: 10.0, chain: "Panda Express", cuisine: "asian",
    title: "5-person Family Meal from about $35",
    how: "Panda Express app or website, order for pickup. Price varies by store. No end date listed",
    value: 0.3, verified: false,
    source: "https://dealsfinders.com/fastfood-coupons/"
  },
  {
    id: "panda-survey-entree", item: "Small a la carte entree (free with a two-entree plate)", save: 5.5, chain: "Panda Express", cuisine: "asian",
    title: "Free small entree with a 2-entree plate, via receipt survey code",
    how: "Take the survey on a Panda Express receipt for a code, then use it on your next order (in store or online pickup). One per receipt",
    value: 0.35, verified: false,
    source: "https://dealsfinders.com/fastfood-coupons/"
  },
  {
    id: "qdoba-minibowl-10", item: "Mini Bowl Meal: mini bowl, chips and dip, and a fountain drink for $10", save: 3.0, chain: "Qdoba", cuisine: "mexican",
    title: "$10 Mini Bowl Meal with chips, dip and drink",
    how: "Qdoba app or website, order for pickup. Limited time, no end date listed",
    value: 0.2, verified: false,
    source: "https://thekrazycouponlady.com/tips/money/food-deals-near-me"
  },
  {
    id: "tropical-freesmoothie-1228", item: "24 oz. smoothie (free with any Tropic Bowl or food item)", save: 8.0, chain: "Tropical Smoothie", cuisine: "smoothie",
    title: "Free 24 oz. smoothie with any food item or bowl, Dec 28 to Jan 3",
    code: "CHEER26", how: "Tropical Smoothie app or website, order for pickup. One per order; add-ins cost extra. Not valid for orders placed in the cafe",
    value: 0.5, start: "2026-12-28", end: "2027-01-03", verified: true,
    source: "https://www.eatdrinkdeals.com/tropical-smoothie-coupons/"
  },
  {
    id: "subway-fl1299", item: "Two footlongs for $12.99", save: 7.0, chain: "Subway", cuisine: "subs",
    title: "Two footlongs for $12.99 with code FL1299",
    code: "FL1299", how: "Subway app or website, order for pickup. Participating stores only, so test the code in your cart. Double meat, bacon and guacamole cost extra. One listing says it ends Dec 31",
    value: 0.35, end: "2026-12-31", verified: false,
    source: "https://fastfoodbrief.com/deals/subway"
  },
  {
    id: "moes-monday-699", item: "One burrito or bowl for $6.99 (Homewrecker or build-your-own)", save: 4.0, chain: "Moe's", cuisine: "mexican",
    title: "Moe Monday: $6.99 burrito or bowl",
    how: "Moe's Rewards members. Tap the Moe Monday deal in the app and order for pickup or in restaurant. Excludes Moe Meat, Moe Cheese and Edgy Veggie. No end date listed",
    value: 0.35, windows: [{ days: [1] }], verified: true,
    source: "https://www.eatdrinkdeals.com/moes-grill-daily-deals-menu/"
  },
  {
    id: "bk-whopper-wed", item: "One Whopper or Impossible Whopper for $3.98", save: 3.5, chain: "Burger King", cuisine: "burgers",
    title: "Whopper Wednesday: $3.98 Whopper",
    how: "Burger King app or website, Royal Perks members, order for pickup. Limit 1 per account, participating locations. No end date listed",
    value: 0.4, windows: [{ days: [3] }], verified: true,
    source: "https://fastfoodbrief.com/deals/burger-king"
  },
  {
    id: "bk-snoopy-game", chain: "Burger King", cuisine: "burgers",
    title: "Snoopy's Holiday Hangout: play daily for free food with a $3+ purchase",
    how: "Burger King app or website, one play a day through Dec 31. The prize is random (bonus Crowns or a food item), so the item varies",
    value: 0.15, end: "2026-12-31", verified: false,
    source: "https://fastfoodbrief.com/deals/burger-king"
  },
  {
    id: "firehouse-matchup", chain: "Firehouse Subs", cuisine: "subs",
    title: "Holiday Match-Up game: win 100 to 1,000 bonus points a day through Dec 31",
    how: "Firehouse Subs app, Rewards members, no purchase needed. Prizes are points, not food (a free cookie costs 4,000 points)",
    value: 0.05, end: "2026-12-31", verified: false,
    source: "https://thefreebieguy.com/firehouse-subs-deals-freebies/"
  },
  {
    id: "kfc-bogo-bowl", item: "Second Bowl Combo free (same as the one bought)", save: 8.0, chain: "KFC", cuisine: "chicken",
    title: "BOGO Bowl Combo for KFC Rewards members",
    how: "KFC app or website, order for pickup. Redeem the offer before checkout. One per account, participating stores. One listing says it ends Jan 3",
    value: 0.5, end: "2027-01-03", verified: true,
    source: "https://www.eatdrinkdeals.com/kfc-coupons-deals-specials/"
  },
  {
    id: "kfc-bucket-day", item: "Bucket of the Day for $10 (changes by weekday: 8-piece chicken on Tuesdays, wings, tenders or nuggets other days)", save: 7.0, chain: "KFC", cuisine: "chicken",
    title: "$10 Bucket of the Day, Monday to Friday",
    how: "KFC in store or KFC app pickup. Not on third-party delivery apps. Listings disagree on which bucket runs which day, so check the app. No end date listed",
    value: 0.4, windows: [{ days: [1, 2, 3, 4, 5] }], verified: false,
    source: "https://fastfoodbrief.com/deals/kfc"
  },
  {
    id: "dominos-mixmatch-699", item: "Two or more items at $6.99 each: medium 2-topping pizza, boneless wings, sandwich, pasta or cheesy bread", save: 7.0, chain: "Domino's", cuisine: "pizza",
    title: "Mix & Match: any 2 or more for $6.99 each",
    how: "Domino's app or website, choose carryout. Must buy at least two. Prices can vary by store. No end date listed",
    value: 0.35, verified: false,
    source: "https://www.brandeating.com/p/current-menu-promotions.html"
  },
  {
    id: "pizzahut-7-deallovers", item: "Two or more items at $7 each: medium 1-topping pizza, Melt, 8 boneless wings, pasta and more", save: 7.0, chain: "Pizza Hut", cuisine: "pizza",
    title: "$7 Deal Lover's Menu: pick 2 or more",
    how: "Pizza Hut app or website, Deals tab. Choose carryout and check the deal shows. Must buy at least two. No end date confirmed",
    value: 0.35, verified: false,
    source: "https://fastfoodbrief.com/deals/pizza-hut"
  },
  {
    id: "pizzahut-melt-mon", item: "One Melt for $4.99 (limit 4)", save: 2.5, chain: "Pizza Hut", cuisine: "pizza",
    title: "$4.99 Melt Mondays",
    how: "Pizza Hut, Mondays. Order in the app or website and check the deal shows for carryout. No end date listed",
    value: 0.25, windows: [{ days: [1] }], verified: false,
    source: "https://www.brandeating.com/p/current-menu-promotions.html"
  },
  {
    id: "papajohns-large-899", item: "Large 1-topping pizza for $8.99", save: 7.0, chain: "Papa Johns", cuisine: "pizza",
    title: "Large 1-topping carryout pizza from $8.99",
    how: "Papa Johns app or website, carryout. Price varies by store. No end date listed",
    value: 0.4, verified: false,
    source: "https://www.brandeating.com/p/current-menu-promotions.html"
  },
  {
    id: "wendys-daves-double-999", item: "Dave's Double combo (small fries and small drink) for $9.99", save: 3.0, chain: "Wendy's", cuisine: "burgers",
    title: "$9.99 Dave's Double Combo",
    how: "Wendy's in store or app pickup. Limited time, no end date listed. Also a $7.99 Dave's Single Combo",
    value: 0.25, start: "2026-12-17", verified: true,
    source: "https://www.eatdrinkdeals.com/wendys-coupons-wendys-specials-2/"
  },
  {
    id: "wendys-99c-drink", item: "Any-size soft drink for $0.99 (with any purchase)", save: 1.8, chain: "Wendy's", cuisine: "burgers",
    title: "$0.99 any-size soft drink with a purchase",
    how: "Wendy's app coupon, order for pickup or scan in store. One app coupon per order; varies by location. No end date listed",
    value: 0.2, verified: false,
    source: "https://www.eatdrinkdeals.com/wendys-coupons-wendys-specials-2/"
  },
  {
    id: "arbys-meat3-799", item: "Meat & 3 Box: one sandwich, three sides and a small drink for $7.99", save: 4.0, chain: "Arby's", cuisine: "burgers",
    title: "$7.99 Meat & 3 Box",
    how: "Arby's in store or app pickup. Choose Ham & Swiss Melt, Crispy Chicken or Buffalo Chicken. No end date listed",
    value: 0.3, verified: false,
    source: "https://www.brandeating.com/p/current-menu-promotions.html"
  },
  {
    id: "krystal-merry-mornings", item: "Any biscuit, small tots and a small coffee for $4", save: 2.0, chain: "Krystal", cuisine: "breakfast",
    title: "$4 Merry Mornings breakfast in December",
    how: "Club Krystal members, Krystal app pickup or scan in store, during breakfast hours",
    value: 0.25, end: "2026-12-31", windows: [{ days: [0, 1, 2, 3, 4, 5, 6], from: 5, to: 11 }], verified: false,
    source: "https://sporked.com/article/krystal-has-31-days-of-christmas-deals-this-year/"
  },
  {
    id: "shakeshack-bogo-ourtreat", item: "Second Single ShackBurger free with one bought (up to $9.99)", save: 8.0, chain: "Shake Shack", cuisine: "burgers",
    title: "BOGO Single ShackBurger with code OURTREAT, through Dec 31",
    code: "OURTREAT", how: "Add two Single ShackBurgers in the app, on the website or at a kiosk, then enter the code. Not at the drive-thru or in third-party apps. Some older listings say it ended Dec 21",
    value: 0.5, end: "2026-12-31", verified: true,
    source: "https://www.qsrmagazine.com/news/shake-shack-offers-buy-one-get-one-free-shackburgers-through-december-31/"
  },
  {
    id: "subway-fl699-wed", item: "One footlong for $6.99", save: 4.5, chain: "Subway", cuisine: "subs",
    title: "$6.99 footlong on Wednesdays with code FL699",
    code: "FL699", how: "Subway app or website, Sub Club members, order for pickup. Many stores turn this code off, so test it in your cart. No end date listed",
    value: 0.35, windows: [{ days: [3] }], verified: false,
    source: "https://thefreebieguy.com/cheap-wednesday-food-deals/"
  },
  {
    id: "kfc-4off10", item: "Whole order of $10+", save: 4.0, chain: "KFC", cuisine: "chicken",
    title: "$4 off a $10+ order for KFC Rewards members",
    how: "KFC app or website, order for pickup. Redeem the offer before checkout, one per account. No end date listed",
    value: 0.35, verified: false,
    source: "https://dealsfinders.com/fastfood-coupons/"
  },
  {
    id: "kfc-steak-wed", item: "Country Fried Steak Meal for $4.99", save: 3.0, chain: "KFC", cuisine: "chicken",
    title: "$4.99 Country Fried Steak Meal on Wednesdays",
    how: "KFC, participating locations. Check that your store has it before ordering pickup. No end date listed",
    value: 0.3, windows: [{ days: [3] }], verified: false,
    source: "https://thefreebieguy.com/cheap-wednesday-food-deals/"
  },
  {
    id: "hardees-tue-tenders", item: "Second 3-piece chicken tenders free with one bought", save: 6.0, chain: "Hardee's", cuisine: "chicken",
    title: "BOGO 3-piece chicken tenders on Tuesdays",
    how: "Hardee's, Tuesdays. Check the app for pickup orders. No end date listed",
    value: 0.45, windows: [{ days: [2] }], verified: false,
    source: "https://thefreebieguy.com/cheap-tuesday-food-deals/"
  },
  {
    id: "pizzahut-bighut-10", item: "Large pizza with up to 3 toppings for $10", save: 8.0, chain: "Pizza Hut", cuisine: "pizza",
    title: "Big Hut Deal: $10 large 3-topping pizza",
    how: "Pizza Hut app or website, choose carryout. Limited time, no end date listed",
    value: 0.45, verified: false,
    source: "https://thekrazycouponlady.com/tips/money/food-deals-near-me"
  },
  {
    id: "daves-peppermint-shake", item: "Small Top-Loaded Peppermint Oreo Shake (free with any purchase)", save: 5.0, chain: "Dave's Hot Chicken", cuisine: "dessert",
    title: "Free small Peppermint Oreo Shake with any purchase",
    how: "Dave's Hot Chicken app, rewards members, order for pickup. One listing says a $15+ order is needed, so check the app",
    value: 0.35, end: "2027-01-03", verified: false,
    source: "https://thefreebieguy.com/cheap-wednesday-food-deals/"
  },
  {
    id: "lc-touchdown-15", item: "Whole order of $15+, 15% off (up to $5)", save: 2.5, chain: "Little Caesars", cuisine: "pizza",
    title: "15% off $15+ with code TOUCHDOWN",
    code: "TOUCHDOWN", how: "Little Caesars app or website, choose pickup. Through Feb 14",
    value: 0.15, end: "2027-02-14", verified: false,
    source: "https://thekrazycouponlady.com/tips/money/food-deals-near-me"
  },
  {
    id: "teriyakimadness-20off-1230", item: "Whole order, 20% off", save: 3.0, chain: "Teriyaki Madness", cuisine: "asian",
    title: "20% off plus double points, Dec 30 to Jan 1",
    how: "Teriyaki Madness app or website, Mad Rewards members, order for pickup",
    value: 0.2, start: "2026-12-30", end: "2027-01-01", verified: false,
    source: "https://thekrazycouponlady.com/tips/money/new-years-restaurant-freebies"
  },
  {
    id: "tijuanaflats-dessert-1228", item: "One dessert (free with any purchase)", save: 3.5, chain: "Tijuana Flats", cuisine: "mexican",
    title: "Free dessert with any purchase, Dec 28 to Jan 3",
    how: "Flathead Rewards members. Check the reward in your account, then order for pickup",
    value: 0.25, start: "2026-12-28", end: "2027-01-03", verified: false,
    source: "https://thekrazycouponlady.com/tips/money/new-years-restaurant-freebies"
  },
  {
    id: "fazolis-bogo-alfredo-1229", item: "Second Fettuccine Alfredo free with one bought", save: 8.0, chain: "Fazoli's", cuisine: "sitdown",
    title: "BOGO Fettuccine Alfredo, Dec 29 to Jan 3",
    code: "NewYear26", how: "Fazoli's website or app, order for pickup, or use the app in store",
    value: 0.5, start: "2026-12-29", end: "2027-01-03", verified: false,
    source: "https://thekrazycouponlady.com/tips/money/new-years-restaurant-freebies"
  },
  {
    id: "marcos-medium-899", item: "Medium 1-topping pizza for $8.99", save: 5.0, chain: "Marco's Pizza", cuisine: "pizza",
    title: "$8.99 medium 1-topping pizza with code EM1T899",
    code: "EM1T899", how: "Marco's app or website, choose carryout. No end date listed",
    value: 0.35, verified: false,
    source: "https://thekrazycouponlady.com/tips/money/food-deals-near-me"
  },
  {
    id: "marcos-margherita-1299", item: "Large Margherita Magnifico pizza for $12.99", save: 5.0, chain: "Marco's Pizza", cuisine: "pizza",
    title: "$12.99 large Margherita Magnifico with code ETRYMARG",
    code: "ETRYMARG", how: "Marco's app or website, choose carryout. No end date listed",
    value: 0.35, verified: false,
    source: "https://sporked.com/article/every-fast-food-deal-this-week-11/"
  },
  {
    id: "insomnia-bogo", item: "Second cookie free with one bought", save: 3.0, chain: "Insomnia Cookies", cuisine: "dessert",
    title: "BOGO cookies, Monday to Thursday, 2 to 5 PM",
    how: "Insomnia Cookies, 2 to 5 PM. Check that it applies to pickup orders at your store. No end date listed",
    value: 0.3, windows: [{ days: [1, 2, 3, 4], from: 14, to: 17 }], verified: false,
    source: "https://thekrazycouponlady.com/tips/money/food-deals-near-me"
  },
  {
    id: "baskin-31off-1231", item: "Ice cream scoops, 31% off", save: 1.5, chain: "Baskin-Robbins", cuisine: "dessert",
    title: "31% off all scoops on Dec 31",
    how: "Baskin-Robbins, in shop, Dec 31 only. Participating stores",
    value: 0.2, start: "2026-12-31", end: "2026-12-31", verified: false,
    source: "https://thekrazycouponlady.com/tips/money/new-years-restaurant-freebies"
  },
  {
    id: "captainds-599", item: "Full meal for $5.99: Seafood Trio, 2-piece Fish & Fries or Old Bay white fish", save: 3.0, chain: "Captain D's", cuisine: "sitdown",
    title: "$5.99 Full Meal Deals",
    how: "Captain D's in store, or check the app for pickup. No end date listed",
    value: 0.25, verified: false,
    source: "https://thekrazycouponlady.com/tips/money/food-deals-near-me"
  },
  {
    id: "checkers-bigbuford-mon", item: "One Big Buford burger for $3", save: 3.0, chain: "Checkers", cuisine: "burgers",
    title: "Mondays: $3 Big Buford",
    how: "Checkers & Rally's Rewards app, Mondays. Limited time, no end date listed",
    value: 0.35, windows: [{ days: [1] }], verified: false,
    source: "https://thekrazycouponlady.com/tips/money/food-deals-near-me"
  },
  {
    id: "bww-picksix-1999", item: "Bundle: two entrees, two sides and two drinks for $19.99", save: 10.0, chain: "Buffalo Wild Wings", cuisine: "chicken",
    title: "$19.99 Pick Six meal for two",
    how: "Buffalo Wild Wings app or website, order for takeout, or dine in. No end date listed",
    value: 0.4, verified: false,
    source: "https://thekrazycouponlady.com/tips/money/food-deals-near-me"
  },
  {
    id: "bk-bogo-ocs", item: "Second Original Chicken Sandwich free with one bought", save: 6.0, chain: "Burger King", cuisine: "burgers",
    title: "BOGO Original Chicken Sandwich",
    how: "Burger King app or website, Offers page, order for pickup. Varies by store. No end date listed",
    value: 0.45, verified: false,
    source: "https://www.eatdrinkdeals.com/burgerking-menu/"
  },
  {
    id: "bk-whopper-meal-899", item: "Whopper meal (small fries and small drink) for $8.99", save: 2.5, chain: "Burger King", cuisine: "burgers",
    title: "$8.99 Whopper Meal",
    how: "Burger King app or website, Offers page, order for pickup. Varies by store. No end date listed",
    value: 0.2, verified: false,
    source: "https://www.eatdrinkdeals.com/burgerking-menu/"
  },
  {
    id: "hardees-steak-3", item: "One Flame-Grilled Steak menu item for $2 or $3", save: 4.0, chain: "Hardee's", cuisine: "burgers",
    title: "$2 or $3 steak menu item for My Rewards members",
    how: "Hardee's app or website, order for pickup. Not valid in the restaurant, on delivery or in combos. Through Dec 31",
    value: 0.4, end: "2026-12-31", verified: true,
    source: "https://www.eatdrinkdeals.com/hardees-specials-deals/"
  },
  {
    id: "hardees-original-bag-599", item: "Bundle: two sandwiches (Hot Ham 'N' Cheese or Double Cheeseburger), a tender wrap, fries and a drink for $5.99", save: 6.0, chain: "Hardee's", cuisine: "burgers",
    title: "$5.99 Original Bag",
    how: "Hardee's in store or app pickup. Participating stores. No end date listed",
    value: 0.4, verified: false,
    source: "https://www.eatdrinkdeals.com/hardees-specials-deals/"
  },
  {
    id: "mcd-bigmac-meal-8", item: "Big Mac meal for $8", save: 2.5, chain: "McDonald's", cuisine: "burgers",
    title: "$8 Big Mac meal",
    how: "McDonald's in store or app pickup. Limited time, no end date listed",
    value: 0.25, verified: false,
    source: "https://thekrazycouponlady.com/tips/money/food-deals-near-me"
  },
  {
    id: "mcd-5-mcchicken-meal", item: "McChicken meal deal for $5 (McDouble version $6)", save: 3.5, chain: "McDonald's", cuisine: "burgers",
    title: "$5 McChicken or $6 McDouble Meal Deal",
    how: "McDonald's in store or app pickup. Prices vary by store. No end date listed",
    value: 0.3, verified: false,
    source: "https://fastfoodbrief.com/"
  },
  {
    id: "wendys-biggie-bag-6", item: "Biggie Bag combo for $6", save: 4.0, chain: "Wendy's", cuisine: "burgers",
    title: "$6 Biggie Bag",
    how: "Wendy's in store or app pickup, no app needed. Prices vary by store. No end date listed",
    value: 0.3, verified: false,
    source: "https://fastfoodbrief.com/"
  },
  {
    id: "tacobell-luxe-box-5", item: "Classic Luxe Cravings Box combo for $5 (Supreme box $7)", save: 4.0, chain: "Taco Bell", cuisine: "mexican",
    title: "$5 Classic Luxe Box",
    how: "Taco Bell app or in store, order for pickup. Prices vary by store. No end date listed",
    value: 0.35, verified: false,
    source: "https://fastfoodbrief.com/"
  },
  {
    id: "kfc-30off-8pc", item: "8-piece chicken meal, 30% off", save: 8.0, chain: "KFC", cuisine: "chicken",
    title: "30% off an 8-piece chicken meal for KFC Rewards members",
    how: "KFC app or website, order for pickup. Redeem the offer before checkout, one per account. No end date listed",
    value: 0.4, verified: false,
    source: "https://dealsfinders.com/fastfood-coupons/"
  },
  {
    id: "kfc-free-sandwich", item: "Chicken sandwich (free with a $1+ purchase)", save: 5.5, chain: "KFC", cuisine: "chicken",
    title: "Free sandwich with a $1+ purchase for KFC Rewards members",
    how: "KFC app or website, order for pickup. May not be in every account, so check your offers. No end date listed",
    value: 0.4, verified: false,
    source: "https://dealsfinders.com/fastfood-coupons/"
  },
  {
    id: "panera-mixmatch-499", item: "Half-portion menu items for $4.99 each", save: 2.0, chain: "Panera", cuisine: "sitdown",
    title: "$4.99 Mix & Match menu",
    how: "Panera app or website, order for pickup. Participating cafes, no end date listed",
    value: 0.2, verified: false,
    source: "https://thekrazycouponlady.com/tips/money/food-deals-near-me"
  },
  {
    id: "subway-delifaves-399", item: "One 6-inch Deli Faves sub for $3.99", save: 2.5, chain: "Subway", cuisine: "subs",
    title: "$3.99 6-inch Deli Faves",
    how: "Subway, in store or app pickup. Participating stores. No end date listed",
    value: 0.25, verified: false,
    source: "https://www.brandeating.com/p/current-menu-promotions.html"
  },
  {
    id: "tropical-score-2smoothie", item: "24 oz. smoothie for $2 (with a food item or Tropic Bowl)", save: 6.0, chain: "Tropical Smoothie", cuisine: "smoothie",
    title: "$2 24 oz. smoothie with food on Sundays and Mondays, code SCORE",
    code: "SCORE", how: "Tropical Smoothie app or website, order for pickup. Sundays and Mondays through Jan 11",
    value: 0.4, end: "2027-01-11", windows: [{ days: [0, 1] }], verified: false,
    source: "https://thekrazycouponlady.com/tips/money/food-deals-near-me"
  },
  {
    id: "kfc-bogo-macbowl", item: "Second Mac & Cheese Bowl Combo free with one bought", save: 8.0, chain: "KFC", cuisine: "chicken",
    title: "BOGO Mac & Cheese Bowl Combo for KFC Rewards members",
    how: "KFC app or website, order for pickup. Redeem the offer before checkout. Through Jan 31, participating stores",
    value: 0.5, end: "2027-01-31", verified: false,
    source: "https://thefreebieguy.com/new-years-freebies-deals/"
  },
  {
    id: "kfc-tenders-box-5", item: "3-piece Original Recipe Tenders box for $5", save: 2.5, chain: "KFC", cuisine: "chicken",
    title: "$5 three-piece Tenders box",
    how: "KFC in store or app pickup. Prices vary by store. No end date listed",
    value: 0.25, verified: false,
    source: "https://thefreebieguy.com/new-years-freebies-deals/"
  },
  {
    id: "tacobell-discovery-box-9", item: "Box: Birria Dipping Quesadilla, Beef Chalupa Supreme, chips and cheese, and a medium drink for $9", save: 5.0, chain: "Taco Bell", cuisine: "mexican",
    title: "$9 Discovery Luxe Box",
    how: "Taco Bell app or in store, order for pickup. Prices vary by store. Limited time, no end date listed",
    value: 0.35, start: "2026-12-10", verified: false,
    source: "https://www.eatdrinkdeals.com/taco-bell-coupons-freebies/"
  },
  {
    id: "schlotzskys-bogo-pizza-wed", item: "Second pizza free with one bought (equal or lower price, not kid pizzas)", save: 9.0, chain: "Schlotzsky's", cuisine: "subs",
    title: "BOGO pizza on Wednesdays",
    how: "Schlotzsky's, Wednesdays. Some shops require the app, so check that it applies to your pickup order. No end date listed",
    value: 0.5, windows: [{ days: [3] }], verified: false,
    source: "https://thefreebieguy.com/cheap-wednesday-food-deals/"
  },
  {
    id: "lamadeleine-12days-1226", chain: "La Madeleine", cuisine: "sitdown",
    title: "12 Days After Christmas: a daily treat for rewards members, Dec 26 to Jan 6",
    how: "Bonjour Rewards members. The treat changes daily and the items are not listed, so check the La Madeleine app and whether it works for pickup",
    value: 0.25, start: "2026-12-26", end: "2027-01-06", verified: false,
    source: "https://thekrazycouponlady.com/tips/money/food-deals-near-me"
  },
  {
    id: "crumbl-12-sixpack", item: "6-pack of regular cookies, or 12 minis (Pink Sugar and Milk Chocolate Chip), for $12", save: 10.0, chain: "Crumbl", cuisine: "dessert",
    title: "$12 six-pack of cookies or 12 minis, through Dec 31",
    how: "Participating Crumbl shops. Listings do not say whether it works in the app, so check your store's app menu for pickup",
    value: 0.45, start: "2026-12-04", end: "2026-12-31", verified: false,
    source: "https://www.hercampus.com/life/crumbl-holiday-2026-deals-specials/"
  },
  {
    id: "crackerbarrel-takehome-5", item: "One Take Home Meal for $5 with a regular entree ($6 at some locations)", save: 5.0, chain: "Cracker Barrel", cuisine: "sitdown",
    title: "$5 Take Home Meal when you buy a regular entree",
    how: "Add it to an online order for pickup, or to a dine-in order. While supplies last, no end date listed",
    value: 0.35, verified: false,
    source: "https://www.eatdrinkdeals.com/cracker-barrel-specials-menu/"
  },
  {
    id: "wingstop-boneless-1699", item: "Bundle: 20 boneless wings, fries and 2 dips for $16.99", save: 7.0, chain: "Wingstop", cuisine: "chicken",
    title: "$16.99 Boneless Meal Deal: 20 boneless wings, fries, 2 dips",
    how: "Wingstop, order for carryout. No end date listed, so check the price at your store",
    value: 0.35, verified: false,
    source: "https://thekrazycouponlady.com/tips/money/food-deals-near-me"
  },
  {
    id: "dominos-perfect-combo", item: "Bundle: two medium 1-topping pizzas and two 16-piece Bread Bites for $19.99", save: 8.0, chain: "Domino's", cuisine: "pizza",
    title: "$19.99 Perfect Combo: 2 medium pizzas and 2 Bread Bites",
    how: "Domino's app or website, choose carryout. Prices can vary by store. No end date listed",
    value: 0.35, verified: false,
    source: "https://www.brandeating.com/p/current-menu-promotions.html"
  },
  {
    id: "firehouse-daily-859", item: "The day's featured sub for $8.59 (changes by weekday)", save: 2.0, chain: "Firehouse Subs", cuisine: "subs",
    title: "$8.59 sub of the day",
    how: "Firehouse Subs, a different sub each weekday. Price varies by market, and app pickup is not confirmed. No end date listed",
    value: 0.2, verified: false,
    source: "https://www.findmecheapfood.com/chain-deals/firehouse-subs"
  },
  {
    id: "bk-dblcheese-fries-599", item: "Double Cheeseburger and fries for $5.99", save: 2.0, chain: "Burger King", cuisine: "burgers",
    title: "$5.99 Double Cheeseburger and fries",
    how: "Burger King app or website offers page, order for pickup. Price may vary by store. No end date listed",
    value: 0.2, verified: false,
    source: "https://www.eatdrinkdeals.com/burgerking-menu/"
  },
  {
    id: "pita-mon-gyro", item: "Gyro or chicken gyro street pita with one side for $6", save: 6.0, chain: "PITA Mediterranean Street Food", cuisine: "mediterranean",
    title: "Mondays: $6 gyro street pita with a side",
    how: "PITA, dine in or takeout, order online or in store. Listed in a July 2026 Atlanta roundup, no end date, so confirm with your store",
    value: 0.45, windows: [{ days: [1] }], verified: false,
    source: "https://atlantafi.com/eat-cheap-foos-specials-atlanta/"
  },
  {
    id: "pita-tue-falafel", item: "Falafel pita or falafel rice bowl for $6", save: 4.5, chain: "PITA Mediterranean Street Food", cuisine: "mediterranean",
    title: "Tuesdays: $6 falafel pita or rice bowl",
    how: "PITA, dine in or carry-out. From an undated older post, so call your store to confirm it still runs",
    value: 0.35, windows: [{ days: [2] }], verified: false,
    source: "https://www.disharoundtown.com/news/wrap-up-daily-specials-at-pita-mediterranean-street-food"
  },
  {
    id: "pita-thu-ricebowl", item: "One rice bowl for $6 (steak or seafood $1 more)", save: 5.5, chain: "PITA Mediterranean Street Food", cuisine: "mediterranean",
    title: "Thursdays: $6 rice bowl",
    how: "PITA, dine in or carry-out. From an undated older post, so call your store to confirm it still runs",
    value: 0.4, windows: [{ days: [4] }], verified: false,
    source: "https://www.disharoundtown.com/news/wrap-up-daily-specials-at-pita-mediterranean-street-food"
  },
  {
    id: "pita-fri-loadedfries", item: "Loaded fries for $6", save: 3.5, chain: "PITA Mediterranean Street Food", cuisine: "mediterranean",
    title: "Fridays: $6 loaded fries",
    how: "PITA, dine in or carry-out. From an undated older post, so call your store to confirm it still runs",
    value: 0.3, windows: [{ days: [5] }], verified: false,
    source: "https://www.disharoundtown.com/news/wrap-up-daily-specials-at-pita-mediterranean-street-food"
  },
  {
    id: "olivegarden-takehome-6", item: "One Take Home entree for $6 with an entree: Fettuccine Alfredo, Five Cheese Ziti or Spaghetti with Meat Sauce", save: 9.0, chain: "Olive Garden", cuisine: "sitdown",
    title: "$6 Take Home entree when you buy an entree",
    how: "Add it to a To Go order online or in the restaurant, one per entree. No soup, salad or breadsticks with it. Price varies by location, no end date listed",
    value: 0.45, verified: true,
    source: "https://www.olivegarden.com/specials/take-home-offer"
  },
  {
    id: "outback-joeyfree-mon", item: "One kids' Joey meal (free with an adult entree)", save: 7.0, chain: "Outback", cuisine: "sitdown",
    title: "Mondays: free Joey kids' meal with an adult entree",
    code: "JOEYFREE", how: "Outback app or website with the code, choose pickup. No end date listed",
    value: 0.35, windows: [{ days: [1] }], verified: false,
    source: "https://thekrazycouponlady.com/tips/money/food-promo-codes"
  },
  {
    id: "bojangles-tender-tue", item: "Second 3-piece tender combo free with one bought", save: 10.0, chain: "Bojangles", cuisine: "chicken",
    title: "Tender Tuesday: BOGO 3-piece tender combo",
    how: "Bojangles online orders only, Tuesdays. Choose pickup. Participating locations, no end date listed",
    value: 0.5, windows: [{ days: [2] }], verified: false,
    source: "https://dealsfinders.com/fastfood-coupons/"
  },
  {
    id: "hardees-bogo-1-sandwich", item: "Second Hand-Breaded Chicken Sandwich for $1 (Original, Nashville Hot or BLT)", save: 5.5, chain: "Hardee's", cuisine: "chicken",
    title: "Buy one Hand-Breaded Chicken Sandwich, get one for $1",
    how: "Hardee's app or website, My Rewards members, order for pickup. One per user, not on third-party apps. No end date listed",
    value: 0.45, verified: false,
    source: "https://dealsfinders.com/fastfood-coupons/"
  },
  {
    id: "hardees-wrappy-hour", item: "Hand-Breaded Tender Wraps for $1 each, up to 2", save: 4.0, chain: "Hardee's", cuisine: "chicken",
    title: "WrAPPy Hour: $1 tender wraps, 2 to 5 PM",
    how: "Hardee's app or website, order for pickup, 2 to 5 PM. One offer per user, not on third-party apps. No end date listed",
    value: 0.4, windows: [{ days: [0, 1, 2, 3, 4, 5, 6], from: 14, to: 17 }], verified: false,
    source: "https://dealsfinders.com/fastfood-coupons/"
  },
  {
    id: "hardees-primerib-599", item: "One Prime Rib Single Angus Burger for $5.99", save: 3.0, chain: "Hardee's", cuisine: "burgers",
    title: "$5.99 Prime Rib Single Angus Burger",
    how: "Hardee's app only, My Rewards members, order for pickup. Limited time, no end date listed",
    value: 0.3, verified: false,
    source: "https://dealsfinders.com/fastfood-coupons/"
  },
  {
    id: "hardees-1-drink", item: "Any-size soft drink or hand-crafted lemonade for $1, up to 4", save: 2.0, chain: "Hardee's", cuisine: "burgers",
    title: "$1 any-size soft drink or lemonade",
    how: "Hardee's app or website, My Rewards members, order for pickup. Not on third-party apps. No end date listed",
    value: 0.2, verified: false,
    source: "https://dealsfinders.com/fastfood-coupons/"
  },
  {
    id: "kfc-20-weekday-bucket", item: "Bundle: 8 tenders, 2 large sides, 4 biscuits and 4 sauces for $20", save: 8.0, chain: "KFC", cuisine: "chicken",
    title: "$20 Weekday Bucket: 8 tenders, 2 large sides, 4 biscuits",
    how: "KFC in store or in the KFC app for pickup, weekdays. Not on third-party apps. No end date listed",
    value: 0.35, windows: [{ days: [1, 2, 3, 4, 5] }], verified: false,
    source: "https://fastfoodbrief.com/deals/kfc"
  },
  {
    id: "kfc-holiday-family-1999", item: "Bundle: 10 pieces of chicken, large mashed potatoes with gravy and 4 biscuits for $19.99", save: 8.0, chain: "KFC", cuisine: "chicken",
    title: "$19.99 Holiday Family Meal",
    how: "KFC, participating locations, not on third-party apps. Listed for the December 2026 holiday season",
    value: 0.35, end: "2026-12-31", verified: false,
    source: "https://fastfoodbrief.com/deals/kfc"
  },
  {
    id: "kfc-taste-4pc-10", item: "Meal: 4 pieces of chicken, 2 mashed potatoes with gravy and 2 biscuits for $10", save: 4.0, chain: "KFC", cuisine: "chicken",
    title: "$10 Taste of KFC 4-piece meal",
    how: "KFC app, website or in store, choose pickup. Local prices vary, no end date listed",
    value: 0.3, verified: false,
    source: "https://fastfoodbrief.com/deals/kfc"
  },
  {
    id: "kfc-taste-2pc-499", item: "Meal: 2 pieces of chicken, mashed potatoes and a biscuit for $4.99", save: 3.0, chain: "KFC", cuisine: "chicken",
    title: "$4.99 Taste of KFC 2-piece meal",
    how: "KFC app, website or in store, choose pickup. Local prices vary, no end date listed",
    value: 0.3, verified: false,
    source: "https://dealsfinders.com/fastfood-coupons/"
  },
  {
    id: "wingstop-70c-montue", item: "Boneless wings for $0.70 each", save: 5.0, chain: "Wingstop", cuisine: "chicken",
    title: "Mondays and Tuesdays: 70-cent boneless wings",
    how: "Wingstop in store, online or in the app, choose carryout. No end date listed. Savings assume 10 wings",
    value: 0.35, windows: [{ days: [1, 2] }], verified: false,
    source: "https://hip2save.com/deals/cheap-eats/"
  },
  {
    id: "tacobell-enchilada-burrito-3", item: "One Chicken Enchilada Burrito for $3", save: 1.5, chain: "Taco Bell", cuisine: "mexican",
    title: "$3 Chicken Enchilada Burrito",
    how: "Taco Bell Luxe Value Menu. Limited time, no end date listed",
    value: 0.15, verified: false,
    source: "https://www.brandeating.com/2026/12/taco-bell-new-3-dollar-chicken-enchilada-burrito.html"
  },
  {
    id: "tacobell-nachofries-challenge", item: "Regular Nacho Fries (free on a later $10+ order)", save: 2.7, chain: "Taco Bell", cuisine: "mexican",
    title: "Order in the app by Dec 31, get free Nacho Fries on a later $10+ order",
    how: "Taco Bell app, Rewards members. Join the in-app challenge and place any order by Dec 31. The reward arrives that night",
    value: 0.2, start: "2026-12-10", end: "2026-12-31", verified: false,
    source: "https://dealsfinders.com/fastfood-coupons/"
  },
  {
    id: "jm-hot-italian-895", item: "One Regular Mike's Hot Italian sub for $8.95", save: 2.0, chain: "Jersey Mike's", cuisine: "subs",
    title: "$8.95 Regular Mike's Hot Italian sub",
    how: "Jersey Mike's, order for pickup. Limited time, no end date listed",
    value: 0.2, verified: false,
    source: "https://thekrazycouponlady.com/tips/money/food-deals-near-me"
  },
  {
    id: "wendys-daves-single-799", item: "Dave's Single combo for $7.99", save: 3.0, chain: "Wendy's", cuisine: "burgers",
    title: "$7.99 Dave's Single Combo",
    how: "Wendy's, limited time, participating locations. No end date listed",
    value: 0.25, verified: false,
    source: "https://thekrazycouponlady.com/tips/money/food-deals-near-me"
  },
  {
    id: "papajohns-sandwich-meal-999", item: "Oven-toasted sandwich and a 20 oz. Pepsi for $9.99", save: 2.0, chain: "Papa Johns", cuisine: "pizza",
    title: "$9.99 oven-toasted sandwich meal",
    how: "Papa Johns app or website, choose carryout. No end date listed",
    value: 0.2, verified: false,
    source: "https://thekrazycouponlady.com/tips/money/food-deals-near-me"
  },
  {
    id: "marcos-pepmag-1299", item: "Large Pepperoni Magnifico pizza for $12.99", save: 4.0, chain: "Marco's Pizza", cuisine: "pizza",
    title: "$12.99 large Pepperoni Magnifico with code PEPMAG12",
    code: "PEPMAG12", how: "Marco's website or app, choose carryout. Limited time, no end date listed",
    value: 0.3, verified: false,
    source: "https://thekrazycouponlady.com/tips/money/food-promo-codes"
  },
  {
    id: "marcos-xlny-1399", item: "XL New York-style pizza for $13.99", save: 4.0, chain: "Marco's Pizza", cuisine: "pizza",
    title: "$13.99 XL New York-style pizza with code EGETNY",
    code: "EGETNY", how: "Marco's website or app, choose carryout. Limited time, no end date listed",
    value: 0.3, verified: false,
    source: "https://thekrazycouponlady.com/tips/money/food-promo-codes"
  },
  {
    id: "lc-5off30", item: "Whole order of $30+", save: 5.0, chain: "Little Caesars", cuisine: "pizza",
    title: "$5 off $30+ with code 5OFF30",
    code: "5OFF30", how: "Little Caesars website or app, choose pickup; check the code applies to pickup. Participating stores, no end date listed",
    value: 0.2, verified: false,
    source: "https://fastfoodbrief.com/deals/promo-codes"
  },
  {
    id: "krispykreme-2027-1230", item: "Two dozen doughnuts for $20.27: one Original Glazed and one assorted, or two Original Glazed", save: 16.0, chain: "Krispy Kreme", cuisine: "dessert",
    title: "Two dozen for $20.27, Dec 30 to Jan 1",
    how: "In shop, drive-thru, or order online for pickup. Limit four per order",
    value: 0.5, start: "2026-12-30", end: "2027-01-01", verified: true,
    source: "https://investors.krispykreme.com/news-releases/news-release-details/krispy-kremer-rolls-new-year-new-caramel-cookie-crumble-original"
  },
  {
    id: "wingstop-10free", item: "10 boneless wings (free with a $15+ order)", save: 11.0, chain: "Wingstop", cuisine: "chicken",
    title: "10 free boneless wings with $15+, code 10FREE",
    code: "10FREE", how: "Enter the code in the Wingstop app or website and choose carryout. Seen in one listing only, so test the code in your cart. Through Jan 9",
    value: 0.45, end: "2027-01-09", verified: false,
    source: "https://dealsfinders.com/25-food-and-fuel-deals-monday-december-28-2026/"
  },
  {
    id: "kfc-25off-12pc", item: "12-piece bucket meal, 25% off", save: 9.0, chain: "KFC", cuisine: "chicken",
    title: "25% off a 12-piece bucket meal for KFC Rewards members",
    how: "KFC app or website, order for pickup. Redeem the offer before checkout, one per order, participating stores. No end date listed",
    value: 0.25, verified: false,
    source: "https://www.eatdrinkdeals.com/kfc-coupons-deals-specials/"
  },
  {
    id: "kfc-potpie-2", item: "One Pot Pie for $2 (with a $10+ order)", save: 4.5, chain: "KFC", cuisine: "chicken",
    title: "$2 Pot Pie with a $10+ order for KFC Rewards members",
    how: "KFC app or website, order for pickup. Redeem the offer before checkout, participating stores. No end date listed",
    value: 0.35, verified: false,
    source: "https://www.eatdrinkdeals.com/kfc-coupons-deals-specials/"
  },
  {
    id: "kfc-snacker-10", item: "One KFC Snacker sandwich (free with a $10+ purchase)", save: 3.0, chain: "KFC", cuisine: "chicken",
    title: "Free KFC Snacker with a $10+ purchase",
    how: "KFC app or website, order for pickup. Varies by store and account, so check your offers. No end date listed",
    value: 0.25, verified: false,
    source: "https://www.eatdrinkdeals.com/kfc-coupons-deals-specials/"
  },
  {
    id: "sonic-7-bigdeal", item: "Bundle: Sonic Cheeseburger, small Premium Chicken Bites, medium tots or fries, and a medium drink for $7", save: 4.0, chain: "Sonic", cuisine: "burgers",
    title: "$7 Big Deal Meal",
    how: "Sonic app or website, order ahead for pickup. No end date listed",
    value: 0.3, verified: false,
    source: "https://www.eatdrinkdeals.com/sonic-specials-sonic-coupons/"
  },
  {
    id: "sonic-1-snacks", item: "One Corn Dog, 2-piece Mozzarella Sticks or Soft Pretzel Twist for $1", save: 1.5, chain: "Sonic", cuisine: "burgers",
    title: "$1 snacks in the app, 2 to 5 PM",
    how: "Sonic app, order ahead for pickup, 2 to 5 PM. No end date listed",
    value: 0.2, windows: [{ days: [0, 1, 2, 3, 4, 5, 6], from: 14, to: 17 }], verified: false,
    source: "https://www.eatdrinkdeals.com/sonic-specials-sonic-coupons/"
  },
  {
    id: "bk-chickenfries-699", item: "8-piece Chicken Fries and large fries for $6.99", save: 2.5, chain: "Burger King", cuisine: "burgers",
    title: "$6.99 Chicken Fries and large fries",
    how: "Burger King app or website offers page, order for pickup. Price may vary by store. No end date listed",
    value: 0.2, verified: false,
    source: "https://www.eatdrinkdeals.com/burgerking-menu/"
  },
  {
    id: "bk-2whopperjr-1099", item: "Two Whopper Jr. sandwiches and two small fries for $10.99", save: 3.0, chain: "Burger King", cuisine: "burgers",
    title: "$10.99 two Whopper Jr. sandwiches and two fries",
    how: "Burger King app or website offers page, order for pickup. Price may vary by store. No end date listed",
    value: 0.2, verified: false,
    source: "https://www.eatdrinkdeals.com/burgerking-menu/"
  },
  {
    id: "lamadeleine-pick3-899", item: "Half sandwich, one side and a beverage for $8.99 (full sandwich $2 more)", save: 3.5, chain: "La Madeleine", cuisine: "sitdown",
    title: "$8.99 le Pick 3: half sandwich, side and drink",
    how: "La Madeleine, participating cafes. Check that it shows for pickup orders. No end date listed",
    value: 0.25, verified: false,
    source: "https://www.eatdrinkdeals.com/la-madeleine-specials-deals/"
  },
  {
    id: "tijuanaflats-tacotue-799", item: "Two tacos, chips and a drink for $7.99", save: 3.5, chain: "Tijuana Flats", cuisine: "mexican",
    title: "Tuesdays: two tacos, chips and a drink for $7.99",
    how: "Tijuana Flats, Tuesdays. Price may vary by location; check that it applies to pickup. No end date listed",
    value: 0.25, windows: [{ days: [2] }], verified: false,
    source: "https://www.eatdrinkdeals.com/tuesday-restaurant-specials-and-deals/"
  },
  {
    id: "dunkin-munchkins-0108", item: "3-count Munchkins donut holes", save: 1.8, chain: "Dunkin'", cuisine: "coffee",
    title: "Free 3-count Munchkins, Jan 8 to 14",
    how: "Dunkin' app, Rewards members, order ahead for pickup or scan in store. One per member",
    value: 0.2, start: "2027-01-08", end: "2027-01-14", verified: true,
    source: "https://dealhurryup.com/deal-news/1405/dunkin-rewards-members-get-free-3-count-munchkins-january-8-to-14.html"
  },
  {
    id: "tazikis-feast4", item: "Family Feast for 4: grilled chicken, a salad, a side, and pita or pita chips, from $46.39", save: 8.0, chain: "Taziki's", cuisine: "mediterranean",
    title: "Family Feast for 4 from $46.39 (about $11.60 a person)",
    how: "Order online for pickup, any day. This is a regular bundle price, not a sale, and the savings are a guess against buying four separate meals. Price checked Dec 23 at the Toco Hills store",
    value: 0.2, verified: false,
    source: "https://familymealmap.com/georgia/atlanta/tazikis/"
  },
  {
    id: "smashburger-10reward-1228", item: "$10 reward for a January order (after spending $25+ in one purchase)", save: 10.0, chain: "Smashburger", cuisine: "burgers",
    title: "Spend $25+ by Dec 31, get a $10 reward on Jan 1",
    how: "SmashRewards members, one per account. Order for pickup while signed in. The reward arrives Jan 1 and is good through Jan 31",
    value: 0.35, start: "2026-12-28", end: "2026-12-31", verified: false,
    source: "https://thekrazycouponlady.com/tips/money/new-years-restaurant-freebies"
  },
  {
    id: "shakeshack-truffle", item: "Side of truffle sauce (free with another item)", save: 1.5, chain: "Shake Shack", cuisine: "burgers",
    title: "Free side of truffle sauce with code TRUFFLE, through Dec 31",
    code: "TRUFFLE", how: "Shake Shack app, website or kiosk, order for pickup. One per order",
    value: 0.1, start: "2026-12-22", end: "2026-12-31", verified: false,
    source: "https://dealsfinders.com/fastfood-coupons/"
  },
  {
    id: "marcos-3off-specialty", item: "One specialty pizza, $3 off", save: 3.0, chain: "Marco's Pizza", cuisine: "pizza",
    title: "$3 off any specialty pizza with code ESP3OFF",
    code: "ESP3OFF", how: "Marco's website, choose carryout. Limited time, no end date listed",
    value: 0.2, verified: false,
    source: "https://thekrazycouponlady.com/tips/money/food-deals-near-me"
  },
  {
    id: "starbucks-mod-monday", item: "One drink add-on, such as a syrup (free with a handcrafted drink)", save: 0.9, chain: "Starbucks", cuisine: "coffee",
    title: "Free Mod Monday: one free drink customization",
    how: "Starbucks Rewards members, order a handcrafted drink in the app for pickup. Listings disagree on whether it is every Monday or one Monday a month, so check the app",
    value: 0.1, windows: [{ days: [1] }], verified: false,
    source: "https://dealsfinders.com/starbucks-rewards-monday-perks-free-customization/"
  },
  {
    id: "sonic-199-menu", item: "One Jr. Bacon Cheeseburger, Crispy Tender Wrap, soft serve cup or small root beer float for $1.99", save: 1.5, chain: "Sonic", cuisine: "burgers",
    title: "$1.99 menu, all day",
    how: "Sonic app or website, order ahead for pickup, or at the drive-in. No end date listed",
    value: 0.2, verified: false,
    source: "https://www.eatdrinkdeals.com/sonic-specials-sonic-coupons/"
  },
  {
    id: "kfc-gobucket-349", item: "Go Bucket: 4 nuggets, 2 wings or 1 tender, plus fries or wedges, from $3.49", save: 2.0, chain: "KFC", cuisine: "chicken",
    title: "Go Buckets from $3.49",
    how: "KFC in store or app pickup. Prices vary by store, while supplies last. No end date listed",
    value: 0.25, verified: false,
    source: "https://www.eatdrinkdeals.com/kfc-coupons-deals-specials/"
  },
  {
    id: "moes-cheesecake26", item: "Cheesecake Chimichanga (free with any purchase)", save: 4.0, chain: "Moe's", cuisine: "mexican",
    title: "Free Cheesecake Chimichanga with any purchase, through Dec 31",
    code: "CHEESECAKE26", how: "Moe's app or website, enter the code and order for pickup. Not on third-party delivery apps. Participating locations",
    value: 0.3, end: "2026-12-31", verified: true,
    source: "https://www.moes.com/offers"
  },
  {
    id: "moes-churro26", item: "Churro Fries (free with any purchase)", save: 4.0, chain: "Moe's", cuisine: "mexican",
    title: "Free Churro Fries with any purchase, through Dec 31",
    code: "CHURRO26", how: "Moe's app or website, enter the code and order for pickup. Not on third-party delivery apps. Participating locations",
    value: 0.3, end: "2026-12-31", verified: true,
    source: "https://www.moes.com/offers"
  },
  {
    id: "moes-fries26", item: "Loaded Fries for $5.99", save: 3.0, chain: "Moe's", cuisine: "mexican",
    title: "$5.99 Loaded Fries with code FRIES26, through Dec 31",
    code: "FRIES26", how: "Moe's app or website, enter the code and order for pickup. Participating locations",
    value: 0.25, end: "2026-12-31", verified: true,
    source: "https://www.moes.com/offers"
  },
  {
    id: "moes-tmobile-0112", item: "One burrito or bowl for $6 (up to two per order; not Homewrecker, Moe Protein or Value Meals)", save: 5.0, chain: "Moe's", cuisine: "mexican",
    title: "$6 burrito or bowl for T-Mobile customers, Jan 12 to 15",
    how: "T-Mobile customers only: claim it in T-Mobile Tuesdays, then order from Moe's for pickup by Jan 15. Participating locations",
    value: 0.4, start: "2027-01-12", end: "2027-01-15", verified: true,
    source: "https://www.moes.com/offers"
  },
  {
    id: "whataburger-more-for-4", item: "One Jr. sandwich for $4 (Bacon & Cheese Whataburger Jr., Patty Melt Jr., or Honey BBQ or Buffalo Ranch Chicken Strip Jr.)", save: 1.5, chain: "Whataburger", cuisine: "burgers",
    title: "More for $4 menu, add small fries and a drink for $3",
    how: "Whataburger app or website, order for pickup, or in store. Prices vary by location. No end date listed",
    value: 0.2, verified: false,
    source: "https://www.eatdrinkdeals.com/whataburger-specials-deals/"
  },
  {
    id: "mcalisters-2off", item: "Whole order, $2 off", save: 2.0, chain: "McAlister's Deli", cuisine: "subs",
    title: "$2 off your order for McAlister's Rewards members, through Jan 3",
    how: "McAlister's app or website, apply the End of Year Gift reward at checkout and choose pickup. One per member. Not on catering or third-party delivery",
    value: 0.15, end: "2027-01-03", verified: false,
    source: "https://thekrazycouponlady.com/tips/money/new-years-restaurant-freebies"
  },
  {
    id: "insomnia-free-cookie", item: "One Classic Cookie", save: 3.0, chain: "Insomnia Cookies", cuisine: "dessert",
    title: "Free Classic Cookie, through New Year's Eve night",
    how: "In store or with an online pickup order. Ends Jan 1 at 6 AM. The listing does not say whether a purchase is needed",
    value: 0.3, end: "2026-12-31", verified: false,
    source: "https://thekrazycouponlady.com/tips/money/new-years-restaurant-freebies"
  },
  {
    id: "insomnia-partypack", item: "Six Classic Cookies (free when you buy 24)", save: 15.0, chain: "Insomnia Cookies", cuisine: "dessert",
    title: "New Year Party Pack: buy 24 Classic Cookies, get 6 free",
    how: "Insomnia Cookies app or website, choose pickup. Only worth it for a group, since you buy 24 first. Ends Jan 31 at 6 AM",
    value: 0.2, end: "2027-01-30", verified: false,
    source: "https://thekrazycouponlady.com/tips/money/new-years-restaurant-freebies"
  },
  {
    id: "wingstop-flavor-lineup", item: "Bundle: 24 boneless wings, or 10 tenders, or 10 boneless wings and 6 tenders, plus large fries and ranch, for $24.99", save: 6.0, chain: "Wingstop", cuisine: "chicken",
    title: "$24.99 Flavor Lineup bundles",
    how: "Wingstop app or website, order for carryout. No end date listed",
    value: 0.25, verified: false,
    source: "https://thekrazycouponlady.com/tips/money/food-deals-near-me"
  },
  {
    id: "jm-turkeybaconranch-995", item: "One Regular Grilled Turkey Bacon Ranch sub for $9.95", save: 2.0, chain: "Jersey Mike's", cuisine: "subs",
    title: "$9.95 Regular Grilled Turkey Bacon Ranch sub",
    how: "Jersey Mike's, order for pickup. Participating locations. Limited time, no end date listed",
    value: 0.2, verified: false,
    source: "https://www.brandeating.com/2026/12/jersey-mikes-new-grilled-turkey-bacon-ranch-sub.html"
  },
  {
    id: "bk-whopper-two-1799", item: "Whopper Meal for Two for $17.99", save: 5.0, chain: "Burger King", cuisine: "burgers",
    title: "$17.99 Whopper Meal for Two",
    how: "Burger King app or website, Offers page, order for pickup. Varies by store. No end date listed",
    value: 0.25, verified: false,
    source: "https://www.eatdrinkdeals.com/burgerking-menu/"
  },
  {
    id: "bk-biscuit-hash-4", item: "Biscuit and hash browns for $4", save: 2.0, chain: "Burger King", cuisine: "breakfast",
    title: "$4 biscuit and hash browns at breakfast",
    how: "Burger King app or website, Offers page, order for pickup during breakfast hours. Varies by store. No end date listed",
    value: 0.2, windows: [{ days: [0, 1, 2, 3, 4, 5, 6], from: 5, to: 11 }], verified: false,
    source: "https://www.eatdrinkdeals.com/burgerking-menu/"
  },
  {
    id: "wendys-breakfast-2for3", item: "Two Breakfast Biggie Bundle items for $3", save: 2.0, chain: "Wendy's", cuisine: "breakfast",
    title: "2 for $3 Breakfast Biggie Bundles",
    how: "Wendy's app or in store, order for pickup during breakfast hours. No end date listed",
    value: 0.25, windows: [{ days: [0, 1, 2, 3, 4, 5, 6], from: 5, to: 11 }], verified: false,
    source: "https://www.brandeating.com/p/current-menu-promotions.html"
  },
  {
    id: "tacobell-luxe-0107", item: "One Crunchwrap Dipper for $1.79, Chicken Crunchadilla for $1.99 or Crispy Chicken Rollup for $2.29", save: 1.0, chain: "Taco Bell", cuisine: "mexican",
    title: "New Luxe Value Menu items from $1.79, starting Jan 7",
    how: "Taco Bell app or in store, order for pickup. Participating locations. No end date listed",
    value: 0.15, start: "2027-01-07", verified: true,
    source: "https://www.nrn.com/quick-service/taco-bell-will-kick-off-2027-with-new-3-luxe-value-offerings"
  },
  {
    id: "dunkin-protein-0106", item: "Protein Dairy add-in for a drink (up to $1 off)", save: 1.0, chain: "Dunkin'", cuisine: "coffee",
    title: "Free Protein Dairy add-in, Jan 6 to 12",
    how: "Dunkin' app, Rewards members, order ahead for pickup. Activate the offer first",
    value: 0.1, start: "2027-01-06", end: "2027-01-12", verified: false,
    source: "https://www.eatdrinkdeals.com/dunkin-donuts-coupon-dunkin-menu/"
  },
  {
    id: "daves-bogo-peppermint-0110", item: "Second Top-Loaded Peppermint Oreo Shake free with one bought", save: 6.0, chain: "Dave's Hot Chicken", cuisine: "dessert",
    title: "BOGO Top-Loaded Peppermint Oreo Shakes through Jan 10",
    how: "Dave's Hot Chicken app or website, Frequent Fryer members, order for pickup. One per account, while supplies last",
    value: 0.35, end: "2027-01-10", verified: false,
    source: "https://thekrazycouponlady.com/tips/money/food-deals-near-me"
  },
  {
    id: "popeyes-25off-tenders", item: "3-piece Tenders Combo (regular side, biscuit and drink), 25% off", save: 2.8, chain: "Popeyes", cuisine: "chicken",
    title: "25% off a 3-piece Tenders Combo",
    how: "Popeyes app or website, order for pickup. One per order, no substitutions, not on third-party apps. No end date listed",
    value: 0.25, verified: false,
    source: "https://dealsfinders.com/fastfood-coupons/"
  },
  {
    id: "crackerbarrel-peas-0101", item: "One individual side of black-eyed peas (free with any purchase)", save: 3.5, chain: "Cracker Barrel", cuisine: "sitdown",
    title: "New Year's Day: free side of black-eyed peas with any purchase",
    how: "Cracker Barrel, Jan 1 only, one per person. One listing says dine-in or carry-out, another says dine-in only, so call before ordering pickup",
    value: 0.2, start: "2027-01-01", end: "2027-01-01", verified: false,
    source: "https://www.dealsonmeals.app/events/new_years_day"
  },
  {
    id: "sonic-tue-cheeseburger", item: "Sonic Cheeseburger, half off", save: 3.0, chain: "Sonic", cuisine: "burgers",
    title: "Tuesdays after 5 PM: half-price cheeseburgers",
    how: "Sonic app, Rewards members, order ahead for pickup. Tuesdays after 5 PM. No end date listed",
    value: 0.3, windows: [{ days: [2], from: 17, to: 24 }], verified: false,
    source: "https://www.brandeating.com/p/current-menu-promotions.html"
  },
  {
    id: "kfc-large-side-1", item: "One large side for $1 (with a $10+ purchase)", save: 4.5, chain: "KFC", cuisine: "chicken",
    title: "$1 large side with a $10+ order for KFC Rewards members",
    how: "KFC app or website, Rewards members, order for pickup. Limited time, no end date listed",
    value: 0.3, verified: false,
    source: "https://thekrazycouponlady.com/tips/money/new-years-restaurant-freebies"
  },
  {
    id: "bk-walmartplus-25", item: "Whole digital order, 25% off", save: 3.0, chain: "Burger King", cuisine: "burgers",
    title: "25% off digital orders for Walmart+ members, once a day",
    how: "Needs a paid Walmart+ membership linked to Royal Perks. Order ahead in the Burger King app or website for pickup. No end date listed",
    value: 0.25, verified: false,
    source: "https://dealsfinders.com/fastfood-coupons/"
  },
  {
    id: "habit-app-sides", item: "Tossed bites for $6, loaded fries for $4, or a crafted limeade for $2", save: 2.0, chain: "Habit Burger", cuisine: "burgers",
    title: "$6 tossed bites, $4 loaded fries, $2 limeade for MyHabit members",
    how: "Habit app or website, signed in to MyHabit, order for pickup. No end date listed",
    value: 0.2, verified: false,
    source: "https://thekrazycouponlady.com/tips/money/food-deals-near-me"
  },
  {
    id: "habit-free-kids-meal", item: "One Kids Meal (free with a $10+ online order, for a child 10 or under)", save: 6.0, chain: "Habit Burger", cuisine: "burgers",
    title: "Free Kids Meal with a $10+ online order, Monday to Thursday",
    how: "Habit app or website, MyHabit members, order for pickup. Once a week, some locations excluded. No end date listed",
    value: 0.3, windows: [{ days: [1, 2, 3, 4] }], verified: false,
    source: "https://dealsfinders.com/fastfood-coupons/"
  },
  {
    id: "potbelly-skinny-799", item: "Skinny sandwich, chips and a regular drink for $7.99", save: 3.0, chain: "Potbelly", cuisine: "subs",
    title: "$7.99 Skinny Combo",
    how: "Potbelly in shop or app pickup, participating locations. No end date listed",
    value: 0.25, verified: false,
    source: "https://dealsfinders.com/fastfood-coupons/"
  },
  {
    id: "insomnia-12get6", item: "Six cookies (free when you buy 12, limited-time flavors excluded)", save: 14.0, chain: "Insomnia Cookies", cuisine: "dessert",
    title: "Buy 12 cookies, get 6 free",
    how: "Insomnia Cookies website, choose pickup. Only worth it for a group, since you buy 12 first. Ends Jan 31 at 6 AM",
    value: 0.33, end: "2027-01-30", verified: false,
    source: "https://thefreebieguy.com/new-years-freebies-deals/"
  },
  {
    id: "wendys-1off-chicken", item: "Crispy Chicken Sandwich or 4-piece nuggets, $1 off (with a $5+ purchase)", save: 1.0, chain: "Wendy's", cuisine: "chicken",
    title: "$1 off a Crispy Chicken Sandwich or 4-piece nuggets with $5+",
    how: "Wendy's app offer, order for pickup. No end date listed",
    value: 0.1, verified: false,
    source: "https://www.brandeating.com/p/current-menu-promotions.html"
  },
  // ---- Signed-in app offers (Uber Eats pickup feed, item prices read from each store page). Refreshed daily at 7:34 AM ET. ----
];

// How to recognize each chain in map data, and its cuisine.
window.CHAINS = {
  "Burger King": { re: /burger king/i, cuisine: "burgers" },
  "CAVA": { re: /^cava\b/i, cuisine: "mediterranean" },
  "Cheesecake Factory": { re: /cheesecake factory/i, cuisine: "sitdown" },
  "Chick-fil-A": { re: /chick-?fil-?a/i, cuisine: "chicken" },
  "Chipotle": { re: /chipotle/i, cuisine: "mexican" },
  "Crumbl": { re: /crumbl/i, cuisine: "dessert" },
  "Domino's": { re: /domino'?s/i, cuisine: "pizza" },
  "Dutch Bros": { re: /dutch bros/i, cuisine: "coffee" },
  "Firehouse Subs": { re: /firehouse subs/i, cuisine: "subs" },
  "Hardee's": { re: /hardee'?s/i, cuisine: "burgers" },
  "Huddle House": { re: /huddle house/i, cuisine: "breakfast" },
  "Jersey Mike's": { re: /jersey mike/i, cuisine: "subs" },
  "Krispy Kreme": { re: /krispy kreme/i, cuisine: "dessert" },
  "McDonald's": { re: /mcdonald'?s/i, cuisine: "burgers" },
  "Moe's": { re: /moe'?s southwest/i, cuisine: "mexican" },
  "Olive Garden": { re: /olive garden/i, cuisine: "sitdown" },
  "Outback": { re: /outback steakhouse/i, cuisine: "sitdown" },
  "Panda Express": { re: /panda express/i, cuisine: "asian" },
  "Popeyes": { re: /popeyes/i, cuisine: "chicken" },
  "Shake Shack": { re: /shake shack/i, cuisine: "burgers" },
  "Starbucks": { re: /starbucks/i, cuisine: "coffee" },
  "Subway": { re: /^subway\b/i, cuisine: "subs" },
  "Taco Bell": { re: /taco bell/i, cuisine: "mexican" },
  "Tropical Smoothie": { re: /tropical smoothie/i, cuisine: "smoothie" },
  "Wendy's": { re: /wendy'?s/i, cuisine: "burgers" },
  "Zaxby's": { re: /zaxby'?s/i, cuisine: "chicken" },
  // Local spots and extra chains with signed-in app offers
  "PITA Mediterranean Street Food": { re: /^pita mediterranean/i, cuisine: "mediterranean" },
  "Mediterranean Grill": { re: /^mediterranean grill/i, cuisine: "mediterranean" },
  "Lavash": { re: /^lavash\b/i, cuisine: "mediterranean" },
  "Delbar": { re: /^delbar\b/i, cuisine: "mediterranean" },
  "Rreal Tacos": { re: /rreal tacos/i, cuisine: "mexican" },
  "Tacos La Villa": { re: /tacos la villa/i, cuisine: "mexican" },
  "Goldberg's": { re: /goldberg'?s/i, cuisine: "breakfast" },
  "Jimmy John's": { re: /jimmy john'?s/i, cuisine: "subs" },
  "Panera": { re: /^panera\b/i, cuisine: "sitdown" },
  "Papa Johns": { re: /papa john'?s/i, cuisine: "pizza" },
  "Dunkin'": { re: /^dunkin/i, cuisine: "coffee" },
  "Church's Texas Chicken": { re: /church'?s (texas )?chicken/i, cuisine: "chicken" },
  "Sonic": { re: /^sonic\b/i, cuisine: "burgers" },
  "Bojangles": { re: /bojangles/i, cuisine: "chicken" },
  "Applebee's": { re: /applebee'?s/i, cuisine: "sitdown" },
  "Krystal": { re: /^krystal\b/i, cuisine: "burgers" },
  "Arby's": { re: /^arby'?s/i, cuisine: "burgers" },
  "Wingstop": { re: /wingstop/i, cuisine: "chicken" },
  "Smashburger": { re: /smashburger/i, cuisine: "burgers" },
  "Teriyaki Madness": { re: /teriyaki madness/i, cuisine: "asian" },
  "Dave's Hot Chicken": { re: /dave'?s hot chicken/i, cuisine: "chicken" },
  "Chicken Salad Chick": { re: /chicken salad chick/i, cuisine: "chicken" },
  "Habit Burger": { re: /habit burger/i, cuisine: "burgers" },
  "Denny's": { re: /denny'?s/i, cuisine: "sitdown" },
  "Pizza Hut": { re: /pizza hut/i, cuisine: "pizza" },
  "Potbelly": { re: /potbelly/i, cuisine: "subs" },
  "Jason's Deli": { re: /jason'?s deli/i, cuisine: "subs" },
  "Qdoba": { re: /qdoba/i, cuisine: "mexican" },
  "Freddy's": { re: /freddy'?s frozen custard/i, cuisine: "dessert" },
  "Cheba Hut": { re: /cheba hut/i, cuisine: "subs" },
  "Buffalo Wild Wings": { re: /buffalo wild wings/i, cuisine: "chicken" },
  "Cinnabon": { re: /cinnabon/i, cuisine: "dessert" },
  "KFC": { re: /^kfc\b|kentucky fried chicken/i, cuisine: "chicken" },
  "Little Caesars": { re: /little caesar/i, cuisine: "pizza" },
  "Tijuana Flats": { re: /tijuana flats/i, cuisine: "mexican" },
  "Fazoli's": { re: /fazoli'?s/i, cuisine: "sitdown" },
  "Marco's Pizza": { re: /marco'?s pizza/i, cuisine: "pizza" },
  "Schlotzsky's": { re: /schlotzsky'?s/i, cuisine: "subs" },
  "MOD Pizza": { re: /^mod pizza/i, cuisine: "pizza" },
  "Insomnia Cookies": { re: /insomnia cookies/i, cuisine: "dessert" },
  "Baskin-Robbins": { re: /baskin[- ]robbins/i, cuisine: "dessert" },
  "Captain D's": { re: /captain d'?s/i, cuisine: "sitdown" },
  "Checkers": { re: /^checkers\b/i, cuisine: "burgers" },
  "La Madeleine": { re: /la madeleine/i, cuisine: "sitdown" },
  "Cracker Barrel": { re: /cracker barrel/i, cuisine: "sitdown" },
  "Taziki's": { re: /^taziki/i, cuisine: "mediterranean" },
  "Whataburger": { re: /whataburger/i, cuisine: "burgers" },
  "McAlister's Deli": { re: /mcalister'?s/i, cuisine: "subs" }
};

window.MED_RE = {
  cuisine: /mediterranean|greek|lebanese|middle_eastern|turkish|falafel|kebab|persian|shawarma|israeli/i,
  name: /mediterranean|pita|gyro|falafel|shawarma|kabob|kebab|hummus|^cava\b|taziki|zo[eë]'?s kitchen|garbanzo|greek|lebanese|persian/i
};
