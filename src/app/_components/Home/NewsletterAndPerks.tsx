import {
  FaApple,
  FaArrowRight,
  FaEnvelope,
  FaGooglePlay,
  FaHeadset,
  FaLeaf,
  FaRotateLeft,
  FaShieldHalved,
  FaTag,
  FaTruck,
} from "react-icons/fa6";

export default function NewsletterAndPerks() {
  return (
    <>
      {/* Newsletter + App banner */}
      <section className="mt-10 bg-linear-to-b from-white to-gray-50 py-16">
        <div className="container mx-auto px-4 sm:px-8">
          <div className="relative overflow-hidden rounded-[40px] border border-emerald-100/50 bg-linear-[161deg] from-gray-100 via-white to-red-50 shadow-[0_25px_50px_-12px_rgba(0,188,125,0.1)]">
            {/* Decorative blurred blobs */}
            <span className="absolute -top-40 -right-20 size-80 rounded-full bg-linear-[135deg] from-emerald-200/40 to-emerald-200/0 blur-[32px]" />
            <span className="absolute -bottom-32 -left-16 size-64 rounded-full bg-linear-[45deg] from-cyan-200/30 to-cyan-200/0 blur-[32px]" />

            <div className="relative flex flex-col gap-8 p-8 sm:p-14 lg:flex-row">
              {/* Left: newsletter */}
              <div className="flex min-w-0 flex-1 flex-col gap-6">
                {/* Badge row */}
                <div className="flex items-center gap-4">
                  <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-linear-[135deg] from-emerald-500 to-teal-500 text-xl text-white shadow-lg shadow-emerald-500/30">
                    <FaEnvelope />
                  </div>
                  <div>
                    <h3 className="text-sm/5 font-semibold tracking-wide text-emerald-600 uppercase">
                      Newsletter
                    </h3>
                    <p className="text-xs/4 font-medium text-gray-500">
                      50,000+ subscribers
                    </p>
                  </div>
                </div>

                {/* Heading + description */}
                <div className="flex flex-col gap-3">
                  <h2 className="text-3xl/[1.375] font-bold text-gray-900 sm:text-4xl/[1.375]">
                    Get the Freshest Updates{" "}
                    <span className="text-emerald-600">Delivered Free</span>
                  </h2>
                  <p className="text-lg/7 font-medium text-gray-500">
                    Weekly recipes, seasonal offers &amp; exclusive member
                    perks.
                  </p>
                </div>

                {/* Perk pills */}
                <div className="flex flex-wrap gap-3">
                  {[
                    { icon: <FaLeaf />, label: "Fresh Picks Weekly" },
                    { icon: <FaTruck />, label: "Free Delivery Codes" },
                    { icon: <FaTag />, label: "Members-Only Deals" },
                  ].map((pill) => (
                    <div
                      key={pill.label}
                      className="flex items-center gap-2.5 rounded-full border border-emerald-100 bg-white/80 px-4 py-2.5 shadow-sm backdrop-blur-sm"
                    >
                      <span className="flex size-7 items-center justify-center rounded-full bg-emerald-100 text-xs text-emerald-600">
                        {pill.icon}
                      </span>
                      <span className="text-sm/5 font-medium text-gray-700">
                        {pill.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Form */}
                <form className="flex flex-col gap-3 pt-2">
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <input
                      type="email"
                      placeholder="you@example.com"
                      className="w-full flex-1 rounded-2xl border-2 border-gray-200 bg-white px-5 py-4 text-base shadow-sm outline-none placeholder:text-gray-400"
                    />
                    <button
                      type="button"
                      className="flex items-center justify-center gap-3 rounded-2xl bg-linear-to-r from-emerald-600 to-emerald-500 px-8 py-[18px] text-base/6 font-semibold text-white shadow-lg shadow-emerald-500/30"
                    >
                      Subscribe
                      <FaArrowRight className="text-sm" aria-hidden="true" />
                    </button>
                  </div>
                  <p className="pl-1 text-xs/4 font-medium text-gray-400">
                    ✨ Unsubscribe anytime. No spam, ever.
                  </p>
                </form>
              </div>

              {/* ── Right: app card ── */}
              <div className="flex flex-col justify-center lg:w-[38%] lg:shrink-0 lg:border-l lg:border-emerald-100 lg:pl-8">
                <div className="relative overflow-hidden rounded-3xl bg-linear-[141deg] from-gray-900 to-gray-800 p-8">
                  <span className="absolute top-0 right-0 size-32 rounded-full bg-emerald-500/20 blur-[20px]" />
                  <span className="absolute bottom-0 left-0 size-24 rounded-full bg-teal-500/20 blur-[20px]" />

                  <div className="relative">
                    <span className="inline-block rounded-full border border-emerald-500/30 bg-emerald-500/20 px-3 py-1.5 text-xs/4 font-semibold text-emerald-400">
                      📱 MOBILE APP
                    </span>
                    <h3 className="mt-5 text-2xl/[30px] font-bold text-white">
                      Shop Faster on Our App
                    </h3>
                    <p className="mt-[19px] text-sm/relaxed text-gray-400">
                      Get app-exclusive deals &amp; 15% off your first order.
                    </p>

                    <div className="mt-5 flex flex-col gap-3 pt-2">
                      {[
                        {
                          icon: <FaApple />,
                          small: "Download on",
                          big: "App Store",
                        },
                        {
                          icon: <FaGooglePlay />,
                          small: "Get it on",
                          big: "Google Play",
                        },
                      ].map((store) => (
                        <a
                          key={store.big}
                          href="#"
                          className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/10 px-4 py-[13px] backdrop-blur-sm"
                        >
                          <span className="text-xl text-white">
                            {store.icon}
                          </span>
                          <span className="text-left">
                            <span className="-mb-0.5 block text-[10px]/[15px] font-medium tracking-[0.25px] text-gray-400 uppercase">
                              {store.small}
                            </span>
                            <span className="block text-sm/5 font-semibold text-white">
                              {store.big}
                            </span>
                          </span>
                        </a>
                      ))}
                    </div>

                    <div className="mt-4 flex items-center gap-2 pt-2 text-sm/5 font-medium">
                      <span className="text-yellow-400">★★★★★</span>
                      <span className="text-gray-400">
                        4.9 • 100K+ downloads
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Perks strip */}
      <section className="border-y border-primary-100 bg-primary-50 py-6">
        <div className="container mx-auto grid grid-cols-1 gap-6 px-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: <FaTruck />,
              title: "Free Shipping",
              text: "On orders over 500 EGP",
            },
            {
              icon: <FaRotateLeft />,
              title: "Easy Returns",
              text: "14-day return policy",
            },
            {
              icon: <FaShieldHalved />,
              title: "Secure Payment",
              text: "100% secure checkout",
            },
            {
              icon: <FaHeadset />,
              title: "24/7 Support",
              text: "Contact us anytime",
            },
          ].map((perk) => (
            <div key={perk.title} className="flex items-center gap-3">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary-100 text-lg text-primary-600">
                {perk.icon}
              </span>
              <div>
                <h4 className="text-sm/5 font-semibold text-gray-900">
                  {perk.title}
                </h4>
                <p className="text-xs/4 font-medium text-gray-500">
                  {perk.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
