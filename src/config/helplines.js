// Crisis helplines shown on the Prayer Circle help screen.
//
// THIS IS THE ONE PLACE TO EDIT THEM. Please call or check each number
// regularly: services and opening hours change.
//
// number  = what the phone dials (digits only)
// display = what the person sees
// canText = also show a "Text" button

export const HELPLINES = [
  {
    code: "US",
    country: "United States",
    lines: [
      {
        name: "988 Suicide & Crisis Lifeline",
        number: "988",
        display: "988",
        hours: "Call or text, 24 hours",
        canText: true,
      },
      {
        name: "Emergency (immediate danger)",
        number: "911",
        display: "911",
        hours: "24 hours",
      },
    ],
  },
  {
    code: "GB",
    country: "United Kingdom",
    lines: [
      {
        name: "Samaritans",
        number: "116123",
        display: "116 123",
        hours: "24 hours, free",
      },
      {
        name: "Emergency (immediate danger)",
        number: "999",
        display: "999",
        hours: "24 hours",
      },
    ],
  },
  {
    code: "IN",
    country: "India",
    lines: [
      {
        name: "Tele-MANAS mental health line",
        number: "14416",
        display: "14416",
        hours: "24 hours",
      },
      {
        name: "Emergency",
        number: "112",
        display: "112",
        hours: "24 hours",
      },
    ],
  },
  {
    code: "AE",
    country: "United Arab Emirates",
    lines: [
      {
        name: "National mental support line",
        number: "8004673",
        display: "800 4673",
        hours: "Usually 8am to 8pm. In immediate danger, call 998.",
      },
      {
        name: "Ambulance",
        number: "998",
        display: "998",
        hours: "24 hours",
      },
      {
        name: "Police",
        number: "999",
        display: "999",
        hours: "24 hours",
      },
    ],
  },
];

export const ELSEWHERE = "Anywhere else: call your local emergency number.";

// Used to guess which country to show first.
const TIMEZONES = {
  US: [
    "America/New_York",
    "America/Detroit",
    "America/Chicago",
    "America/Menominee",
    "America/Denver",
    "America/Boise",
    "America/Phoenix",
    "America/Los_Angeles",
    "America/Anchorage",
    "America/Juneau",
    "America/Sitka",
    "America/Metlakatla",
    "America/Yakutat",
    "America/Nome",
    "America/Adak",
    "America/Puerto_Rico",
    "Pacific/Honolulu",
  ],
  GB: ["Europe/London", "Europe/Belfast"],
  IN: ["Asia/Kolkata", "Asia/Calcutta"],
  AE: ["Asia/Dubai"],
};

// These US zones come in families, e.g. "America/Indiana/Knox".
const US_PREFIXES = [
  "America/Indiana/",
  "America/Kentucky/",
  "America/North_Dakota/",
];

// The timezone is the better clue (many phones outside the US are set to
// "en-US"), so the language is only used when there is no useful timezone.
export const guessCountry = (timeZone, language) => {
  if (timeZone && timeZone !== "UTC" && !timeZone.startsWith("Etc/")) {
    if (US_PREFIXES.some((prefix) => timeZone.startsWith(prefix))) return "US";

    const match = Object.keys(TIMEZONES).find((code) =>
      TIMEZONES[code].includes(timeZone)
    );
    return match || null;
  }

  const region = (language || "").split("-")[1]?.toUpperCase();
  return HELPLINES.some((group) => group.code === region) ? region : null;
};

// Every country is always listed; the likely one just moves to the top.
export const orderedHelplines = () => {
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const likely = guessCountry(timeZone, navigator.language);

  return {
    likely,
    groups: [
      ...HELPLINES.filter((group) => group.code === likely),
      ...HELPLINES.filter((group) => group.code !== likely),
    ],
  };
};
