export const depositAccounts = [
  {
    id: "savings",
    title: "Savings Account",
    badge: "Everyday banking",
    icon: "Wallet",
    minimum: "As per account variant",
    benefits: [
      "Convenient access to your savings",
      "Passbook and account servicing through branches",
      "Suitable for members and eligible customers",
    ],
    features:
      "An account for regular savings and day-to-day transactions, with account services available through the society’s branches.",
  },
  {
    id: "current",
    title: "Current Account",
    badge: "For business needs",
    icon: "BriefcaseBusiness",
    minimum: "As per account variant",
    benefits: [
      "Designed for eligible business customers",
      "Supports frequent account transactions",
      "Local branch support for account servicing",
    ],
    features:
      "A practical account option for eligible traders, businesses and institutions that need regular transaction support.",
  },
];
export const termDeposits = [
  {
    id: "fd",
    title: "Fixed Deposit (FD)",
    badge: "Lump sum saving",
    icon: "Landmark",
    detail:
      "Place a lump sum for a selected term and earn interest according to the chosen payout option and approved rate schedule.",
    tags: ["Flexible terms", "Payout options", "Renewal available"],
  },
  {
    id: "rd",
    title: "Recurring Deposit (RD)",
    badge: "Save regularly",
    icon: "CalendarClock",
    detail:
      "Build savings through regular monthly installments over an agreed period, subject to product terms.",
    tags: ["Monthly installments", "Goal oriented", "Fixed term"],
  },
  {
    id: "special",
    title: "Special Deposit Schemes",
    badge: "Featured plans",
    icon: "Sparkles",
    detail:
      "Ask the branch about current special offers, including schemes such as Dip Lakshmi, Jay Jawan and monthly savings plans.",
    tags: [
      "Scheme-specific terms",
      "Limited period may apply",
      "Ask at branch",
    ],
  },
];

