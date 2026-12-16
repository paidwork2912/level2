export const loanProducts = [
  {
    id: "personal",
    category: "Retail",
    name: "Personal Loan",
    icon: "UserRound",
    summary: "Support for planned personal and family expenses.",
    amount: "Subject to eligibility",
    tenure: "Flexible repayment",
    rate: "Indicative 12% p.a.",
    detail:
      "For eligible members with a regular repayment capacity. The final amount, security and repayment schedule are assessed by the society.",
  },
  {
    id: "gold",
    category: "Retail",
    name: "Gold Loan",
    icon: "Gem",
    summary: "A secured loan against eligible gold ornaments.",
    amount: "Based on assessed value",
    tenure: "Short or medium term",
    rate: "Indicative 10% p.a.",
    detail:
      "Gold ornaments are evaluated at the branch. The amount depends on purity, weight, valuation limits and society policy.",
  },
  {
    id: "vehicle",
    category: "Retail",
    name: "Vehicle Loan",
    icon: "CarFront",
    summary: "Financing support for a new or used vehicle.",
    amount: "Based on vehicle & eligibility",
    tenure: "As per repayment plan",
    rate: "Indicative 11% p.a.",
    detail:
      "Available for eligible members purchasing a vehicle, with margin and hypothecation requirements determined during application.",
  },
  {
    id: "home",
    category: "Retail",
    name: "Home & Property Loan",
    icon: "House",
    summary: "Finance for home purchase, construction or improvement.",
    amount: "Based on property & eligibility",
    tenure: "Longer term options",
    rate: "Indicative 10.5% p.a.",
    detail:
      "Property documents and legal valuation are required. Approval depends on income, repayment capacity and clear title.",
  },
  {
    id: "business",
    category: "Business",
    name: "Business Loan",
    icon: "BriefcaseBusiness",
    summary: "Working capital and growth support for local businesses.",
    amount: "Based on business assessment",
    tenure: "Structured installments",
    rate: "Indicative 12.5% p.a.",
    detail:
      "Business vintage, cash flows and supporting financial records are reviewed. Collateral or a guarantor may be required.",
  },
  {
    id: "member",
    category: "Member",
    name: "Member Loan",
    icon: "UsersRound",
    summary: "Credit facilities for eligible society members.",
    amount: "As per membership & policy",
    tenure: "As approved",
    rate: "Indicative 11.5% p.a.",
    detail:
      "Membership standing, share contribution, repayment history and guarantor requirements are considered.",
  },
];

export const eligibility = [
  "Applicant is an eligible member or meets the membership requirements of the society.",
  "Valid identity, address and PAN details are available for all applicants and guarantors.",
  "Applicant demonstrates a regular, verifiable source of income and repayment capacity.",
  "Existing loan obligations and repayment history meet the society’s assessment criteria.",
  "Required margin, guarantor and collateral conditions can be met for the selected product.",
];

export const documents = [
  {
    title: "Identity & KYC",
    items: [
      "PAN card",
      "Aadhaar or other accepted photo identity",
      "Address proof and recent photographs",
      "Membership or share details, where applicable",
    ],
  },
  {
    title: "Income & repayment",
    items: [
      "Recent salary slips or income evidence",
      "Bank statements for the requested period",
      "IT returns or financial statements, if applicable",
      "Existing loan and repayment details",
    ],
  },
  {
    title: "Collateral & purpose",
    items: [
      "Property title and supporting papers for property loans",
      "Vehicle quotation / registration details for vehicle loans",
      "Gold ornaments for branch valuation on gold loans",
      "Business records, quotations or guarantor documents, as requested",
    ],
  },
];

// Illustrative frontend values only. Replace with society-approved rates and charges before publication.
export const loanRates = [
  {
    product: "Gold Loan",
    rate: "10.00% – 12.00%",
    basis: "Per annum, reducing / as approved",
  },
  {
    product: "Home & Property Loan",
    rate: "10.50% – 13.00%",
    basis: "Per annum, subject to tenure",
  },
  {
    product: "Vehicle Loan",
    rate: "11.00% – 14.00%",
    basis: "Per annum, subject to vehicle type",
  },
  {
    product: "Member Loan",
    rate: "11.50% – 14.00%",
    basis: "Per annum, based on member eligibility",
  },
  {
    product: "Personal Loan",
    rate: "12.00% – 16.00%",
    basis: "Per annum, based on repayment capacity",
  },
  {
    product: "Business Loan",
    rate: "12.50% – 16.00%",
    basis: "Per annum, based on assessment",
  },
];

export const loanCharges = [
  {
    charge: "Application / processing fee",
    amount: "Up to 1.00% of sanctioned amount",
    note: "As per approved product schedule",
  },
  {
    charge: "Documentation / stamp duty",
    amount: "At actuals",
    note: "Applicable instruments and state duties",
  },
  {
    charge: "Valuation / legal opinion",
    amount: "At actuals",
    note: "For secured property or other collateral",
  },
  {
    charge: "Late payment / overdue charges",
    amount: "As per loan agreement",
    note: "Calculated on overdue amounts where applicable",
  },
  {
    charge: "Foreclosure / prepayment",
    amount: "As per product terms",
    note: "Confirm applicable terms before repayment",
  },
];

export const loanFaqs = [
  {
    question: "Who can apply for a loan?",
    answer:
      "Members in good standing may apply, subject to product eligibility, repayment capacity, documentation and the society’s current lending policy.",
  },
  {
    question: "How much can I borrow?",
    answer:
      "The eligible amount depends on the loan product, income, existing obligations, collateral valuation and applicable society limits. The branch confirms the amount after reviewing your application.",
  },
  {
    question: "How long does approval take?",
    answer:
      "Timing varies by product and by how quickly complete documents, verification, valuation and any legal review are available.",
  },
  {
    question: "Can I repay a loan early?",
    answer:
      "Prepayment may be available under the product terms. Ask the branch for a written payoff amount and any applicable charges before making an early repayment.",
  },
  {
    question: "Are these rates and charges final?",
    answer:
      "No. Figures shown here are illustrative mock data for the frontend. Contact the society for current approved rates, charges and eligibility terms.",
  },
];
