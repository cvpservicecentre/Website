/* ==========================================================
   CVP Service Centre: edit your website content here.
   Save the file and refresh the page. No other file needs changes.
   Keep the commas and quotes exactly as in the examples.
   ========================================================== */
window.SITE_CONTENT = {

  /* Offer banner at the very top. Leave "" to hide it. */
  offer: "Free laptop health check this week. WhatsApp us to book.",   // e.g. "Free laptop health check this week. WhatsApp us to book."

  /* Opening hours (24-hour format). Leave hours: null to hide the Open/Closed badge.
     closedDay: 0 = Sunday, 1 = Monday ... 6 = Saturday. Use -1 if open all 7 days. */
  hours: { open: "09:00", close: "21:00", closedDay: 0, text: "Mon to Sat: 9:00 AM to 9:00 PM, Sunday holiday" },

  /* Extra pictures in the top slider (next to "No Fix, No Pay").
     Save the picture in images/hero/ and add a line. Set heroShuffle: true to randomise the order. */
  heroShuffle: true,
  heroSlides: [
    // { image: "images/hero/shop-front.jpg", caption: "Visit us beside Venkateswara Theatre" },
  ],

  /* Google rating shown above the testimonials. Update the numbers from your Google listing now and then.
     Set googleSummary: null to hide it. */
  googleSummary: { rating: "5.0", total: 154 },

  /* Starting prices. Add one line per service, e.g. { item: "Mobile display replacement", from: "Rs 1,200" }.
     Leave the list empty [] to hide the section. Only publish prices you will honour. */
  priceNote: "Final price after we check your device. No Fix, No Pay.",
  prices: [
    // { item: "Mobile display replacement", from: "Rs 0000" },
    // { item: "Mobile battery replacement", from: "Rs 0000" },
    // { item: "Laptop keyboard replacement", from: "Rs 0000" },
    // { item: "Windows installation", from: "Rs 0000" },
  ],

  /* Brands you repair (shown as chips). Edit freely. Remove the ones you do not service. */
  brands: ["Vivo", "OPPO", "iQOO", "Motorola", "POCO", "Redmi", "Dell", "HP", "ASUS" , "Apple" , "Acer" , "LG" , "Samsung" , "HMD" ],

  /* Repair status check. Paste the "Publish to web" CSV link of your Google Sheet (see README).
     Leave "" to hide the section. Keep names and phone numbers OUT of that sheet: use only token, status, note. */
  statusSheetCsv: "",
 /* Repair status check. Customers enter token + phone number. The published sheet has 4 columns:
     token, last4, status, note  (last4 = last 4 digits of the phone, nothing else). See OWNER-GUIDE.md.
     statusDemo: true shows sample data (try CVP-1001 and 4321). Set it to false once statusSheetCsv is filled. */
  statusDemo: true,
  statusSheetCsv: "",

  /* OUR PROMISE box. Only keep lines that you really stand by. */
  promise: [
    "No Fix, No Pay: if we cannot repair your device, you do not pay for the repair.",
    "We check your device and explain the problem and the cost before we start.",
    "Genuine parts for displays, batteries, chargers and other replacements."
  ],
  /* Warranty line, shown under the promise box. Leave "" to hide. Example: "3-month warranty on display replacement." */
  warranty: "",
  /* Typical repair times, e.g. { item: "Most mobile screens", time: "Same day" }. Leave [] to hide. */
  repairTimes: [
    // { item: "Most mobile screens", time: "Same day" },
  ],
  /* Areas you serve (shown in the Visit section). Add only places you really serve. */
  areas: ["Anakapalle"],
  /* Spares and accessories catalogue. image is optional (e.g. "images/spares/battery.jpg"). Leave [] to hide. */
  spares: [
    { name: "Laptop batteries", image: "", note: "" },
    { name: "Laptop chargers / adapters", image: "", note: "" },
    { name: "Laptop screens", image: "", note: "" },
    { name: "Laptop keyboards", image: "", note: "" },
    { name: "SSD and RAM", image: "", note: "" },
    { name: "Mobile screens", image: "", note: "" },
    { name: "Mobile batteries", image: "", note: "" }
  ],

  /* Customer testimonials.
     photo: put the image in images/testimonials/ (lowercase file names, forward slashes) and write the path. Use "" for no photo.
     rating: 1 to 5.  service: what they got repaired.
     IMPORTANT: every { ... } block needs a comma after its closing brace, except the last one. */
  testimonials: [
    { name: "Sudheer A", photo: "", rating: 5, service: "Vivo Y31 display replacement",
      text: "I visited CVP Service Centre (Laptop & Mobile Care), Anakapalle for my Vivo Y31 display replacement. The service was excellent! They replaced the display with proper care, and the fitting and display quality are very good. The staff were friendly, professional, and completed the work neatly. My phone is working perfectly now. Very happy with their service and customer support. Highly recommended for mobile and laptop repairs in Anakapalle! 👍👌" },
    { name: "Geetha Singampalli", photo: "", rating: 5, service: "Laptop battery replacement",
      text: "Excellent service! Very friendly and professional technician, great customer support, and reasonable pricing. My laptop was serviced really well, and I'm very happy with the overall experience. Definitely recommended! 👏💯" },
    { name: "Bhasker B", photo: "", rating: 5, service: "iQOO Z6 Lite display replacement",
      text: "నా iQOO Z6 Lite మొబైల్ డిస్‌ప్లే రీప్లేస్‌మెంట్ కోసం అనకాపల్లిలోని CVP Service Centre కి వెళ్లాను. సర్వీస్ చాలా బాగుంది. డిస్‌ప్లే క్వాలిటీ, ఫిట్టింగ్ చాలా నీట్‌గా ఉన్నాయి. నా ఫోన్‌ను చాలా జాగ్రత్తగా హ్యాండిల్ చేసి, ప్రొఫెషనల్‌గా రిపేర్ చేశారు. స్టాఫ్ కూడా చాలా ఫ్రెండ్లీగా ఉండి, అన్ని విషయాలు చక్కగా వివరించారు. ఇప్పుడు నా ఫోన్ చాలా బాగా పనిచేస్తోంది. సర్వీస్ పట్ల చాలా సంతృప్తిగా ఉన్నాను. అనకాపల్లిలో మొబైల్ రిపేర్లకు CVP Service Centre ను తప్పకుండా సిఫార్సు చేస్తాను!" },
    { name: "Nandhu Tanuj", photo: "", rating: 5, service: "POCO C55 display and tempered glass",
      text: "నా పోకో సి55 మొబైల్ డిస్ప్లే మరియు టెంపర్డ్ గ్లాస్ రీప్లేస్‌మెంట్ కోసం అనకాపల్లిలోని సివిపి సర్వీస్ సెంటర్‌ను విజిట్ చేశాను. వాళ్ల సర్వీస్ నిజంగా అద్భుతం. డిస్ప్లే క్వాలిటీ ఒరిజినల్‌లానే ఉంది, ఫిట్టింగ్ కూడా చాలా నీట్‌గా చేశారు. రీప్లేస్‌మెంట్ తర్వాత ఫోన్ చాలా సజావుగా పనిచేస్తోంది. వరప్రసాద్ గారు చాలా ప్రొఫెషనల్‌గా, స్నేహపూర్వకంగా మాట్లాడి, తక్కువ ధరలోనే చాలా ఫాస్ట్‌గా సర్వీస్ పూర్తి చేశారు. ఈ ఎక్స్‌పీరియన్స్‌తో నేను వంద శాతం సంతృప్తి చెందాను. అనకాపల్లిలో మొబైల్ రిపేర్ల కోసం దీన్ని ఖచ్చితంగా సిఫార్సు చేస్తున్నాను!" },
    { name: "Jetti Chandra Kumar", photo: "", rating: 5, service: "OPPO A78 display replacement",
      text: "I visited CVP Service Centre, Anakapalle, for my OPPO A78 display replacement. I checked their Google reviews and ratings before visiting, and I'm really happy with my decision. The display quality is excellent, and the fitting was done very neatly and professionally. The staff were friendly, explained everything clearly, and completed the work with great care. My phone is working perfectly after the replacement. Very good service, reasonable pricing, and customer-friendly support. Highly recommended for mobile repairs in Anakapalle!" },
    { name: "Varun Adari", photo: "", rating: 5, service: "Dell laptop hinge repair",
      text: "Excellent service given. Recently got my Old Dell Laptop fixed for the problem of hinges and handling and it now works absolutely fine! The staff was really quick on taking up the work and handled with very much care. Work is done like a professional and interacts with customers with an open mind, and patiently resolved all my doubts about things. That kindness and way of talking is short in reality now... Really thankful!" },
    { name: "Manoj D", photo: "", rating: 5, service: "Laptop keyboard repair",
      text: "Went there to get my laptop keyboard issue fixed, as it was not working even at the login screen. The issue was diagnosed and fixed properly. Very polite, humble, and professional person. Really appreciate the service and helpful attitude. Highly recommended!" },
    { name: "Kandregula Monika", photo: "", rating: 5, service: "Moto G34 5G display replacement",
      text: "I got my Moto G34 5G display replaced at CVP SERVICE CENTRE, Anakapalle. The service was quick and professional, and the display quality is very good. My phone is working perfectly after the replacement. The staff were friendly, the price was reasonable, and the work was completed neatly. Highly recommended for mobile display replacement and repair services in Anakapalle." },
    { name: "Soundarya N", photo: "", rating: 5, service: "Dell laptop display replacement",
      text: "Excellent Service from CVP Service Centre! My Dell laptop had a display issue, and I got the display replaced at CVP Service Centre. The service was quick, professional, and the display quality is very good. They also provided a 3-month warranty on the replacement. The staff was friendly, explained everything clearly, and the pricing was reasonable. I’m very satisfied with the service. Highly recommended for laptop and mobile repairs in Anakapalle! 👍" },
    { name: "Dinesh Ray", photo: "", rating: 5, service: "Windows 10 and RAM upgrade",
      text: "I visited this service centre for os and ram upgradation from windows 7 to windows 10 and 4gb ram to 8gb for my old dell laptop, am very happy that my laptop is working fine and very smoothly, i suggested this service centre" },
    { name: "Achhiyya naidu", photo: "", rating: 5, service: "Laptop service",
      text: "I had a great experience with the laptop service. He was very polite, professional, and explained everything clearly. What impressed me most was that customer satisfaction was his priority rather than money. The service was excellent, honest, and reliable. Highly recommended!" },
    { name: "chandu sabbavarapu", photo: "", rating: 5, service: "ASUS laptop adapter",
      text: "I bought an original ASUS gaming laptop adapter from CVP Service Centre. Got it at a good price and it came with a 1-year warranty. The service was quick and the staff were helpful. Overall, I’m happy with the service and would definitely recommend CVP Service Centre for laptop and mobile repairs and spares." },
    { name: "Gundam Mani deepika", photo: "", rating: 5, service: "SSD upgrade and data migration",
      text: "Good service provided by technician, explained the process before starting any work. Inserted SSD, migrated all my data without any loss, cleaned out dust buildup. My laptop now boots up within seconds and runs quieter than before, completed work within promised time, overall reliable and professional service centre." },
    { name: "Nikhil Ragnar", photo: "", rating: 5, service: "Laptop hinge repair",
      text: "I had a really good experience at this laptop shop and answered all my questions patiently. He fixed my laptop quickly. The service was smooth, and the price was reasonable. I'm very happy with the service and would definitely recommend this shop to others!" },
    { name: "it's me yes!", photo: "", rating: 5, service: "Laptop cleaning and keyboard replacement",
      text: "Excellent service. The technician cleaned the cooling fan and processor, removed dust buildup, replaced the keyboard, reconnected the touchpad, and fully cleaned the laptop. The key sound issue was also fixed. Very happy with the repair after a long time." },
    { name: "Lokesh Kumar Kasireddy", photo: "images/testimonials/lokesh.png", rating: 5, service: "Dell Inspiron laptop repair",
      text: "My Dell Inspiron N5050 was restarting again and again, so I visited CVP Service Centre after seeing their good Google reviews and ratings. They checked the laptop, found the problem, and fixed it very quickly. The service was good and the price was also reasonable. Happy with their service and definitely recommend them." },
    { name: "Naveen Kumar Kotni", photo: "images/testimonials/naveen.png", rating: 5, service: "Mobile and laptop service",
      text: "Very good laptop and mobile repair service. Quick response, fair price, and quality work. Satisfied with the service." }
  ],

  /* Instagram carousel. Add one line per post.
     image: save the post picture in images/instagram/ and write the path.
     url: the link to that Instagram post (open the post, copy the link). Empty = your profile.
     likes: optional number shown with a heart. caption: short text. */
  instagram: {
    username: "cvp_service_centre",
    /* Try Instagram's own profile embed (free, updates by itself). Set true to test it.
       If it shows a blank box or a login prompt for visitors, set it back to false. */
    profileEmbed: false,
    posts: [
      { image: "images/instagram/post1.jpg", caption: "No Fix, No Pay. You pay only when we repair it.", likes: 123, url: "" },
      { image: "images/instagram/post2.jpg", caption: "Premium home service: our technician comes to you.", likes: 21, url: "" },
      { image: "images/instagram/post3.jpg", caption: "Laptop services: display, keyboard, battery, SSD/RAM upgrade and more.", likes: 55, url: "" },
      { image: "images/instagram/post4.jpg", caption: "Mobile services: display, battery, charging port, FRP unlock and more.", likes: 65, url: "" },
      { image: "images/instagram/post5.jpg", caption: "Desktop services: PC repair, upgrades, Windows install, virus removal.", likes: 100, url: "" },
      { image: "images/instagram/post6.jpg", caption: "Spares for laptops and mobiles. Ask us for availability.", likes: 99, url: "" },
      { image: "images/instagram/post7.jpg", caption: "Open Mon to Sat, 9 AM to 9 PM. Sunday holiday.", likes: 72, url: "" },
      { image: "images/instagram/post8.jpg", caption: "What our customers say: 5 stars on Google.", likes: 42, url: "" }
    ]
  }
};
