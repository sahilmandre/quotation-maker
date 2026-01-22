export const DEFAULT_DATA = {
  meta: {
    estimateNo: "WE/005051",
    date: new Date().toISOString().split('T')[0],
  },
  client: {
    name: "MR. ATUL SAXENA",
    address: "MR11 - INDORE (M.P)",
    phone: "9617744550",
    siteAddress: "SAME AS ABOVE",
  },
  specs: [
    { id: 1, label: "Quantity", value: "1" },
    { id: 2, label: "Type of Elevator", value: "6-PASSENGERS" },
    { id: 3, label: "Load", value: "500 KG" },
    { id: 4, label: "Speed", value: "0.1 METER PER SECOND" },
    { id: 5, label: "No. of Openings", value: "G+1+2+T" },
    { id: 6, label: "Control", value: "INTEGRATED" },
    { id: 7, label: "Operations", value: "FULL COLLECTIVE" },
    { id: 8, label: "No. of Openings (Count)", value: "04 (G+1+2+T)" },
    { id: 9, label: "No. of Stops", value: "04 (G+1+2+T)" },
    { id: 10, label: "Total Rise", value: "9 MTRS" },
    { id: 11, label: "Overhead Height", value: "4800 MM" },
    { id: 12, label: "Hoistway (WxD)", value: "1600mm x 1600mm" },
    { id: 13, label: "Car Inside (WxD)", value: "1100mm x 1100mm" },
    { id: 14, label: "Clear Door Opening (WxH)", value: "700mm x 2000mm" },
    { id: 15, label: "Car Flooring", value: "P.V.C FLOORING" },
    { id: 16, label: "Landing Entrance", value: "S.S CENTER OPENING BIG VISION GLASS DOOR (304) 18 GAUGE JINDAL" },
    { id: 17, label: "Car Enclosure", value: "S.S TEXTURE CABIN (304) 18 GAUGE JINDAL" },
    { id: 18, label: "Car Entrance", value: "S.S CENTER OPENING BIG VISION GLASS DOOR (304) 18 GAUGE JINDAL" },
    { id: 19, label: "Door Operation", value: "AUTOMATIC" },
    { id: 20, label: "Motor Type", value: "MRL (GEARLESS)" },
    { id: 21, label: "Motor Make/Power", value: "3 PHASE 3.1 K/W MONTANARI/SHARP" },
    { id: 22, label: "Power Supply", value: "415V, 3 PHASE, 50 HERTZ AC" },
    { id: 23, label: "Wire Ropes", value: "8 MM X 4 ROPE (USHA MARTIN)" },
    { id: 24, label: "Control Panel", value: "PIXEL PANEL MONARCH DRIVE (INTEGRATED)" },
    { id: 25, label: "Door Header", value: "WITTUR/FERMATOR" },
    { id: 26, label: "Installation", value: "INDOOR" },
    { id: 27, label: "LOP/COP", value: "WALL MOUNT" },
    { id: 28, label: "Guide Rail", value: "MARAZZI (9 MM + 5 MM)" },
  ],
  price: {
    basePrice: 700000,
    quantity: 1,
    gstPercent: 18,
  }
};

export const SAFETY_FEATURES = [
  "Up/Down Indicator", "Over Speed Protection", "Auto Light & Blower", "Single Phase Protection",
  "Digital Car Position Indicator", "Reverse Phase Protection", "Door Open Bell", "Interlocking Switches",
  "Emergency Stop Switch", "Over Load Protection", "Alarm Bell", "Fault Indicator in Control Panel"
];

export const OPTIONAL_FEATURES = [
  { name: "Voice Annunciator System", available: "YES" },
  { name: "ARD (Auto Rescue Device)", available: "YES" },
  { name: "Intercom", available: "NO" },
  { name: "Fireman Switch", available: "YES" },
];

export const TERMS_PREPARATORY = [
  "To design and furnish whitewashed, clean, & ventilated lockable properly accessible machine room with light & exhaust fan facility and independent & sufficient lockable store room at site.",
  "To design and furnish clean, dry, plastered, lighted and perfectly in plumb hoist-way and to guard and protect hoist-way.",
  "To provide a pit of required size with suitable drains and waterproofing with steel ladder to access the pit.",
  "To provide single phase, 50 Hertz, 230 volts AC supply & three phase, 50 Hertz, 415 volts AC supply (4 wire system) up to the machine room with control switch at ground floor with independent 8 SWG copper earthing to be provided at least 5 weeks before the completion date.",
  "To furnish other electrical protective devices as per safety standard in machine room & in hoist-way.",
  "To provide light & plug points in the corner of hoist-way on every floor equidistant from ground floor to machine room to be provided by you.",
  "To provide a permanent steel ladder for approach from final slab at roof level to machine room.",
  "To provide template, door frame, architraves, brick fascias/steel fascia plates & buffer-spring foundation as per recommended size and section.",
  "To do hole cutting & grouting. The brackets & scaffolding as per requirements must be made ready before erection work starts by the erection crew required in hoist-way.",
  "To provide hoisting hooks or hoisting beam in the machine room ceiling and rolled steel sections with bearing plates for the support of the machine.",
  "To provide a continuous sill bearing area for each hoist-way entrance of such constructions as to ensure secure anchorage and support for each sill.",
  "To furnish electric power of specific characteristic for erection, testing & commissioning of the elevators free of cost. However, if the requisite power supply is not made available to us for testing & commissioning of elevator, the elevator deemed to have been handed over to you.",
  "To relieve us of any responsibility in whole or in part for any prorated expenses of electric current, or expenses of any nature relating to the rest of the building and other contractor's work.",
  "To provide 3 nos. RS joists I-section for machine mounting in machine-room as per approved drawing.",
  "To pay all fees that may be required in connection with license fees for the installation or inspection of the elevator equipment.",
  "To provide suitable accommodation like running water, sanitation, and facility free of cost for the erection crew at the installation site / nearby place throughout the erection period.",
  "To provide security & safety measures to prevent losses/damages of material during erection time and until installation is handed-over.",
  "To do civil work for erection of machine, buffer spring & finishing after erection completion.",
  "To indemnify and save us harmless against all liability growing out of your failure to carry out any of the foregoing.",
  "To provide adequate safety and security measures to prevent any damage, theft or pilferage of material during erection period and until the installation is handed over.",
  "To provide suitable weatherproof lockup storage accommodation at the ground floor level near the hoist-way, which should be available before the arrival of material."
];

