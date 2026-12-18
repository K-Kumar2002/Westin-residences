/**
 * Structured, verified project data for The Westin Residences Gurugram.
 * Primary source: Official Whiteland website & HARERA records.
 * Secondary source: Dedicated project landing page (marketing descriptions & wellness pillars).
 */
export const projectData = {
  projectName: 'The Westin Residences Gurugram',
  registeredName: 'Whiteland Urban Resort',
  developer: 'Whiteland Corporation Pvt. Ltd.',
  hospitalityPartner: 'Marriott International (Westin Residences / ONVIA)',
  location: 'Sector 103, Dwarka Expressway, Gurugram, Haryana',
  reraNumbers: [
    'HARERA No. 65 of 2024 (18/06/2024)',
    'HARERA No. 66 of 2024 (18/06/2024)',
    'HARERA No. 67 of 2024 (18/06/2024)',
    'HARERA No. 52 of 2025 (16/05/2025)',
    'HARERA No. 53 of 2025 (16/05/2025)'
  ],
  configuration: ['3.5 BHK', '4.5 BHK'],
  unitSizes: {
    threeBhkSmall: { label: '3.5 BHK', saleableSqFt: 2673, carpetSqFt: 1431, balconySqFt: 431 },
    threeBhkLarge: { label: '3.5 BHK', saleableSqFt: 2939, carpetSqFt: 1577, balconySqFt: 482 },
    fourBhkSmall: { label: '4.5 BHK', saleableSqFt: 3750, carpetSqFt: 1969, balconySqFt: 318 },
    fourBhkMedium: { label: '4.5 BHK', saleableSqFt: 3962, brochureAltSqFt: 3987, carpetSqFt: 2095, balconySqFt: 376 },
    fourBhkLarge: { label: '4.5 BHK', saleableSqFt: 4328, brochureAltSqFt: 4329, carpetSqFt: 2211, balconySqFt: 585 }
  },
  pricing: [
    { config: '3.5 BHK', sizeSqFt: 2673, baseRatePsf: 25750, indicativeFrom: '₹6.88 Cr*', note: 'After ₹250×3 TPR; special discounts for professionals; excludes PLC, GST, Possession, Club Membership & Usage Charges' },
    { config: '3.5 BHK', sizeSqFt: 2939, baseRatePsf: 25750, indicativeFrom: '₹7.57 Cr*', note: 'After ₹250×3 TPR; special discounts for professionals; excludes PLC, GST, Possession, Club Membership & Usage Charges' },
    { config: '4.5 BHK', sizeSqFt: 3750, baseRatePsf: 26750, indicativeFrom: '₹10.03 Cr*', note: 'After ₹250×3 TPR; special discounts for professionals; excludes PLC, GST, Possession, Club Membership & Usage Charges' },
    { config: '4.5 BHK', sizeSqFt: 3962, baseRatePsf: 26750, indicativeFrom: '₹10.60 Cr*', note: 'After ₹250×3 TPR; special discounts for professionals; excludes PLC, GST, Possession, Club Membership & Usage Charges' },
    { config: '4.5 BHK', sizeSqFt: 4328, baseRatePsf: 26750, indicativeFrom: '₹11.58 Cr*', note: 'After ₹250×3 TPR; special discounts for professionals; excludes PLC, GST, Possession, Club Membership & Usage Charges' }
  ],
  paymentPlan: {
    summary: '35:30:35 Possession-Linked Payment Plan',
    tpr: [
      '₹250 psf applicable on demand Within 120 Days from Booking',
      '₹250 psf applicable on demand Completion of Super Structure',
      '₹250 psf applicable on demand Offer of Possession'
    ],
    milestones: [
      { stage: 'Booking (35%)', milestone: 'On Booking', share: '9% of TCV' },
      { stage: 'Booking (35%)', milestone: 'Within 45 Days', share: '11% of TCV' },
      { stage: 'Booking (35%)', milestone: 'Within 75 Days', share: '10% of TCV' },
      { stage: 'Booking (35%)', milestone: 'Within 120 Days', share: '5% of TCV' },
      { stage: 'Construction (30%)', milestone: 'On 20th floor slab', share: '15% of TCV' },
      { stage: 'Construction (30%)', milestone: 'On Super Structure', share: '15% of TCV' },
      { stage: 'Possession (35%)', milestone: 'On Application of OC', share: '25% of TCV' },
      { stage: 'Possession (35%)', milestone: 'On Offer of Possession', share: '10% of TCV + 100% Possession related charges' }
    ]
  },
  sixPillars: [
    { name: 'Sleep Well', description: 'Acoustic glazing, calm bedrooms, and serene garden views designed for restorative rest.' },
    { name: 'Eat Well', description: 'Multi-cuisine dining, snack café, juice bar, and private dining spaces at the clubhouse.' },
    { name: 'Move Well', description: 'Equipped gymnasium, tennis, pickleball, squash, basketball, and perimeter running/cycling tracks.' },
    { name: 'Feel Well', description: 'Treatment rooms, Ayurveda room, sauna, steam, jacuzzi, and all-weather indoor pool.' },
    { name: 'Work Well', description: 'Dedicated business centres, boardroom, meeting rooms, and quiet library lounges.' },
    { name: 'Play Well', description: '20-seat movie theatre, sound suite, billiards, kids club, party lawn, and BBQ zones.' }
  ],
  specifications: [
    { category: 'Flooring', detail: 'Imported marble in living/dining, anti-skid balcony tiles, and dedicated utility flooring.' },
    { category: 'Kitchen', detail: 'Fitted kitchen with Bosch / Siemens appliances (hob, chimney, oven, microwave, refrigerator, dishwasher, washing machine) per unit schedule.' },
    { category: 'Bathrooms', detail: 'Villeroy & Boch, Grohe, and TOTO sanitaryware with automatic WC, bathtub in select suites, and premium CP fittings.' },
    { category: 'Smart Home', detail: 'Yale smart door lock, video door phone, AC and lighting automation, and motorised curtain provisions.' },
    { category: 'Glazing', detail: 'Aluminium frames with double-glazed acoustic units (DGU) and toughened glass balcony railings.' },
    { category: 'HVAC & Safety', detail: 'VRV air conditioning with air purification, modular switches, fire safety systems, and smoke detectors.' }
  ],
  connectivity: [
    { landmark: 'Global City', approxTime: '10 mins' },
    { landmark: 'Cloverleaf / Trumpet Flyover', approxTime: '10 mins' },
    { landmark: 'Diplomatic Enclave II', approxTime: '12 mins' },
    { landmark: 'IGI Airport', approxTime: '15 mins' }
  ],
  projectPartners: [
    { role: 'Architecture', name: 'Architect Hafeez Contractor' },
    { role: 'Landscape', name: 'Coopers Hill' },
    { role: 'Interiors', name: 'Bobby Mukherji & Associates' },
    { role: 'Lighting', name: 'ASA Lighting Design Studio' },
    { role: 'Structural Engineering', name: 'Vintech Consultants' },
    { role: 'MEP', name: 'C P Vidya and Associates' },
    { role: 'Food & Beverage', name: 'Planet F&B Consultants' },
    { role: 'Vertical Transportation', name: 'Matrix Management Consultants' },
    { role: 'Construction', name: 'Kalpataru Projects International' },
    { role: 'Construction', name: 'Ahluwalia Contracts India' }
  ],
  verificationNotes: {
    startingPriceConflict: 'Official developer website lists ₹7.00 Cr onwards; secondary landing page advertises ₹5.5 Cr. Verify latest approved price sheet with developer.',
    openSpaceConflict: 'Described as 80%–90% open greens on official developer material vs 70% on secondary landing page.',
    mediumFourBhkSize: 'Brochure floor plan lists 3,987 sq ft while sales sheet lists 3,962 sq ft; verify exact unit area before booking.',
    possessionTimeline: 'Planned for 2031 per developer references; verify tower-wise RERA timeline on haryanarera.gov.in.'
  }
};
