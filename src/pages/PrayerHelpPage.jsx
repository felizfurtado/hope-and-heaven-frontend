import PrayerLayout from "../components/prayer/PrayerLayout";
import { ELSEWHERE, orderedHelplines } from "../config/helplines";

export default function PrayerHelpPage({ onNavigate }) {
  const { likely, groups } = orderedHelplines();

  return (
    <PrayerLayout
      eyebrow="You matter"
      title="You're not alone. Please reach out to someone now"
      intro="What you are carrying is heavy, and you don't have to carry it by yourself. If you are in immediate danger, call your emergency number now."
      onBack={() => onNavigate("prayers")}
      backLabel="Back to Prayer Circle"
      onNavigate={onNavigate}
    >
      <div className="space-y-3 px-[22px]">
        {groups.map((group) => (
          <section
            key={group.code}
            className={`rounded-[22px] border bg-[#FFFCF5] p-5 ${
              group.code === likely ? "border-[#174735]" : "border-[#EAE3D5]"
            }`}
          >
            <h2 className="font-serif text-[19px] text-[#174735]">
              {group.country}
            </h2>

            {group.lines.map((line) => (
              <div key={line.number} className="mt-4">
                <p className="text-[13px] font-semibold text-[#263F32]">
                  {line.name}
                </p>
                <p className="mt-0.5 text-[11.5px] text-[#77766E]">
                  {line.hours}
                </p>
                <div className="mt-2 flex gap-2">
                  <a
                    href={`tel:${line.number}`}
                    className="flex h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-[#174735] text-[14px] font-semibold text-white"
                  >
                    <i className="fa-solid fa-phone text-[12px]" />
                    Call {line.display}
                  </a>
                  {line.canText && (
                    <a
                      href={`sms:${line.number}`}
                      className="flex h-[46px] flex-1 items-center justify-center gap-2 rounded-full border border-[#174735] text-[14px] font-semibold text-[#174735]"
                    >
                      <i className="fa-solid fa-comment text-[12px]" />
                      Text {line.display}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </section>
        ))}

        <p className="px-2 text-center text-[13px] font-semibold text-[#263F32]">
          {ELSEWHERE}
        </p>

        <section className="rounded-[22px] border border-[#EAE3D5] bg-[#F0E8D9] p-5">
          <h2 className="font-serif text-[19px] text-[#174735]">
            Talk to a priest you trust
          </h2>
          <p className="mt-2 text-[13px] leading-[1.65] text-[#55574E]">
            You can also reach out to a priest, a family member or a close
            friend. Tell them how you are really feeling, and ask them to stay
            with you.
          </p>
        </section>

        <section className="rounded-[24px] bg-[#174735] p-6 text-center text-[#FFFCF5]">
          <p className="font-reading text-[16px] italic leading-[1.9]">
            Lord Jesus, you are close to the broken-hearted. Stay with me now.
            Give me courage to reach out, and send someone to walk beside me.
            Amen.
          </p>
        </section>
      </div>
    </PrayerLayout>
  );
}
