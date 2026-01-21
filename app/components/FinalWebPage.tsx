import RSVPForm from "@/app/components/RSVPForm";

const cardsData = [
  {
    title: "Skills Decay",
    description: "every 2-3 years",
    description1: "faster for technical skills",
    icon: "/images/v1.png",
  },
  {
    title: "Manager Role Shift",
    description: "orchestrating",
    description1: "people + AI agents",
    icon: "/images/v2.png",
  },
  {
    title: "Leaders + AI Co-Pilots",
    description: "requires sensemaking",
    description1: "and systems thinking",
    icon: "/images/v3.png",
  },
  {
    title: "Frontline Capability",
    description: "now depends",
    description1: "on digital fluency",
    icon: "/images/v4.png",
  },
  {
    title: "Core Human Capabilities",
    description: "analytical reasoning",
    description1: "and scenario planning",
    icon: "/images/v5.png",
  },
  {
    title: "Winning Organizations",
    description: "predict skills",
    description1: "ahead of demand",
    icon: "/images/v6.png",
  },
];

export default function FinalWebPage() {
  return (
    <div className="w-full">
      {/* ======================================================
          FIRST SECTION – HERO
      ====================================================== */}
      <section className="w-full flex justify-center px-4 sm:px-6 lg:px-8">
              <div className="relative w-full max-w-[1440px] aspect-[1440/693] overflow-hidden">
                  {/* Background Image */}
                  <img
                      src="/images/shutterstock_2522029707 1.png"
                      alt="Hero Background"
                      className="absolute inset-0 w-full h-full object-cover -scale-x-100"
                  />

                  {/* Logo */}
                  <img
                      src="/images/new_logo 2.png"
                      alt="Logo"
                      className="absolute top-[7.8%] left-[6.5%] w-[clamp(100px,19.4%,280px)] h-auto object-contain z-10"
                  />

                  {/* Invite Only Rectangle with Text Inside */}
                  <div className="absolute top-[29.9%] left-[6.9%] w-[clamp(80px,12.1%,174px)] aspect-[174/56] rounded-[clamp(3px,0.42vw,6px)] bg-[#00FFFF] leading-none z-10">
                      <div className="absolute inset-0 flex items-center justify-center text-[clamp(10px,1.74vw,25px)] font-[700] [font-family:var(--font-satoshi)] text-[#25286A] text-shadow-[0px_4px_4px_rgba(0,0,0,0.25)]">
                          Invite-Only
                      </div>
                  </div>

                  {/* Executive Roundtable Text */}
                  <p className="absolute top-[31.7%] left-[clamp(90px,19.2%,276px)] right-[5%] text-[clamp(8px,1.67vw,24px)] font-[700] [font-family:var(--font-satoshi)] text-[#00FFFF] leading-tight z-20">
                      An Executive Roundtable · Lunch
                  </p>

                  {/* Main Heading */}
                  <h1 className="absolute top-[43%] left-[7.1%] right-[5%] pr-2 text-[clamp(14px,3.2vw,46px)] [font-family:var(--font-satoshi)] text-[#F5AB40] shadow-[0px_2px_4px_rgba(0,0,0,0.25)] leading-[1.15] z-20">
                      <span className="font-[900] block">
                          The Skills That Matter Next:
                      </span>
                      <span className="font-[500] block">
                          Preparing Your Workforce
                      </span>
                      <span className="font-[500] block">
                          & Leaders for the AI Era
                      </span>
                  </h1>

                  {/* Date Group */}
                  <div className="absolute top-[73.7%] left-[7.1%] right-[5%] flex items-center gap-[clamp(4px,1.74vw,25px)] z-20">
                      <img
                          src="/images/Vector.svg"
                          alt="Date Icon"
                          className="w-[clamp(10px,1.67vw,24px)] h-auto flex-shrink-0"
                      />
                      <span className="text-[clamp(10px,2.08vw,30px)] font-[900] [font-family:var(--font-satoshi)] text-white leading-[1.2]">
                          February 20, 2026
                      </span>
                  </div>

                  {/* Location Group */}
                  <div className="absolute top-[82%] left-[7.1%] right-[5%] flex items-center gap-[clamp(4px,1.74vw,25px)] z-20">
                      <img
                          src="/images/Vector (1).svg"
                          alt="Location Icon"
                          className="w-[clamp(10px,1.67vw,24px)] h-auto flex-shrink-0"
                      />
                      <span className="text-[clamp(9px,2.08vw,30px)] font-[900] [font-family:var(--font-satoshi)] text-white leading-[1.2]">
                          Chamberlain's Steak & Fish House, Dallas
                      </span>
                  </div>
              </div>
          </section>

      {/* ======================================================
          SECOND SECTION – RSVP + CONTENT
      ====================================================== */}
      <section className="w-full flex justify-center px-4 sm:px-6 lg:px-8">
        <div className="relative w-full max-w-[1440px] min-h-[705px] py-12 sm:py-16 lg:py-20 border border-black">
          <div className="px-4 sm:px-[7%]">
            <RSVPForm />
          </div>

          {/* Paragraph */}
          <p className="px-4 sm:px-[7%] mt-24 sm:mt-32 lg:mt-[123px] text-[clamp(16px,1.88vw,27px)] font-[500] [font-family:var(--font-satoshi)] leading-[1.44] text-black">
            AI is accelerating change across every operational layer. Roles are shifting.
            Leadership models are collapsing and reforming. Frontline and mid-level managers
            will soon lead teams of people and intelligent agents.
            <br /><br />
            But even the most advanced enterprises are asking the same question:
          </p>

          {/* Center Question */}
          <h2 className="px-4 sm:px-[7%] lg:px-[22.2%] mt-16 sm:mt-20 lg:mt-[119px] text-center text-[clamp(24px,2.78vw,40px)] font-[900] [font-family:var(--font-satoshi)] leading-[1.2] text-black">
            Which capabilities will matter most, and how do we build them at scale?
          </h2>

          {/* Supporting Text */}
          <p className="px-4 sm:px-[7%] mt-16 sm:mt-20 lg:mt-[44px] text-[clamp(16px,1.88vw,27px)] font-[500] [font-family:var(--font-satoshi)] leading-[1.44] text-black">
            This invite-only roundtable gathers CHROs, CLOs, and enterprise workforce
            leaders for a candid, senior-level discussion on what's coming next.
          </p>
        </div>
      </section>

      {/* ======================================================
          THIRD SECTION – WHAT WE'LL EXPLORE
      ====================================================== */}
      <section className="w-full flex justify-center px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-[1440px] py-12 bg-[#D2E1FF80] border border-black shadow-[0px_4px_4px_rgba(0,0,0,0.25)]">
          <div className="px-4 sm:px-[7%]">
            {/* Title */}
            <h2 className="text-[clamp(28px,2.78vw,40px)] font-[900] [font-family:var(--font-satoshi)] leading-tight text-[#F5AB40] mb-6">
              What We'll Explore
            </h2>

            {/* Subtitle */}
            <p className="text-[clamp(18px,1.74vw,25px)] font-[500] [font-family:var(--font-satoshi)] leading-tight text-black mb-8">
              The critical shifts every enterprise must plan for:
            </p>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-x-[16px] lg:gap-y-[23px]">
              {cardsData.map((card, i) => (
                <div
                  key={i}
                  className="w-full max-w-[389px] mx-auto lg:mx-0 min-h-[203px] rounded-[8px] bg-white shadow-[0px_4px_34px_rgba(0,0,0,0.15)] p-6 relative"
                >
                  <img
                    src={card.icon}
                    alt={card.title}
                    className="absolute top-[29px] left-[26px] w-[clamp(40px,12.3%,48px)] h-auto"
                  />
                  
                  <h3 className="absolute top-[35px] left-[84px] right-[20px] text-[clamp(18px,6.2%,24px)] font-[700] [font-family:var(--font-satoshi)] leading-[1.25] text-black">
                    {card.title}
                  </h3>

                  <p className="absolute top-[94px] left-[32px] right-[18px] text-[clamp(16px,5.7%,22px)] font-[500] [font-family:var(--font-satoshi)] leading-[1.36] text-black">
                    {card.description}
                  </p>

                  <p className="absolute top-[121px] left-[32px] right-[18px] text-[clamp(16px,5.7%,22px)] font-[500] [font-family:var(--font-satoshi)] leading-[1.36] text-black">
                    {card.description1}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================
          FOURTH SECTION – FEATURED SPEAKERS
      ====================================================== */}
      <section className="w-full flex justify-center px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-[1440px] py-12 bg-[linear-gradient(180deg,#1D4DF4_0%,#112D8E_100%)]">
          <h2 className="px-4 sm:px-[7%] text-[clamp(28px,2.78vw,40px)] font-[900] [font-family:var(--font-satoshi)] text-[#F5AB40] mb-12">
            Featured Speakers
          </h2>

          <div className="px-4 sm:px-[7%] mb-12 flex flex-col lg:flex-row gap-6 lg:gap-[54px]">
            <img
              src="/images/img1.png"
              alt="Rob Lauber"
              className="w-full lg:w-[340px] h-auto lg:h-[325px] rounded-[8px] object-cover"
            />
            <div className="flex-1">
              <h3 className="text-[clamp(22px,2.08vw,30px)] font-[900] [font-family:var(--font-satoshi)] text-[#00FFFF] mb-4">
                Rob Lauber
              </h3>
              <p className="text-[clamp(16px,1.67vw,24px)] font-[500] [font-family:var(--font-satoshi)] leading-[1.46] text-white">
                Rob Lauber is a global workforce and capability-building leader with over 25 years of experience helping organizations prepare leaders and frontline teams for change. Most recently, he served as SVP and Chief Learning Officer at McDonald's, leading learning and development across 37,000+ restaurants worldwide. His perspective is especially relevant as organizations rethink leadership and capability models in the age of AI.
              </p>
            </div>
          </div>

          <div className="px-4 sm:px-[7%] mb-12 flex flex-col lg:flex-row gap-6 lg:gap-[54px]">
            <img
              src="/images/img2.png"
              alt="Krishna Kumar"
              className="w-full lg:w-[340px] h-auto lg:h-[325px] rounded-[8px] object-cover"
            />
            <div className="flex-1">
              <h3 className="text-[clamp(22px,2.08vw,30px)] font-[900] [font-family:var(--font-satoshi)] text-[#00FFFF] mb-4">
                Krishna Kumar
              </h3>
              <p className="text-[clamp(16px,1.67vw,24px)] font-[500] [font-family:var(--font-satoshi)] leading-[1.46] text-white">
                Krishna Kumar is the Founder and CEO of Simplilearn, working closely with enterprises navigating workforce transformation driven by AI and digital change. At the center of the learning and skills ecosystem, he brings a unique perspective on how roles, leadership expectations, and capabilities are evolving across industries. Through direct engagement with enterprise leaders and education partners, he sees what scales, and what doesn't, in building workforce readiness for the AI era, offering a cross-enterprise view of the priorities shaping workforce strategy today.
              </p>
            </div>
          </div>

          <div className="px-4 sm:px-[7%] mb-12 flex flex-col lg:flex-row gap-6 lg:gap-[54px]">
            <img
              src="/images/img3.png"
              alt="Sudipto Mitra"
              className="w-full lg:w-[340px] h-auto lg:h-[325px] rounded-[8px] object-cover"
            />
            <div className="flex-1">
              <h3 className="text-[clamp(22px,2.08vw,30px)] font-[900] [font-family:var(--font-satoshi)] text-[#00FFFF] mb-4">
                Sudipto Mitra
              </h3>
              <p className="text-[clamp(16px,1.67vw,24px)] font-[500] [font-family:var(--font-satoshi)] leading-[1.46] text-white">
                Sudipto Mitra is a senior transformation and growth leader with over 20 years of experience helping enterprises navigate large-scale change across technology, operations, and talent. As Chief Revenue Officer at Simplilearn, he works with executive teams to address workforce capability gaps as AI reshapes roles and operating models. He previously held leadership roles at Accenture, IBM Consulting, and WorkFusion.
              </p>
            </div>
          </div>

          <div className="mx-4 sm:mx-[7%] rounded-[8px] overflow-hidden relative min-h-[224px]">
            <img
              src="/images/BgBlue.png"
              alt="Additional Expert Perspectives"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="relative z-10 px-6 sm:px-[6%] py-8 sm:py-[36px]">
              <h4 className="text-[clamp(22px,2.08vw,30px)] font-[900] [font-family:var(--font-satoshi)] text-[#00FFFF] mb-4">
                Additional Expert Perspectives
              </h4>
              <p className="text-[clamp(16px,1.67vw,24px)] font-[500] [font-family:var(--font-satoshi)] leading-[1.46] text-white">
                Invited experts from leading consulting and enterprise learning organizations will contribute short perspectives, offering insight into how large organizations are evolving skills and leadership models in the AI era.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================
          FIFTH SECTION – INSIGHTS
      ====================================================== */}
      <section className="w-full flex justify-center px-4 sm:px-6 lg:px-8">
        <div className="relative w-full max-w-[1440px] py-12 border border-black">
          <h2 className="px-4 sm:px-[7%] lg:px-[3%] max-w-[90%] lg:max-w-[47.7%] text-[clamp(28px,2.78vw,40px)] font-[900] [font-family:var(--font-satoshi)] leading-[1] text-[#F5AB40] mb-8">
            Go behind the curtain with real examples and high-scale insights
          </h2>

          <div className="hidden lg:block absolute top-[25px] right-[3%] w-[39.6%] max-w-[570px]">
            <img
              src="/images/ChessVector.png"
              alt="High-scale insights"
              className="w-full h-auto object-cover rounded-[4px]"
            />
          </div>

          <p className="px-4 sm:px-[7%] text-[clamp(18px,1.74vw,25px)] font-[500] [font-family:var(--font-satoshi)] leading-tight text-black mb-6">
            You'll walk away with:
          </p>

          <div className="lg:hidden px-4 sm:px-[7%] mb-6">
            <img
              src="/images/ChessVector.png"
              alt="High-scale insights"
              className="w-full h-auto object-cover rounded-[4px]"
            />
          </div>

          <div className="px-4 sm:px-[7%] flex gap-6">
            <div className="hidden lg:flex flex-col gap-[30px] pt-3 flex-shrink-0">
              <div className="w-[3px] h-[59px] bg-[#F5AB40]" />
              <div className="w-[3px] h-[59px] bg-[#F5AB40]" />
              <div className="w-[3px] h-[59px] bg-[#F5AB40]" />
              <div className="w-[3px] h-[59px] bg-[#F5AB40]" />
              <div className="w-[3px] h-[59px] bg-[#F5AB40]" />
            </div>

            <div className="flex-1 lg:max-w-[55.6%]">
              <p className="text-[clamp(16px,1.39vw,20px)] font-[500] [font-family:var(--font-satoshi)] leading-[1.5] text-black whitespace-pre-line">
{`A clear view of the leadership & workforce capabilities that will matter most over the next 24–36 months.

Insights from high-scale operating environments including the former CLO of McDonald's on what truly scales and what breaks under pressure.

Signals for where capability gaps may already be forming in your organization.

Peer-validated perspectives from leaders running workforce, talent, and transformation ecosystems at scale.

Actionable insights you can take straight into your next exec meeting.`}
              </p>
            </div>
          </div>

          <div className="px-4 sm:px-[7%] mt-12">
            <RSVPForm />
          </div>
        </div>
      </section>

      {/* ======================================================
          SIXTH SECTION – EVENT AGENDA
      ====================================================== */}
      <section className="w-full flex justify-center px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-[1440px] py-12 bg-[#00FFFF]">
          <h2 className="px-4 sm:px-[7%] text-[clamp(28px,2.78vw,40px)] font-[900] [font-family:var(--font-satoshi)] leading-tight text-[#1D4DF4] mb-12">
            Event Agenda
          </h2>

          <div className="px-4 sm:px-[7%] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-[34px]">
            <div className="w-full max-w-[390px] mx-auto lg:mx-0 min-h-[376px] bg-white rounded-[8px] shadow-[0px_4px_34px_rgba(0,0,0,0.15)] p-6">
              <h3 className="text-[clamp(18px,6.2%,24px)] font-[900] [font-family:var(--font-satoshi)] leading-tight text-[#1D4DF4] mb-4">
                Welcome & Opening
              </h3>
              <p className="mt-16 text-[clamp(16px,5.1%,20px)] font-[700] [font-family:var(--font-satoshi)] leading-[1.5] text-black">
                Sudipto Mitra, CRO Simplilearn
                <br /><br />
                <span className="font-[500]">
                  Why capability-building is now a board-level issue and what's changing in the workforce landscape.
                </span>
              </p>
            </div>

            <div className="w-full max-w-[390px] mx-auto lg:mx-0 min-h-[376px] bg-white rounded-[8px] shadow-[0px_4px_34px_rgba(0,0,0,0.15)] p-6">
              <h3 className="text-[clamp(18px,6.2%,24px)] font-[900] [font-family:var(--font-satoshi)] leading-tight text-[#1D4DF4] mb-4">
                Keynote: What Enterprise Leaders Are Seeing on the Ground
              </h3>
              <p className="mt-16 text-[clamp(16px,5.1%,20px)] font-[700] [font-family:var(--font-satoshi)] leading-[1.5] text-black">
                Rob Lauber, Former CLO McDonald's
                <br /><br />
                <span className="font-[500]">
                  A grounded view of how AI and AI agents are reshaping work, workflows, and leadership across industries.
                </span>
              </p>
            </div>

            <div className="w-full max-w-[390px] mx-auto lg:mx-0 min-h-[376px] bg-white rounded-[8px] shadow-[0px_4px_34px_rgba(0,0,0,0.15)] p-6">
              <h3 className="text-[clamp(18px,6.2%,24px)] font-[900] [font-family:var(--font-satoshi)] leading-tight text-[#1D4DF4] mb-4">
                Lunch & Executive Conversation
              </h3>
              <p className="mt-16 text-[clamp(16px,5.1%,20px)] font-[700] [font-family:var(--font-satoshi)] leading-[1.5] text-black">
                Industry Experts Invited
                <br /><br />
                <span className="font-[500]">
                  What large enterprise talent ecosystems are learning about capability-building at scale.
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================
          SEVENTH SECTION – FOOTER
      ====================================================== */}
      <section className="w-full flex justify-center px-4 sm:px-6 lg:px-8">
        <div className="relative w-full max-w-[1440px] min-h-[476px] overflow-hidden">
          <img
            src="/images/Mask group.png"
            alt="Footer Background"
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="relative z-10 py-12 px-4 sm:px-[7%]">
            <h3 className="text-[clamp(22px,2.08vw,30px)] font-[900] [font-family:var(--font-satoshi)] leading-tight text-white mb-6">
              Space is limited.
            </h3>

            <div className="mb-16">
              <RSVPForm />
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-center gap-6 mt-8">
              <img
                src="/images/new_logo 2.png"
                alt="Simplilearn Logo"
                className="w-[clamp(200px,19.4vw,280px)] h-auto object-contain"
              />

              <p className="text-[clamp(14px,1.25vw,18px)] font-[400] [font-family:var(--font-satoshi)] leading-tight text-white text-center sm:text-right">
                © 2009-2025 - Simplilearn Solutions. All Rights Reserved.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}