export const serviceFaqs = [
  {
    category: "Accounts",
    question: "How do I open a savings account?",
    answer:
      "Visit a branch with your completed account opening form and current KYC documents. The team can confirm account options, operating instructions and any minimum balance terms.",
  },
  {
    category: "Accounts",
    question: "How can I update my contact details?",
    answer:
      "Request an update at your servicing branch and bring the identity documents required to verify your account.",
  },
  {
    category: "Accounts",
    question: "How do I request a statement or passbook update?",
    answer:
      "Contact or visit your branch with your account details. Service availability and any applicable charges depend on the account schedule.",
  },
  {
    category: "Deposits",
    question: "Where can I check current deposit rates?",
    answer:
      "Ask your nearest branch for the current approved rate sheet. Rates can depend on the deposit term and customer category.",
  },
  {
    category: "Deposits",
    question: "Can a fixed deposit be closed before maturity?",
    answer:
      "Premature closure is subject to product terms and may change the interest payable. Ask the branch for a closure calculation before proceeding.",
  },
  {
    category: "Deposits",
    question: "Can I add a nominee to my deposit?",
    answer:
      "Nomination may be available for eligible deposit accounts. Request the applicable nomination form at your servicing branch.",
  },
  {
    category: "Loans",
    question: "How do I apply for a loan?",
    answer:
      "Start by discussing the relevant loan product with a branch representative. They can explain current eligibility, documents, rates and charges.",
  },
  {
    category: "Loans",
    question: "What documents are needed for a loan application?",
    answer:
      "Common requirements include KYC, income and repayment information. Secured loans may need collateral or property papers; exact requirements vary by product.",
  },
  {
    category: "Loans",
    question: "Can I repay my loan early?",
    answer:
      "Ask the branch for the current payoff amount and any applicable prepayment terms before making an early repayment.",
  },
  {
    category: "Digital / General",
    question: "How can I reach the society?",
    answer:
      "Call the administrative office at 9271204673 or 9271204675, or contact your nearest branch.",
  },
  {
    category: "Digital / General",
    question: "Does this website accept payments or applications?",
    answer:
      "No. This frontend preview is informational only. Contact the society through its verified channels for account services and official applications.",
  },
  {
    category: "Digital / General",
    question: "What should I do if I notice an unfamiliar transaction?",
    answer:
      "Contact your branch or the society using a trusted contact number as soon as possible. Do not share your PIN, password or one-time passcode.",
  },
];

export const enquiryTopics = [
  "General enquiry",
  "Savings account",
  "Deposit schemes",
  "Loan products",
  "Branch information",
  "Careers",
  "Other",
];

// Contact names, email addresses and response targets are illustrative placeholders. Confirm the approved grievance policy before publishing.
export const escalationLevels = [
  {
    level: "01",
    title: "Branch Manager",
    description:
      "First point of contact for account, deposit, loan and branch service questions.",
    contact: "Contact your servicing branch",
    phone: "+91 90000 10001 (sample)",
    email: "branch.manager@bajiraopatil.example",
    response: "Suggested response target: 3 working days",
  },
  {
    level: "02",
    title: "Head Office Nodal Officer",
    description:
      "Escalate if the branch response does not resolve your concern.",
    contact: "Administrative Head Office",
    phone: "9271204673 / 9271204675",
    email: "nodal.officer@bajiraopatil.example",
    response: "Suggested response target: 7 working days",
  },
  {
    level: "03",
    title: "Designated External Authority",
    description:
      "If the matter remains unresolved, follow the applicable official grievance process for your concern.",
    contact: "Use the current official regulator / authority directory",
    phone: "Refer to current official listing",
    email: "Refer to current official listing",
    response: "Timelines depend on the applicable external process",
  },
];
