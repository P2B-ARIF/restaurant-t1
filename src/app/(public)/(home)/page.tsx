import type { Metadata } from "next";
import { sanityFetch } from "@/sanity/lib/fetch";
import { urlFor } from "@/sanity/lib/image";
import { homePageQuery, restaurantInfoQuery } from "@/sanity/lib/queries";
import type { SHomePageData, SRestaurantInfo } from "@/types/sanity";
import { DUMMY_HOME_PAGE, DUMMY_INFO } from "@/constants/dummyData";

import AboutSnippet from "./_sections/AboutSnippet";
import ChefQuote from "./_sections/ChefQuote";
import ExperienceFeatures from "./_sections/ExperienceFeatures";
import FeaturedMenu from "./_sections/FeaturedMenu";
import GalleryPreview from "./_sections/GalleryPreview";
import Hero from "./_sections/Hero";
import ReservationCTA from "./_sections/ReservationCTA";
import Testimonials from "./_sections/Testimonials";
import HoursAndFindUs from "@/components/sections/HoursAndFindUs";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/button";
import { Facebook, Instagram } from "lucide-react";

export async function generateMetadata(): Promise<Metadata> {
  const data = await sanityFetch<SHomePageData>({
    query: homePageQuery,
    tags: ["homePage"],
  });
  return {
    title: data?.seo?.metaTitle ?? DUMMY_HOME_PAGE.seo?.metaTitle,
    description:
      data?.seo?.metaDescription ?? DUMMY_HOME_PAGE.seo?.metaDescription,
    openGraph: {
      images: data?.seo?.ogImage
        ? [{ url: urlFor(data.seo.ogImage).width(1200).height(630).url() }]
        : [],
    },
  };
}

