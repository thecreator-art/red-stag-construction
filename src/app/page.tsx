import Link from 'next/link';
import { ParallaxHero } from '@/components/ui/ParallaxHero';
import { TrustBar } from '@/components/sections/TrustBar';
import { SplitBreak } from '@/components/sections/SplitBreak';
import { WhyRedStag } from '@/components/sections/WhyRedStag';
import { SplitBreakCTA } from '@/components/sections/SplitBreakCTA';
import { TeamSection } from '@/components/sections/TeamSection';
import { AsSeenIn } from '@/components/sections/AsSeenIn';
import type { Review } from '@/components/sections/ReviewCarousel';

import { ServicesGrid } from '@/components/sections/ServicesGrid';
import { FeaturedProjects } from '@/components/sections/FeaturedProjects';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { ReviewCarousel } from '@/components/sections/ReviewCarousel';
import { ServiceAreaMap } from '@/components/maps/ServiceAreaMap';
import { FAQAccordion } from '@/components/ui/FAQAccordion';

export const metadata = {
  title: 'Luxury Home Builder & General Contractor in Los Angeles, CA | Red Stag Construction',
  description:
    'Luxury home builder and licensed general contractor in Los Angeles since 2011. Custom homes, major renovations, restoration and ground up development. CSLB #964664.',
  alternates: {
    canonical: 'https://redstagcc.com',
  },
  openGraph: {
    title: 'Luxury Home Builder & General Contractor in Los Angeles, CA | Red Stag Construction',
    description:
      'Luxury home builder and licensed general contractor in Los Angeles since 2011. Custom homes, major renovations, restoration and ground up development. CSLB #964664.',
    url: 'https://redstagcc.com',
  },
};