// Scheme facts are taken from the supplied website content where available.
// Values absent from that content are explicitly referred to the branch.
export const depositSchemes = [
  { id: "dip-lakshmi", title: "Diplakshmi Deposit Scheme", badge: "Festive deposit", summary: "A short-term festive deposit option.", tenure: "222 days", rate: "8.50% p.a. (listed; confirm current rate)", minimum: "Confirm with branch", contribution: "One-time deposit", payout: "Confirm payout and maturity instructions with branch", eligibility: "Applicants meeting society membership and KYC requirements; confirm scheme-specific eligibility at a branch.", documents: "PAN or Form 60 where applicable, accepted identity and address proof, recent photograph and completed deposit form.", criteria: "Minimum amount and booking window are not stated in the available scheme information. Contact a branch before investing.", description: "The supplied scheme information lists a 222-day tenure and an 8.50% annual rate. The offer dates shown in older material have passed, so availability and the current approved rate must be confirmed." },
  { id: "jay-jawan", title: "Jay Jawan Silver Jubilee Scheme", badge: "Special term deposit", summary: "A special deposit scheme marking the society’s silver jubilee.", tenure: "555 days", rate: "9.50% p.a. (listed; confirm current rate)", minimum: "Confirm with branch", contribution: "One-time deposit", payout: "Confirm payout and maturity instructions with branch", eligibility: "Applicants meeting society membership and KYC requirements; confirm scheme-specific eligibility at a branch.", documents: "PAN or Form 60 where applicable, accepted identity and address proof, recent photograph and completed deposit form.", criteria: "Minimum amount, current availability and any category-specific conditions are not stated in the available information.", description: "The supplied website content lists a 555-day term and a 9.50% annual rate. Ask the society for the current approved terms before opening." },
  { id: "monthly-special", title: "Special Monthly Deposit Scheme", badge: "Monthly savings", summary: "A monthly deposit option described for seniors, widows and people with disabilities.", tenure: "36 months (listed; confirm current terms)", rate: "General 9.00%; seniors / widows 9.50% (listed; confirm current rate)", minimum: "Confirm monthly installment with branch", contribution: "Monthly installments", payout: "Confirm maturity and payout options with branch", eligibility: "The source mentions seniors, widows and people with disabilities for a special privilege. Confirm qualifying criteria and required proof with a branch.", documents: "PAN or Form 60 where applicable, accepted identity and address proof, recent photograph, completed application and any documents supporting a concession.", criteria: "Installment minimum, late payment rules and current availability are not stated. Confirm all conditions before opening.", description: "A regular savings scheme with monthly installments. Listed rates and duration are indicative website content and must be checked against the society’s current approved schedule." },
  { id: "daily-deposit", title: "Daily Deposit Scheme", badge: "Frequent saving", summary: "A daily savings option serviced through the society’s deposit process.", tenure: "Confirm with branch", rate: "Confirm with branch", minimum: "Confirm daily contribution with branch", contribution: "Daily deposits (as per scheme rules)", payout: "Older website content mentions withdrawal without deduction after three months; confirm current conditions.", eligibility: "Confirm applicant and membership requirements with a branch.", documents: "PAN or Form 60 where applicable, accepted identity and address proof, recent photograph and completed account form.", criteria: "Contribution amount, term, collection method and charges are not stated in the available information.", description: "Designed for customers who prefer frequent small deposits. Ask the branch how collections, withdrawals and maturity are handled." },
  { id: "double-money", title: "Double Money Deposit Scheme", badge: "Long-term deposit", summary: "A deposit plan intended to grow the invested amount over a fixed term.", tenure: "8 years / 96 months (listed; confirm current terms)", rate: "Confirm with branch", minimum: "Confirm with branch", contribution: "One-time deposit", payout: "Maturity value and premature closure terms: confirm with branch.", eligibility: "Applicants meeting society membership and KYC requirements; confirm scheme-specific eligibility at a branch.", documents: "PAN or Form 60 where applicable, accepted identity and address proof, recent photograph and completed deposit form.", criteria: "The maturity promise and applicable rate must be verified against current approved scheme terms before booking.", description: "The older website content lists an eight-year term. Confirm the maturity amount and all conditions directly with the society." },
  { id: "pension-deposit", title: "Pension Deposit Scheme", badge: "Monthly income", summary: "A lump-sum deposit option with a monthly income illustration in the supplied material.", tenure: "Confirm with branch", rate: "Confirm with branch", minimum: "Illustrations list ₹1,00,000 and ₹1,50,000 deposits; confirm minimum", contribution: "One-time deposit", payout: "Older illustrations show ₹800/month on ₹1,00,000 and ₹1,200/month on ₹1,50,000. Confirm current payout and term.", eligibility: "Confirm applicant and scheme-specific requirements with a branch.", documents: "PAN or Form 60 where applicable, accepted identity and address proof, recent photograph, completed deposit form and bank details for payout.", criteria: "The illustrations are not a current rate commitment. Ask for a written maturity, payout and premature closure calculation.", description: "This scheme is presented as a way to receive periodic income from a lump-sum deposit. The sample amounts shown on the previous site need branch confirmation." },
  { id: "lakhpati", title: "Lakhpati Deposit Scheme", badge: "Savings goal", summary: "A monthly installment plan designed around a ₹1 lakh goal.", tenure: "12, 24 or 36 months (listed; confirm current terms)", rate: "Confirm with branch", minimum: "Illustrations list ₹7,900 / ₹3,800 / ₹2,400 per month for 12 / 24 / 36 months respectively; confirm amounts", contribution: "Monthly installments", payout: "₹1 lakh goal shown in source material; confirm maturity amount and installment schedule.", eligibility: "Confirm applicant and membership requirements with a branch.", documents: "PAN or Form 60 where applicable, accepted identity and address proof, recent photograph and completed recurring deposit form.", criteria: "Installment examples are illustrative and may depend on approved interest and rounding. Confirm late payment rules.", description: "Build savings through monthly deposits toward a stated target. Get a current installment schedule from a branch before starting." },
  { id: "child-development", title: "Child Development / Recurring Deposit Scheme", badge: "For a child’s future", summary: "A recurring deposit option for planned savings over time.", tenure: "5 years (listed; confirm current terms)", rate: "Confirm with branch", minimum: "Confirm monthly installment with branch", contribution: "Monthly installments", payout: "Maturity amount and guardian operation rules: confirm with branch.", eligibility: "A minor may be eligible through a parent or legal guardian, subject to society rules.", documents: "Minor’s age proof, guardian KYC, PAN or Form 60 where applicable, accepted address proof, photograph and completed form.", criteria: "Installment options, interest rate and operating instructions are not stated in the available information.", description: "The supplied website describes a five-year recurring deposit and child development option. Confirm guardian requirements and the current approved schedule." },
];
export const depositRates = [
  { term: "46–90 days", general: "4.00%", senior: "4.50%" },
  { term: "91–180 days", general: "5.00%", senior: "5.50%" },
  { term: "181 days–1 year", general: "6.50%", senior: "7.00%" },
  { term: "1–2 years", general: "7.50%", senior: "8.00%" },
  {
    term: "Above 2 years",
    general: "Contact branch",
    senior: "Contact branch",
  },
];
export const depositEligibility = [
  "Individuals who meet the society’s account opening and membership requirements.",
  "Joint account holders, minors through a guardian, and eligible entities where permitted by product rules.",
  "Applicants must complete KYC checks and provide current identity and address information.",
  "Deposit amount, account operation and nomination must meet the selected product terms.",
];
export const depositDocuments = [
  "PAN card or accepted Form 60 declaration, where applicable.",
  "Aadhaar or another accepted identity and address proof.",
  "Recent photographs and completed account opening form.",
  "Entity registration, authorisation and beneficial ownership details for eligible organisations.",
  "Minor’s age proof and guardian KYC for minor accounts.",
];

// Illustrative preview entries; confirm the approved schedule with the society.
export const depositCharges = [
  {
    item: "Account service / non-maintenance charges",
    amount: "As per account variant",
    note: "Confirm applicable minimum balance rules at account opening",
  },
  {
    item: "Premature term deposit closure",
    amount: "As per approved schedule",
    note: "May affect the interest payable",
  },
  {
    item: "Duplicate passbook / statement",
    amount: "As per service schedule",
    note: "Request through your servicing branch",
  },
  {
    item: "TDS on interest",
    amount: "As per prevailing tax rules",
    note: "PAN and applicable tax declarations may be required",
  },
];

export const depositFaqs = [
  {
    q: "Who can open a deposit account?",
    a: "Individuals and other eligible applicants may apply, subject to the product rules, membership requirements and satisfactory KYC.",
  },
  {
    q: "Can I open a joint or minor account?",
    a: "Joint and minor accounts may be available under applicable account rules. Visit a branch to confirm permitted operating instructions and guardian requirements.",
  },
  {
    q: "Can I close a fixed deposit before maturity?",
    a: "Premature closure is subject to the deposit terms and may change the interest payable. Request a current closure calculation from your branch.",
  },
  {
    q: "How are the interest rates determined?",
    a: "Rates depend on product, deposit term and applicable customer category. The branch will provide the current approved rate sheet before booking.",
  },
  {
    q: "Are the rates and charges shown here current?",
    a: "No. These pages use illustrative mock data for the website preview. Please confirm approved rates and charges directly with the society.",
  },
];