export const TERMS_CONDITIONS_1 = [
  "Our price is valid for a period of 30 days only from the date of offer, after that subject to written confirmation.",
  "The price of ferrous & non-ferrous metal used in elevator is controlled by Govt. agencies like MMTC, SAIL and Ministry of Steel. Any upward revision made in the price of these metals / material will have to be taken into consideration as per IEEMA price variation clause during the period of contract and delivery of material. The adjustment in price resulting from application of the IEEMA price variation clause included in this proposal may be claimed by us as soon as the amount thereof is ascertainable and shall be payable on demand. In case (1) failure on your part to effect all payment as per clause 3 below and/or (2) failure on your part to provide data or approve drawing required for the manufacture of the elevator as per clause 8 and/or (3) delay in completion of hoist-way and machine room. We will submit for your acceptance the revised price prevailing on the date of such quotation and on its acceptance by you. We will program the supply and installation of the equipment. In the absence of your acceptance of the received price and payment of additional advance that may become due, we may at our option cancel the order with cancellation charge as per clause no. 17.",
  "60% of contract value as advance bearing no interest along with the order. 30% of contract value against the intimation of materials ready at works, but before dispatch along-with all applicable taxes. 10% contract value upon the commencement of installation. All payments will be made by account payee cheque and/or demand draft in favor of \"WELCOME ELEVATOR\" only. No cash transactions are allowed in any case. If you pay cash to anyone, WELCOME ELEVATOR will not be responsible for such transaction for the payments. Each elevator shall treated as an individual contract. Failure to fulfill obligation/responsibilities as per clauses in this contract, you shall be liable to pay interest at the rate 24% per annum from the day of default.",
  "Contract price is exclusive of any taxes, duties & other levies whichever will be applicable to the lifts at the time of delivery & completion. These would be charged extra at the prevailing rate. In case if any amendment is made by the Govt. during the time of contract all statutory variations on the taxes/duties will be payable extra by client. Excise-duty will be charged extra as and when applicable.",
  "We shall not be liable for direct, indirect or consequential losses, damage, delay due to any cause beyond our control including embargoes, statutory rules & regulations, orders & requisites issued by any government, strikes, lockouts, accident, explosion, theft, riots, civil commotion, war, malicious mischief, power shortage, delay in supplies of and/or non-availability of essential raw materials (iron, steel, brass, copper, silver, alloys, aluminum etc.) and components, energy crisis, power cut, rail/road transporters strike, act of god or of the states, or act of a third party or any other natural calamities either at our suppliers works or at our works at installation site due to any or all of the reasons. If any of the above force majeure take place at client's city / state or at installation site before/after delivery of materials, then client/contractor/purchaser must immediately inform to WELCOME ELEVATOR by cable/mail/fax with the likely duration of persistence of force majeure. If material tools or works get damaged, then we shall be entitled for compensation for loss incurring to them. Under no circumstance shall either of us be liable for special indirect or consequential loss or damages of any kind. If for any such reasons, we cannot supply the equipment covered by this contract, we may at our opinion, cancel the contract being liable to pay any damages or compensation.",
  "We do not cover parts decorative items which may be needed to replace due to abnormal wear & tear, negligence, misuse or accidents. Upon our request special examination will be made should trouble develop between regular examinations, and you agree to notify us promptly of any such trouble. We shall not be responsible for elevator items like light-fan & its fitting, decorative / removable panels, ceiling, hand rails, mirror, flooring, lamps, landing doors sills, indicators, elevator enclosure. Client may take general insurance for elevators & passengers at their own. All work will be performed during our regular working days. No work or service other than specifically mentioned is intended. No maintenance / break down service shall be provided if (1) any amount remains unpaid by the client (2) force majeure conditions (3) if and when any third party enters into contract and handles erection. Maintenance service, breakdown, our all liability ceases immediately and we are no way responsible for any happenings, damages or malfunctioning of elevators.",
  "All surplus material, consumable goods, packing cases, wiring tools and tackles etc. employed during execution of contract are our property and will be removed by us and taken into our custody. Any materials supplied by us shall remain our property until full payments is received. We also reserve the right to remove equipments supplied by us and to discontinue work at your cost in case of default of payments by you irrespective of the manner of attachment of realty sale, mortgage or lease of the premises."
];
