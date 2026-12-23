import InnerPageHeader from "../components/layout/InnerPageHeader";

const SUPPORT = "support@hopeandheaven.com";

const PAGES = {
  privacy: {
    title: "Privacy Policy",
    sections: [
      ["What we collect", "When you sign in with Google we receive your name, email address and profile picture. We store what you add: prayer requests and updates, the prayers you tap, reports, people you block, saved verses and your last sign-in time."],
      ["Who can see it", "Prayer requests and stories are visible to signed-in users as soon as you post them. If you post anonymously, others see \"Someone\", but our administrators can still tell who posted. Administrators can see your name, email, sign-in times and saved verses."],
      ["On your device", "Your browser keeps your sign-in and basic profile so you stay signed in."],
      ["Other services", "Google provides sign-in and fonts, and cdnjs provides icons. They receive technical details such as your IP address. We do not sell your information."],
      ["Deleting your data", "Choose Profile, then Delete my account. Your account and what you added are removed. Copies in backups expire later."],
      ["Contact", `Questions or requests: ${SUPPORT}`],
    ],
  },
  terms: {
    title: "Terms of Use",
    sections: [
      ["Not an emergency or medical service", "Hope & Heaven offers Scripture, reflection and prayer. It does not replace a doctor, counsellor or emergency service. If you are in danger, call your local emergency number."],
      ["Prayer Circle and stories", "Be kind. Do not share other people's private details, advertising or abusive content. Posts appear right away, and our administrators may remove them."],
      ["Your account", "You are responsible for what you post. You can delete your account at any time."],
      ["Changes", "The app may change over time. We will update this page if these terms change."],
      ["Contact", SUPPORT],
    ],
  },
};

export default function LegalPage({ kind, onNavigate }) {
  const page = PAGES[kind];

  return (
    <main className="hh-page relative mx-auto min-h-screen w-full max-w-[430px] bg-[#F7F2E8] pb-10 text-[#1D211D]">
      <InnerPageHeader onBack={() => onNavigate("home")} backLabel="Back" />
      <div className="px-[22px]">
        <h1 className="font-serif text-[29px] text-[#174735]">{page.title}</h1>
        <p className="mt-1 text-[12px] text-[#68675F]">Last updated: 19 December 2026</p>
        {page.sections.map(([heading, text]) => (
          <section key={heading} className="mt-6">
            <h2 className="font-serif text-[18px] text-[#174735]">{heading}</h2>
            <p className="mt-2 text-[14px] leading-[1.75] text-[#4F5049]">{text}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
