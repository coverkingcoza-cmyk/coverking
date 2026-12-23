/* Your settings: edit this file */
/* ===== EDIT ME ===== */
var QUOTE_ENDPOINT=''; // paste your form/mail handler URL here when the domain mail is ready (receives name, phone, email, details + photo files as multipart form data)
var WHATSAPP='27849876840'; // your WhatsApp number, international format, no + or spaces
var DEP_ALL='at least 50% (60% for Outdoor Blinds)'; // deposit wording used where no single product is chosen
var DEP_SPECIAL='at least 20%'; // deposit wording on the Special Request pop-up
function depPct(id){return id==='outdoor-blinds'?60:50} // deposit % per product: 50%, Outdoor Blinds 60%

/* EDIT ME: fill in your real details and social links (leave '' until ready) */
var CONTACT={
 phone:'+27 84 987 6840',            /* e.g. '+27 12 345 6789' */
 whatsapp:'+27 84 987 6840',         /* shown as text; the WhatsApp button uses WHATSAPP above */
 email:'bow@coverking.co.za',            /* e.g. 'info@coverking.co.za' */
 address:'14228 Namhlanje St, Palm Ridge, Katlehong, 1488, South Africa',          /* e.g. '12 Main Road, Town, Province' */
 mapLink:'https://maps.app.goo.gl/dSYNCE1UaJ4DJs7c9',
 mapEmbed:'https://maps.google.com/maps?q=-26.4152498,28.1653933&z=17&output=embed',         /* Google Maps embed URL (Share > Embed a map > copy the src) */
 hours:[['Mon–Thu','07:00–16:00'],['Friday','07:00–15:00'],['Saturday','Closed'],['Sunday','Closed']]
};
var SOCIAL=[
 ['Facebook','<img src="icons/facebook.png" alt="">','https://www.facebook.com/afronyeleti?mibextid=ZbWKwL'],['Instagram','◎',''],['TikTok','♪',''],['WhatsApp','✆','https://wa.me/'+WHATSAPP],['YouTube','▶',''],['X','𝕏','']
];

/* ADD PHOTOS HERE: one line per photo, e.g. {s:'images/gallery/seat1.jpg',t:'Hilux seat covers'}, */
var GALLERY=[
 {s:'images/gallery/work-01.jpg',t:'Rear seat cover fitting'},
 {s:'images/gallery/work-02.jpg',t:'Fortuner seat covers'},
 {s:'images/gallery/work-03.jpg',t:'Outdoor patio blinds'},
 {s:'images/gallery/work-04.jpg',t:'Patio blinds and cushions'},
 {s:'images/gallery/work-05.jpg',t:'Ford Ranger dash cover with pockets'},
 {s:'images/gallery/work-06.jpg',t:'Custom storage bag'},
 {s:'images/gallery/work-07.jpg',t:'Raptor embroidery'},
 {s:'images/gallery/work-08.jpg',t:'Fitting a Raptor seat cover'},
 {s:'images/gallery/work-09.jpg',t:'Raptor seat covers, fitted'}
];

/* About page slideshow: s = photo, t = thumbnail */
var PICS=[
 {"s": "images/gallery/slide-01.jpg", "t": "images/gallery/slide-01-thumb.jpg", "tag": "Canopies", "h": "Custom Canvas Canopy", "d": "Made to measure for your bakkie, with a rear door that lifts clear for easy loading."},
 {"s": "images/gallery/slide-02.jpg", "t": "images/gallery/slide-02-thumb.jpg", "tag": "Canopies", "h": "Roll-Up Mesh Windows", "d": "Zip-up side panels and straps let the air in or keep the weather out."},
 {"s": "images/gallery/slide-03.jpg", "t": "images/gallery/slide-03-thumb.jpg", "tag": "Seat Covers", "h": "Fitted Seat Covers", "d": "Two-tone covers cut to fit your seats, finished with embroidered badges."},
 {"s": "images/gallery/slide-04.jpg", "t": "images/gallery/slide-04-thumb.jpg", "tag": "Outdoor Blinds", "h": "Patio Blinds", "d": "Made-to-measure canvas blinds with clear windows for shade and weather protection."},
 {"s": "images/gallery/slide-05.jpg", "t": "images/gallery/slide-05-thumb.jpg", "tag": "Bags", "h": "Padded Storage Bags", "d": "Zip-top bags with a carry handle and side pockets, made to your size."},
 {"s": "images/gallery/slide-06.jpg", "t": "images/gallery/slide-06-thumb.jpg", "tag": "Cooler Boxes", "h": "Custom Cooler Boxes", "d": "Padded zip-top boxes made to your size, with your own embroidery."},
 {"s": "images/gallery/slide-07.jpg", "t": "images/gallery/slide-07-thumb.jpg", "tag": "Outdoor Blinds", "h": "Zip-On Blinds", "d": "Zip-on blinds made to measure for shade and weather protection."},
 {"s": "images/gallery/slide-08.jpg", "t": "images/gallery/slide-08-thumb.jpg", "tag": "Camp Furniture", "h": "Canvas Camp Furniture", "d": "Hard-wearing covers and cushions for folding camp seating."},
 {"s": "images/gallery/slide-09.jpg", "t": "images/gallery/slide-09-thumb.jpg", "tag": "Camp Furniture", "h": "Branded Camp Sets", "d": "Chairs, table and carry bags finished with your own logo."},
 {"s": "images/gallery/slide-10.jpg", "t": "images/gallery/slide-10-thumb.jpg", "tag": "Our Workshop", "h": "Cut And Stitched In-House", "d": "Every piece is cut and stitched in our own workshop."}
];
