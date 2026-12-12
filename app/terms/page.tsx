import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms and Conditions | Minds We Honour",
  description:
    "The simple terms for taking part in a Minds We Honour conversation, suggesting a guest, and using this website.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <LegalPage
      label="Terms"
      title="Terms and Conditions"
      intro="These terms explain how Minds We Honour works, what guests can expect, and what is expected in return. They are written in plain language and are meant to keep every conversation relaxed, respectful, and clear."
      sections={[
        {
          heading: "About the series",
          paragraphs: [
            "Minds We Honour is a small series of relaxed one-to-one video conversations with founders, business owners, and interesting people. It is hosted by Md Shah Jalal in Dhaka, Bangladesh. Conversations usually last about 25 minutes and take place on Google Meet.",
            "The purpose of the series is to learn from people building meaningful work and to share their stories and lessons with others. It is a genuine conversation series, not a paid placement service.",
          ],
        },
        {
          heading: "Free participation",
          paragraphs: [
            "Taking part is completely free. There are no fees and no hidden charges for guests, and suggesting a guest is also free. No payment is made to guests for taking part, and no payment is asked from them.",
          ],
        },
        {
          heading: "Suggesting a guest",
          paragraphs: [
            "Anyone may suggest a guest by email or WhatsApp. A name and a short note are enough. Suggesting a guest does not guarantee that the person will be invited, and the host may not be able to reply to every suggestion.",
            "Please only suggest people you genuinely believe would enjoy the conversation, and avoid sharing private contact details of another person without their knowledge.",
          ],
        },
        {
          heading: "Before the conversation",
          bullets: [
            "Questions are shared with the guest in advance. There are no surprise questions.",
            "The date, time, and time zones are agreed clearly before the call.",
            "Recording, publication channels, and clip approval are discussed and agreed before recording begins.",
            "Either side may ask to reschedule if something important comes up. A short message as early as possible is appreciated.",
          ],
        },
        {
          heading: "Guest responsibilities",
          bullets: [
            "Join from a reasonably quiet place with a stable internet connection where possible.",
            "Share honestly from your own experience, and avoid making claims you cannot support.",
            "Treat the conversation with respect. Hate speech, harassment, and deliberately misleading statements are not welcome.",
            "Only share material, stories, or images that you have the right to share.",
          ],
          paragraphs: [
            "A guest may skip any question, take a break, or stop the conversation at any time, without needing to give a reason.",
          ],
        },
        {
          heading: "Recording and clip approval",
          paragraphs: [
            "A conversation may be recorded only when this has been discussed and agreed with the guest beforehand. The guest can ask for a full copy of the original recording for their own use.",
            "Short edited clips are published only with the guest's permission. When agreed, the guest reviews and approves edited clips before anything is published. Approved clips may be shared on LinkedIn, Instagram, YouTube, and Facebook, and may be mentioned on this website.",
            "Publication is not guaranteed. A conversation may not lead to published clips, for example if the recording quality is poor or the conversation does not fit the series. This decision will be communicated kindly and honestly.",
          ],
        },
        {
          heading: "Ownership and use of clips",
          paragraphs: [
            "The guest keeps ownership of their own words, story, and any material they provide. By approving a clip, the guest gives Minds We Honour permission to publish and share that approved clip on the agreed channels, including reasonable editing for length, captions, and format.",
            "The guest is welcome to share published clips and their copy of the original recording for their own purposes. The Minds We Honour name and logo remain the property of the host and should not be used in a way that suggests endorsement of a product or service.",
          ],
        },
        {
          heading: "Respectful conduct",
          paragraphs: [
            "Everyone involved is expected to communicate respectfully, before, during, and after the conversation. The host may decline, pause, or end a conversation or correspondence that becomes abusive, discriminatory, or unsafe.",
          ],
        },
        {
          heading: "This website and external links",
          paragraphs: [
            "The content of this website is provided for general information about the series. Reasonable care is taken to keep it accurate, but details such as dates and guest information may change.",
            "This website links to external services such as email, WhatsApp, LinkedIn, Instagram, YouTube, and Facebook. Those services are run by their own providers under their own terms, and Minds We Honour is not responsible for their content or availability.",
          ],
        },
        {
          heading: "Changes to these terms",
          paragraphs: [
            "These terms may be updated as the series grows. The date at the top of this page shows when they were last updated. Changes will not remove approval rights already agreed with a guest for a recorded conversation.",
          ],
        },
      ]}
    />
  );
}
