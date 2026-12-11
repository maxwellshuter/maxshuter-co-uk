export default function Example() {
  return (
    <div className="bg-gray-900 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-x-8 gap-y-16 lg:grid-cols-2">
          <div className="mx-auto w-full max-w-xl lg:mx-0">
            <h2 className="text-4xl font-semibold tracking-tight text-pretty text-white sm:text-5xl">
              Fluent in frameworks and platforms that power digital experiences
            </h2>
            <p className="mt-6 text-lg/8 text-gray-300">
              My technical toolkit includes: React, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, GSAP, HubSpot CMS (HubL), Git, Figma, and a growing list of frameworks I'm actively learning.
            </p>
            <div className="mt-8 flex items-center gap-x-6">
              <a
                href="#contact"
                className="rounded-md bg-sky-500 px-3.5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-sky-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
              >
                Let's talk
              </a>
              <a href="#" className="text-sm font-semibold text-white hover:text-gray-200">
                See my work <span aria-hidden="true">&rarr;</span>
              </a>
            </div>
          </div>
          <div className="mx-auto grid w-full max-w-xl grid-cols-2 lg:order-first sm:order-last items-center gap-y-12 sm:gap-y-14 lg:mx-0 lg:max-w-none lg:pl-8">
            <img
              alt="React"
              src="src/assets/img/react-logo.svg"
              width={105}
              height={48}
              className="max-h-12 w-full object-contain object-left"
            />

            <img
              alt="Tailwind CSS"
              src="src/assets/img/tailwind-logo.svg"
              width={104}
              height={48}
              className="max-h-12 w-full object-contain object-left"
            />

            <img
              alt="Figma"
              src="src/assets/img/figma-logo.svg"
              width={140}
              height={48}
              className="max-h-12 w-full object-contain object-left"
            />

            <img
              alt="GitHub"
              src="src/assets/img/github-logo.svg"
              width={136}
              height={48}
              className="max-h-12 w-full object-contain object-left"
            />

            <img
              alt="GSAP"
              src="src/assets/img/gsap-logo.svg"
              width={158}
              height={48}
              className="max-h-12 w-full object-contain object-left"
            />

            <img
              alt="Hubspot"
              src="src/assets/img/hubspot-logo.svg"
              width={147}
              height={48}
              className="max-h-12 w-full object-contain object-left"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