export default function HomePage() {
  // The work Red Stag leads with. Smaller scopes stay reachable from the
  // Services menu and the general contracting page.
  const services = [
    { slug: 'luxury-home-builder-los-angeles', title: 'Luxury Residential Construction', imageSrc: '/images/gallery/sunset-plaza-drive/front.jpg' },
    { slug: 'custom-home-builder-los-angeles', title: 'Custom Homes', imageSrc: '/images/gallery/woodrow-willson-drive/exterior-2.jpg' },
    { slug: 'luxury-home-remodeling-los-angeles', title: 'Major Renovations', imageSrc: '/images/gallery/kings-rd/living-2.jpg' },
    { slug: 'real-estate-development-los-angeles', title: 'Ground Up Construction and Development', imageSrc: '/images/gallery/brooklawn-drive/rooftop.jpg' },
    { slug: 'architectural-restoration-los-angeles', title: 'Architectural Restoration and Craftsmanship', imageSrc: '/images/gallery/kings-rd/front.jpg' },
    { slug: 'construction-management-los-angeles', title: 'Full-Scale Project Management', imageSrc: '/images/gallery/western-residence/912a0304-hdr.jpg' },
    { slug: 'general-contractor-los-angeles', title: 'Design-Build General Contracting', imageSrc: '/images/gallery/kings-rd/stairs.jpg' },
  ];

  const reviews: Review[] = [
    { id: '1', name: 'M. Peterson', platform: 'Google', rating: 5, text: 'Red Stag handled our kitchen remodel with absolute precision. Their design-build team caught structural issues early and addressed them without delaying the timeline.' },
    { id: '2', name: 'S. Reynolds', platform: 'Yelp', rating: 5, text: 'We hired them for a 800 sq ft ADU in Sherman Oaks. They navigated the city permitting process entirely on their own, which was a huge relief.' },
    { id: '3', name: 'D. Choy', platform: 'Houzz', rating: 5, text: 'Exceptional attention to detail on our custom home build. Israel and Anthony were always available for site walks.' },
    { id: '4', name: 'J. Larson', platform: 'Google', rating: 5, text: 'They rebuilt our master suite and bathroom. The craftsmanship on the tilework and custom vanity is stunning.' },
    { id: '5', name: 'A. Davies', platform: 'Yelp', rating: 5, text: 'Professional, clean job site, and no surprise invoices. Red Stag stuck perfectly to their original estimate.' }
  ];

  const cities = [
    { name: 'Beverly Hills', slug: '/general-contractor-beverly-hills' },
    { name: 'Bel Air', slug: '/general-contractor-bel-air' },
    { name: 'Hidden Hills', slug: '/general-contractor-hidden-hills' },
    { name: 'Pacific Palisades', slug: '/general-contractor-pacific-palisades' },
    { name: 'Malibu', slug: '/general-contractor-malibu' },
    { name: 'Brentwood', slug: '/general-contractor-brentwood-la' },
    { name: 'Manhattan Beach', slug: '/general-contractor-manhattan-beach' },
    { name: 'Santa Monica', slug: '/general-contractor-santa-monica' },
    { name: 'West Hollywood', slug: '/general-contractor-west-hollywood' },
    { name: 'Silver Lake', slug: '/general-contractor-silver-lake' },
    { name: 'Studio City', slug: '/general-contractor-studio-city' },
    { name: 'Sherman Oaks', slug: '/general-contractor-sherman-oaks' },
    { name: 'Encino', slug: '/general-contractor-encino' },
    { name: 'Calabasas', slug: '/general-contractor-calabasas' },
    { name: 'Tarzana', slug: '/general-contractor-tarzana' },
    { name: 'Woodland Hills', slug: '/general-contractor-woodland-hills' },
    { name: 'Burbank', slug: '/general-contractor-burbank' },
    { name: 'Glendale', slug: '/general-contractor-glendale' },
    { name: 'Pasadena', slug: '/general-contractor-pasadena' },
    { name: 'Universal City', slug: '/general-contractor-universal-city' },
    { name: 'Granada Hills', slug: '/general-contractor-granada-hills' },
    { name: 'Northridge', slug: '/general-contractor-northridge' },
    { name: 'San Fernando', slug: '/general-contractor-san-fernando' }
  ];
  const half = Math.ceil(cities.length / 2);
  const leftCities = cities.slice(0, half);
  const rightCities = cities.slice(half);
  const homepageFaqs = [
    {
      question: 'How long does a typical remodel or build take?',
      answer:
        'Timelines vary by scope. A kitchen or bathroom remodel typically takes 6–10 weeks. ADUs and home additions range from 3–5 months. Custom home builds run 8–14 months depending on complexity. We provide a detailed project schedule during your consultation.',
    },
    {
      question: 'Do you handle permits and city approvals?',
      answer:
        'Yes. We manage the entire permitting process including city plan checks, HOA submissions, and historic preservation board approvals. Our team has permitted over 100 projects across Los Angeles.',
    },
    {
      question: 'Do I need to hire an architect before contacting you?',
      answer:
        'No. As a design-build firm, we have licensed architects and structural engineers in-house. We handle design, engineering, and construction under one roof so you do not need to coordinate separate teams.',
    },
    {
      question: 'What does your estimate process look like?',
      answer:
        'We start with a free on-site consultation where we walk the property, discuss your vision, and assess structural requirements. Within one week you receive a detailed written estimate with line-item pricing. No vague ranges or hidden fees.',
    },
    {
      question: 'What areas of Los Angeles do you serve?',
      answer:
        'We serve all of Greater Los Angeles and the San Fernando Valley including Beverly Hills, Bel Air, Pacific Palisades, Malibu, Brentwood, Studio City, Sherman Oaks, Encino, Calabasas, and surrounding neighborhoods.',
    },
  ];
  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'GeneralContractor'],
    name: 'Red Stag Construction',
    url: 'https://redstagcc.com',
    telephone: '(323) 922-4235',
    email: 'support@redstagcc.com',
    slogan: 'Designed here. Built right. Delivered on time.',
    foundingDate: '2011',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '3211 Cahuenga Boulevard West, STE 207',
      addressLocality: 'Los Angeles',
      addressRegion: 'CA',
      postalCode: '90068',
      addressCountry: 'US',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: 5.0,
      reviewCount: 10,
      bestRating: 5,
      worstRating: 1,
    },
    license: {
      value: 'https://www.cslb.ca.gov',
      identifier: '964664',
    },
    priceRange: '$$$',
    currenciesAccepted: 'USD',
    paymentAccepted: 'Cash Check Credit Card',
    sameAs: [
      "https://www.google.com/maps?cid=1546060090964512284",
      "https://maps.google.com/?cid=1546060090964512284",
      "https://www.n49.com/biz/7500616/red-stag-construction-ca-los-angeles-3211-cahuenga-boulevard-west-ste-207/",
      "https://www.cslb.ca.gov/OnlineServices/CheckLicenseII/LicenseDetail.aspx?LicNum=964664",
      "https://www.instagram.com/redstagcc/",
      "https://www.facebook.com/Redstagconstructioncompany/",
      "https://www.yelp.com/biz/red-stag-construction-los-angeles",
      "https://www.bing.com/maps?q=Red+Stag+Construction+3211+Cahuenga+Boulevard+West+STE+207+Los+Angeles+CA+90068",
      "https://maps.apple.com/?q=Red+Stag+Construction&address=3211+Cahuenga+Boulevard+West+STE+207,Los+Angeles,CA,90068",
      "https://ezlocal.com/ca/los-angeles/construction-company/0919910435",
      "https://www.brownbook.net/business/56047926/red-stag-construction",
      "https://www.hotfrog.com/company/AaGDIPelccKFyX514Nbb4g",
      "https://www.merchantcircle.com/red-stag-construction-los-angeles-ca",
      "https://www.n49.com/biz/7503295/red-stag-construction-ca-los-angeles-3211-cahuenga-boulevard-west-ste-207/",
      "https://www.n49.com/biz/7503296/red-stag-construction-ca-los-angeles-3211-cahuenga-boulevard-west-ste-207/",
      "https://www.n49.com/biz/7503297/red-stag-construction-ca-los-angeles-3211-cahuenga-boulevard-west-ste-207/",
      "https://www.n49.com/biz/7503298/red-stag-construction-ca-los-angeles-3211-cahuenga-boulevard-west-ste-207/",
      "https://www.n49.com/biz/7503300/red-stag-construction-ca-los-angeles-3211-cahuenga-boulevard-west-ste-207/",
      "https://www.brownbook.net/business/56047937/red-stag-construction",
      "https://www.brownbook.net/business/56047938/red-stag-construction",
      "https://www.brownbook.net/business/56047939/red-stag-construction",
      "https://www.brownbook.net/business/56047940/red-stag-construction",
      "https://www.brownbook.net/business/56047941/red-stag-construction",
      "https://sites.google.com/view/redstagconstruction",
      "https://www.google.com/maps/d/viewer?mid=18lPjlEm8LCfL_2ch7dwmyozR_Ss1_Pc",
      "https://docs.google.com/drawings/d/e/2PACX-1vQ-Eu72h6m9X_On_sIcTiBeKAHrGBALlBA_Lxh4k-9UST9YPoYdzxTcGYGYhQN7kAAUTCvRXsKOH7BG/pub?w=960&h=720",
      "https://docs.google.com/document/d/1Q8u0r1r7No6TgV0HGDm__ojaJ5PS6hiN7RODWOJpJYc/edit",
      "https://docs.google.com/spreadsheets/d/1C1e59DWqii-0HobgkMCFsIn8T7Cab38iSfz0Ht5tiCk/edit",
      "https://docs.google.com/presentation/d/1YGWEto53ioqohVEHxfIrvF6i8IBkx7_Qi5WNaqi_64U/edit",
      "https://drive.google.com/drive/folders/18w5beRJefi2z0Gcxbahn9tis-thfj2Rz"
],
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'Contractor License',
      name: 'CSLB License 964664',
      awardedBy: {
        '@type': 'Organization',
        name: 'California State License Board',
      },
    },
    numberOfEmployees: {
      '@type': 'QuantitativeValue',
      value: 10,
    },
  };
  const heroImageSchema = {
    '@context': 'https://schema.org',
    '@type': 'ImageObject',
    url: 'https://redstagcc.com/images/projects/trousdale-after.jpg',
    width: 1920,
    height: 1080,
    name: 'Sunset Plaza Drive whole home renovation by Red Stag Construction, Los Angeles',
    description:
      'Rear elevation, lawn and pool of a whole home renovation on Sunset Plaza Drive in Los Angeles, built by Red Stag Construction.',
    author: {
      '@type': 'Organization',
      name: 'Red Stag Construction',
    },
  };

  return (
    <div className="w-full relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(heroImageSchema) }}
      />
      {/* SECTION 1 */}
      <ParallaxHero 
        imageSrc="/images/projects/trousdale-after.jpg"
        imageAlt="Rear of a white two-story house with a lawn, hedges and a swimming pool"
        h1Text="Luxury Home Builder and General Contractor in Los Angeles, CA"
        h2Text="Custom homes, estate renovations, architectural restoration and ground up development, designed, permitted and built by one licensed construction company."
        ctaText="Get a Free Estimate"
        ctaHref="/contact"
        phoneNumber="(323) 922-4235"
      />

      {/* AS FEATURED IN — Architectural Digest */}
      <AsSeenIn theme="light" />

      {/* SECTION 2 */}
      <TrustBar />

      {/* SECTION 3 */}
      <ServicesGrid services={services} className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" />

      {/* SECTION 4 */}
      <SplitBreak />

      {/* SECTION 5 */}
      <WhyRedStag />

      {/* SECTION 6 */}
      <FeaturedProjects />

      {/* SECTION 7 */}
      <ReviewCarousel reviews={reviews} />

      {/* SECTION 8 */}
      <SplitBreakCTA />

      {/* SECTION 9 */}
      <TeamSection />

      {/* SECTION 10 */}
      <ProcessSection />

      
      <p className="w-full border-b border-gray-200 bg-warm-grey px-6 pb-8 text-center text-base md:px-12">
        <Link href="/pricing" className="font-semibold text-[#111] underline decoration-accent-red underline-offset-4 transition-colors hover:text-accent-red">
          2026 Los Angeles Construction &amp; Remodeling Cost Benchmarks
        </Link>
      </p>

      {/* SECTION 11 */}
      <section className="w-full border-y border-white/10 bg-navy-deep px-6 py-24 md:px-12 md:py-28">
        <div className="mx-auto max-w-5xl">
          <div className="text-center">
            <h2 className="font-serif text-4xl font-bold text-white md:text-5xl">
              Frequently Asked Questions
            </h2>
            <div className="mx-auto mt-5 h-1.5 w-24 bg-accent-red shadow-md" />
          </div>

          <div className="mt-14">
            <FAQAccordion
              darkMode
              showSearch={false}
              categories={[
                {
                  categoryTitle: 'General Questions',
                  questions: homepageFaqs,
                },
              ]}
            />
          </div>
        </div>
      </section>

      {/* SECTION 12 */}
      <section className="w-full bg-white py-24 md:py-32 px-6 md:px-12 border-y border-gray-200">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/3 flex flex-col justify-center">
            <h2 className="text-3xl md:text-4xl font-serif text-[#111] font-bold leading-tight mb-8">Serving Greater Los Angeles and The San Fernando Valley</h2>
            <div className="w-16 h-1.5 bg-accent-red mb-10 shadow-md"></div>
            
            <div className="grid grid-cols-2 gap-x-8 gap-y-4">
              <ul className="space-y-3">
                {leftCities.map((city) => (
                  <li key={city.slug} className="text-gray-600 font-bold uppercase tracking-wider text-[10px] sm:text-xs">
                    <span className="text-accent-red mr-2 font-black">•</span>
                    <a href={city.slug} className="transition-colors hover:text-accent-red">
                      {city.name}
                    </a>
                  </li>
                ))}
              </ul>
              <ul className="space-y-3">
                {rightCities.map((city) => (
                  <li key={city.slug} className="text-gray-600 font-bold uppercase tracking-wider text-[10px] sm:text-xs">
                    <span className="text-accent-red mr-2 font-black">•</span>
                    <a href={city.slug} className="transition-colors hover:text-accent-red">
                      {city.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="lg:w-2/3 h-[500px] border-[6px] border-white shadow-2xl rounded-sm overflow-hidden bg-navy-deep">
            <ServiceAreaMap />
          </div>
        </div>
      </section>

    </div>
  );
}
