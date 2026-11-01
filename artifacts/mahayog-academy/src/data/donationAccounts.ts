/**
 * Public donation details supplied by the Academy in its regional donation sheet.
 * The Canadian e-transfer address reflects the user's explicit correction.
 * Contact-person names are omitted; bank account-holder names must stay exact.
 */
type DonationField = {
  label: "accountHolder" | "bank" | "accountNumber" | "transitNumber" |
    "institutionNumber" | "sortCode" | "iban" | "bic";
  value: string;
};

type DonationMethod = {
  key: "etransfer" | "bankTransfer" | "zelle";
  kind: "email" | "bank";
  email?: string;
  noteKey?: "autoDeposit";
  fields?: DonationField[];
};

export type RegionalDonationAccount = {
  key: "canada" | "unitedStates" | "ukEurope";
  methods: DonationMethod[];
  contact: { display: string; href: string };
};

export const regionalDonationAccounts: RegionalDonationAccount[] = [
  {
    key: "canada",
    methods: [
      { key: "etransfer", kind: "email", email: "canada@siddhamahayog.org", noteKey: "autoDeposit" },
      {
        key: "bankTransfer",
        kind: "bank",
        fields: [
          { label: "accountHolder", value: "Mahayogi Siddhababa Spiritual Academy, Canada" },
          { label: "bank", value: "TD Canada Trust" },
          { label: "accountNumber", value: "5239544" },
          { label: "transitNumber", value: "28215" },
          { label: "institutionNumber", value: "004" },
        ],
      },
    ],
    contact: { display: "+1 613-879-1825", href: "tel:+16138791825" },
  },
  {
    key: "unitedStates",
    methods: [
      { key: "zelle", kind: "email", email: "mahayogiamerica@gmail.com" },
      {
        key: "bankTransfer",
        kind: "bank",
        fields: [
          { label: "accountHolder", value: "Mahayogi Siddhababa Spiritual Academy of America" },
          { label: "bank", value: "Wells Fargo" },
          { label: "accountNumber", value: "9064854483" },
        ],
      },
    ],
    contact: { display: "+1 806-632-3407", href: "tel:+18066323407" },
  },
  {
    key: "ukEurope",
    methods: [
      {
        key: "bankTransfer",
        kind: "bank",
        fields: [
          { label: "accountHolder", value: "Mahayogi Siddhababa Spiritual Academy, UK" },
          { label: "bank", value: "HSBC" },
          { label: "sortCode", value: "40-46-09" },
          { label: "accountNumber", value: "62086581" },
          { label: "iban", value: "GB60HBUK40460962086581" },
          { label: "bic", value: "HBUKGB4162K" },
        ],
      },
    ],
    contact: { display: "+44 7854 311619", href: "tel:+447854311619" },
  },
];
