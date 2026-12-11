import { CodeBracketIcon, PaintBrushIcon, ChartBarIcon, RocketLaunchIcon } from '@heroicons/react/20/solid'

export default function Example() {
  return (
    <div id="about-me" className="relative isolate overflow-hidden bg-gray-900 py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="absolute -top-80 left-[max(6rem,33%)] -z-10 transform-gpu blur-3xl sm:left-1/2 md:top-20 lg:ml-20 xl:top-3 xl:ml-56"
      >
        <div
          style={{
            clipPath:
              'polygon(63.1% 29.6%, 100% 17.2%, 76.7% 3.1%, 48.4% 0.1%, 44.6% 4.8%, 54.5% 25.4%, 59.8% 49.1%, 55.3% 57.9%, 44.5% 57.3%, 27.8% 48%, 35.1% 81.6%, 0% 97.8%, 39.3% 100%, 35.3% 81.5%, 97.2% 52.8%, 63.1% 29.6%)',
          }}
          className="aspect-801/1036 w-200.25 bg-linear-to-tr from-[#99f6e4] to-[#38bdf8] opacity-20"
        />
      </div>
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:mx-0">
          <p className="text-base/7 font-semibold text-sky-500">Building better by design</p>
          <h2 className="mt-2 text-4xl font-semibold tracking-tight text-pretty text-white sm:text-5xl">
            What makes me different
          </h2>
          <p className="mt-6 text-xl/8 text-gray-300">
            I combine senior-level marketing expertise with hands-on development capabilities. I understand conversion funnels, SEO strategy, and campaign orchestration - but I can also spin up a custom HubSpot CMS theme in React, code animated HTML5 display ads, and integrate third-party APIs to solve real business problems.
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 lg:mx-0 lg:mt-10 lg:max-w-none lg:grid-cols-12">
          <div className="relative lg:order-last lg:col-span-5">
            <svg
              aria-hidden="true"
              className="absolute -top-160 left-1 -z-10 h-256 w-702 -translate-x-1/2 mask-[radial-gradient(64rem_64rem_at_111.5rem_0%,white,transparent)] stroke-white/10"
            >
              <defs>
                <pattern
                  id="e87443c8-56e4-4c20-9111-55b82fa704e3"
                  width={200}
                  height={200}
                  patternUnits="userSpaceOnUse"
                >
                  <path d="M0.5 0V200M200 0.5L0 0.499983" />
                </pattern>
              </defs>
              <rect fill="url(#e87443c8-56e4-4c20-9111-55b82fa704e3)" width="100%" height="100%" strokeWidth={0} />
            </svg>
            <figure className="border-l border-sky-500 pl-8">
              <blockquote className="text-xl/8 font-semibold tracking-tight text-white">
                <p>
                  "Max was my line manager at Gunnebo for a two-year period, working closely together to tag team the product marketing ecosystem. Max is extremely knowledgeable in all areas of marketing, with sound and justified rationale and impressive creative design skills."
                </p>
              </blockquote>
              <figcaption className="mt-8 flex gap-x-4">
                <img
                  alt="Teresa Short"
                  src="src/assets/img/teresa-short.jpg"
                  className="mt-1 size-10 flex-none rounded-full bg-gray-800"
                />
                <div className="text-sm/6">
                  <div className="font-semibold text-white">Teresa Short</div>
                  <div className="text-gray-400">Product Marketing Manager</div>
                </div>
              </figcaption>
            </figure>
          </div>
          <div className="max-w-xl text-base/7 text-gray-400 lg:col-span-7">
            <p>
              What started as supplementing CMS platforms with custom HTML and JavaScript has grown into building production-ready web applications using modern frameworks like React and advanced animation libraries like GSAP.
            </p>
            <ul role="list" className="mt-8 max-w-xl space-y-8 text-gray-400">
              <li className="flex gap-x-3">
                <CodeBracketIcon aria-hidden="true" className="mt-1 size-5 flex-none text-sky-500" />
                <span>
                  <strong className="font-semibold text-white">CMS Development.</strong> Lorem ipsum, dolor sit amet
                  consectetur adipisicing elit. Maiores impedit perferendis suscipit eaque, iste dolor cupiditate
                  blanditiis ratione.
                </span>
              </li>
              <li className="flex gap-x-3">
                <PaintBrushIcon aria-hidden="true" className="mt-1 size-5 flex-none text-sky-500" />
                <span>
                  <strong className="font-semibold text-white">SVG Animation and Motion Design.</strong> Anim aute id magna aliqua ad
                  ad non deserunt sunt. Qui irure qui lorem cupidatat commodo.
                </span>
              </li>
              <li className="flex gap-x-3">
                <ChartBarIcon aria-hidden="true" className="mt-1 size-5 flex-none text-sky-500" />
                <span>
                  <strong className="font-semibold text-white">SEO and Analytics.</strong> Ac tincidunt sapien vehicula
                  erat auctor pellentesque rhoncus. Et magna sit morbi lobortis.
                </span>
              </li>
              <li className="flex gap-x-3">
                <RocketLaunchIcon aria-hidden="true" className="mt-1 size-5 flex-none text-sky-500" />
                <span>
                  <strong className="font-semibold text-white">AI Assisted Code and Workflows.</strong> Ac tincidunt sapien vehicula
                  erat auctor pellentesque rhoncus. Et magna sit morbi lobortis.
                </span>
              </li>
            </ul>
            <p className="mt-8">
              Currently at <a href="https://www.tillo.com/" className="font-semibold text-sky-500 hover:text-sky-400">Tillo</a>, I'm responsible for our entire digital presence - from strategy and analytics to writing the actual code that brings our website to life. I've built custom HubSpot themes, implemented complex scroll-triggered animations, and integrated multiple APIs including ProdPad, Pinpoint, and Ashby to enable publishing our product roadmap or building a custom jobs board for our careers page.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
