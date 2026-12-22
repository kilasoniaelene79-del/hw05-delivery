// ეს პროგრამა ითვლის მიტანის საფასურს და წყვეტს, იქნება თუ არა მიტანა უფასო.
// საფასურის წესები: წევრებისთვის ან 50 ლარი და მეტი შეკვეთისთვის უფასოა;
// სხვა შემთხვევაში: 3 ლარი + 0.5 ლარი თითო კილომეტრზე.

// data
const orderAmount = 55; // შეკვეთის თანხა (ლარი)
const distanceKm = 10;   // მანძილი (კმ)
const isMember = false; // არის თუ არა წევრი

// calculation
const baseFee = 3;
const perKmFee = 0.5;
const calculatedFee = baseFee + distanceKm * perKmFee;

// decision
let deliveryFee;
let isFreeDelivery;

if (isMember || orderAmount >= 50) {
  deliveryFee = 0;
  isFreeDelivery = true;
} else {
  deliveryFee = calculatedFee;
  isFreeDelivery = false;
}

// result
const statusText = isFreeDelivery
  ? "უფასო მიტანა"
  : `მიტანის საფასურია ${deliveryFee} ლარი`;

console.log(
  `შეკვეთა: ${orderAmount} ლარი, მანძილი: ${distanceKm} კმ, წევრი: ${isMember} -> ${statusText}.`
);