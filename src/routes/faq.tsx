import { createFileRoute } from "@tanstack/react-router";
import { absUrl, DEFAULT_OG_IMAGE } from "@/lib/seo";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FinalCta } from "@/components/site/FinalCta";

const FAQ = [
  {
    q: "Do you provide a warranty on appliance repairs?",
    a: "Yes. AjaxTec Appliance Repair provides a 6-month warranty on parts and labor and a 1-year warranty on sealed system repairs. Certain electronic components may carry a 90-day warranty. Warranty coverage depends on the type of repair performed.",
  },
  {
    q: "Does AjaxTec Appliance Repair repair refrigerators and freezers?",
    a: "Yes. We specialize in Sub-Zero, Viking, Thermador, and other premium refrigerator and freezer repairs, including built-in refrigerators, undercounter refrigerators, wine coolers, and ice makers. Our services include compressor replacement, sealed system repairs, refrigerant leak detection, temperature control repairs, and electronic control board replacement.",
  },
  {
    q: "How much is the service call and diagnostic fee?",
    a: "Our service call and diagnostic fee is $95. If you proceed with the recommended repair, the $95 diagnostic fee will be applied toward the total repair cost. We provide an upfront repair estimate before beginning any work.",
  },
  {
    q: "What areas does AjaxTec Appliance Repair serve?",
    a: "AjaxTec Appliance Repair serves the Greater Philadelphia area, including Bucks, Montgomery, Delaware, Chester, and Philadelphia counties in Pennsylvania, as well as Mercer, Hunterdon, Burlington, Camden, and Gloucester counties in New Jersey. We provide professional luxury appliance repair in Newtown, Yardley, New Hope, Villanova, Wayne, Malvern, Princeton, Lambertville, Cherry Hill, Woodbury, and surrounding communities. Call (267) 447-8580 to confirm service availability in your ZIP code.",
  },
  {
    q: "What types of appliances does AjaxTec Appliance Repair repair?",
    a: "AjaxTec Appliance Repair provides professional repair services for built-in refrigerators, freezers, wine coolers, ice makers, professional ranges, gas and electric stoves, wall ovens, double ovens, cooktops, range hoods, warming drawers, outdoor BBQ grills, washing machines, and dryers. We specialize in luxury and high-end residential appliances throughout Pennsylvania and New Jersey. Call (267) 447-8580 to schedule service.",
  },
  {
    q: "What appliance brands does AjaxTec Appliance Repair service?",
    a: "AjaxTec Appliance Repair specializes in Sub-Zero, Viking, Wolf, Thermador, GE Monogram, KitchenAid, Bosch, JennAir, Dacor, Bertazzoni, DCS, U-Line, and Marvel appliances. We provide professional diagnostics, maintenance, and repair services for luxury and high-end residential appliances throughout the Philadelphia metropolitan area and nearby New Jersey communities.",
  },
  {
    q: "Are there any brands you don't service?",
    a: "We don't service Samsung, LG or Liebherr refrigerators. We handle repairs and maintenance only — we do not install new appliances.",
  },
  {
    q: "Do you offer same-day service?",
    a: "Same-day service depends on technician availability that day.",
  },
  {
    q: "Do you use OEM parts?",
    a: "We use OEM or manufacturer-approved parts whenever available.",
  },
  {
    q: "Do you repair washing machines and dryers?",
    a: "Yes. We repair washers and dryers — front-load, top-load and stackable units — for every brand, including Samsung and LG.",
  },
  {
    q: "Do you install new appliances?",
    a: "No. We specialize in repair and maintenance only — we do not perform new appliance installations.",
  },
  {
    q: "Are you an authorized Sub-Zero, Viking or Wolf dealer?",
    a: "No. We are an independent service company specializing in the repair and maintenance of Sub-Zero, Viking and Wolf appliances. We are not the manufacturer, an authorized dealer, or a factory-affiliated service center for these brands.",
  },
  {
    q: "Do you service commercial appliances?",
    a: "We service residential appliances only, not commercial.",
  },
  {
    q: "What should I have ready when I schedule?",
    a: "Please have your appliance's model number, serial number and a brief description of the problem ready before scheduling.",
  },
];

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "FAQ | Appliance Repair Questions Answered | NJ & PA Service" },
      {
        name: "description",
        content:
          "Answers about diagnostic fees, same-day service, warranties, OEM parts, brands we service and coverage areas for premium residential appliance repair.",
      },
      { property: "og:title", content: "Frequently Asked Questions" },
      { property: "og:description", content: "Answers to common appliance-repair questions." },
      { property: "og:url", content: absUrl("/faq") },
      { property: "og:image", content: DEFAULT_OG_IMAGE },
    ],
    links: [{ rel: "canonical", href: absUrl("/faq") }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          name: "AjaxTec Appliance Repair FAQ",
          mainEntity: FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: FAQPage,
});

function FAQPage() {
  return (
    <div>
      <section className="border-b border-border">
        <div className="mx-auto max-w-4xl px-4 py-16 md:px-8 md:py-20">
          <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
            Frequently asked <span className="text-accent">questions</span>
          </h1>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Everything you may want to know before scheduling a repair.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16 md:px-8">
        <Accordion type="single" collapsible className="w-full">
          {FAQ.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
              <AccordionContent>{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <FinalCta />
    </div>
  );
}