export default async function Home() {
  const [sanityPage, sanityInfo] = await Promise.all([
    sanityFetch<SHomePageData>({ query: homePageQuery, tags: ["homePage"] }),
    sanityFetch<SRestaurantInfo>({
      query: restaurantInfoQuery,
      tags: ["restaurantInfo"],
    }),
  ]);

  // Merge Sanity data with Dummy fallbacks
  const page = sanityPage || DUMMY_HOME_PAGE;
  const info = sanityInfo || DUMMY_INFO;

  // console.log({ sanityPage, sanityInfo });

  return (
    <div className="bg-restaurant-bg min-h-screen relative overflow-hidden">
      {/* SECTION 1: HERO */}
      <Hero hero={page.hero} info={info} />

      {/* SECTION 2: MARQUEE STRIP */}
      <section className="bg-restaurant-surface border-y border-[rgba(201,168,76,0.12)] py-4 overflow-hidden flex whitespace-nowrap group">
        <div className="animate-marquee hover:paused flex gap-8 items-center font-display font-medium text-[#8A6F2E] text-lg tracking-luxury uppercase">
          {page.marqueeItems &&
            [...page.marqueeItems, ...page.marqueeItems].map((text, i) => (
              <span key={i} className="mx-4">
                {text}
              </span>
            ))}
        </div>
      </section>

      {/* SECTION 3: ABOUT SNIPPET */}
      <AboutSnippet data={page.aboutSnippet} />

      {/* SECTION 4: FEATURED MENU */}
      <FeaturedMenu data={page.featuredMenuSection} />

      {/* SECTION 5: EXPERIENCE FEATURES */}
      <ExperienceFeatures features={info.features} />

      {/* SECTION 6: CHEF'S QUOTE */}
      <ChefQuote data={info.chefQuote} />

      {/* SECTION 7: GALLERY PREVIEW */}
      <GalleryPreview data={page.galleryPreviewSection} />

      {/* SECTION 8: RESERVATION CTA BANNER */}
      <ReservationCTA data={page.reservationCta} phone={info.phone} />

      {/* SECTION 9: TESTIMONIALS */}
      <Testimonials data={page.testimonialsSection} />

      {/* SECTION 9.5: HOURS AND FIND US */}
      <HoursAndFindUs info={info} />

      {/* SECTION 10: INSTAGRAM STRIP */}
      {/* <section className="py-20 bg-restaurant-surface border-t border-restaurant-border/30">
        <div className="container mx-auto px-4 text-center">
          <AnimateOnScroll>
            <SectionLabel>Follow Our Journey</SectionLabel>
            {(() => {
              const insta = info.socialLinks?.find(
                (s) => s.platform.toLowerCase() === "instagram",
              );
              const handle =
                insta?.handle ||
                insta?.url.split("/").filter(Boolean).pop() ||
                "verdure.dhaka";
              return (
                <>
                  <div className="flex justify-center mb-6">
                    <a
                      href={insta?.url ?? `https://instagram.com/${handle}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gold hover:text-white transition-colors"
                    >
                      <Instagram className="w-12 h-12 stroke-[1.5]" />
                    </a>
                  </div>
                  <h3 className="font-display text-3xl text-white mb-4">
                    {handle.startsWith("@") ? handle : `@${handle}`}
                  </h3>
                  <p className="font-body text-restaurant-muted text-sm font-light mb-8 max-w-md mx-auto">
                    See our daily specials, exclusive behind the scenes, and
                    share your memorable moments.
                  </p>
                  <Button
                    asChild
                    variant="outline"
                    className="border-gold text-gold hover:bg-gold hover:text-black rounded-none h-12 px-8 font-body uppercase tracking-widest text-xs transition-colors"
                  >
                    <a
                      href={insta?.url ?? `https://instagram.com/${handle}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Follow on Instagram
                    </a>
                  </Button>
                </>
              );
            })()}
          </AnimateOnScroll>
        </div>
      </section> */}
      <section className="py-20 bg-restaurant-surface border-t border-restaurant-border/30">
        <div className="container mx-auto px-4 text-center">
          <AnimateOnScroll>
            <SectionLabel>Follow Our Journey</SectionLabel>
            {(() => {
              const insta = info.socialLinks?.find(
                (s) => s.platform.toLowerCase() === "instagram",
              );
              const fb = info.socialLinks?.find(
                (s) => s.platform.toLowerCase() === "facebook",
              );

              const primaryLink = insta || fb;

              if (!primaryLink) return null;

              const isInstagram =
                primaryLink.platform.toLowerCase() === "instagram";

              const handle =
                primaryLink.handle ||
                primaryLink.url.split("/").filter(Boolean).pop() ||
                (isInstagram ? "verdure.dhaka" : "VerdureDhaka");

              return (
                <>
                  <div className="flex justify-center mb-6">
                    <a
                      href={primaryLink.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gold hover:text-white transition-colors"
                    >
                      {isInstagram ? (
                        <Instagram className="w-12 h-12 stroke-[1.5]" />
                      ) : (
                        <Facebook className="w-12 h-12 stroke-[1.5]" />
                      )}
                    </a>
                  </div>

                  <h3 className="font-display text-3xl text-white mb-4">
                    {handle.startsWith("@") ? handle : `@${handle}`}
                  </h3>

                  <p className="font-body text-restaurant-muted text-sm font-light mb-8 max-w-md mx-auto">
                    {isInstagram
                      ? "See our daily specials and exclusive behind the scenes on Instagram."
                      : "Join our community and get the latest updates on Facebook."}
                  </p>

                  <Button
                    asChild
                    variant="outline"
                    className="border-gold text-gold hover:bg-gold hover:text-black rounded-none h-12 px-8 font-body uppercase tracking-widest text-xs transition-colors"
                  >
                    <a
                      href={primaryLink.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Follow on {isInstagram ? "Instagram" : "Facebook"}
                    </a>
                  </Button>
                </>
              );
            })()}
          </AnimateOnScroll>
        </div>
      </section>
    </div>
  );
}
