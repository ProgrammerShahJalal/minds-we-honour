import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy | Minds We Honour",
  description:
    "How Minds We Honour handles information shared when you contact the host, suggest a guest, or take part in a conversation.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      label="Privacy"
      title="Privacy Policy"
      intro="Minds We Honour is a small one-to-one conversation series hosted by Md Shah Jalal in Dhaka, Bangladesh. This page explains, in plain language, what information is collected, why it is used, and the choices you have."
      sections={[
        {
          heading: "Information you share with us",
          paragraphs: [
            "This website has no contact form, no account sign up, and no newsletter form. You only share information if you choose to contact the host by email or WhatsApp, for example to suggest a guest or to discuss taking part in a conversation.",
            "Depending on what you send, that may include your name, email address, phone or WhatsApp number, social profile links, and any details you include about yourself or about a guest you are suggesting. Please only share details about another person if you have a good reason to believe they would be comfortable with you passing their name along.",
          ],
        },
        {
          heading: "How your information is used",
          bullets: [
            "To reply to your message and continue the conversation you started.",
            "To consider a guest suggestion and, where appropriate, to contact the suggested guest.",
            "To arrange a conversation, share questions in advance, and agree on timing.",
            "To record the conversation and prepare short clips, only under the consent process described below.",
          ],
          paragraphs: [
            "Your information is not sold, rented, or used for advertising. It is not added to a marketing mailing list.",
          ],
        },
        {
          heading: "Recording and publication consent",
          paragraphs: [
            "Conversations usually take place on Google Meet and last about 25 minutes. Questions are shared in advance. A conversation may be recorded only when this has been discussed and agreed with the guest beforehand.",
            "The guest can ask for a full copy of the original recording for their own use. Short edited clips are published only with the guest's permission, and the guest can review and approve edited clips before publication when this has been agreed. Approved clips may be shared on LinkedIn, Instagram, YouTube, and Facebook.",
            "A guest may skip any question, take a break, or stop the conversation at any time. If a guest later asks for a published clip to be removed, the host will remove it from channels under his control as soon as reasonably possible. Copies already shared by other people or platforms may be outside his control.",
          ],
        },
        {
          heading: "Website hosting and technical information",
          paragraphs: [
            "This website is hosted on Vercel. Like most hosting providers, Vercel may process basic technical information needed to deliver and protect the site, such as IP address, browser type, device information, and request logs. This is handled under Vercel own privacy terms.",
            "This website does not use analytics tools, advertising trackers, or marketing cookies, and it does not embed third-party social feeds or video players. Links to email, WhatsApp, and social platforms take you to those services, where their own privacy policies apply.",
          ],
        },
        {
          heading: "Third-party services",
          bullets: [
            "Vercel, for website hosting.",
            "Google Meet, for the conversation call itself, when a conversation is arranged.",
            "Email and WhatsApp, when you choose to contact the host through them.",
            "LinkedIn, Instagram, YouTube, and Facebook, only when an approved clip is published there.",
          ],
          paragraphs: [
            "Each of these services processes information under its own privacy policy. We recommend reading the policy of any service you use to contact us or join a call.",
          ],
        },
        {
          heading: "How long information is kept",
          paragraphs: [
            "Messages and guest suggestion notes are kept only for as long as they are useful for arranging conversations and keeping a simple record of who has taken part. Recordings and approved clips are kept so that the guest copy can be provided and approved clips can remain published, unless the guest asks for removal.",
            "You may ask at any time for your contact details or messages to be deleted, and reasonable requests will be honoured.",
          ],
        },
        {
          heading: "Your choices and rights",
          bullets: [
            "Ask what information about you is held.",
            "Ask for incorrect information to be corrected.",
            "Ask for your contact details or messages to be deleted.",
            "Withdraw permission for a clip before it is published, or ask for a published clip to be removed from channels under the host control.",
          ],
          paragraphs: [
            "To make any of these requests, contact the host using the details below.",
          ],
        },
        {
          heading: "Children",
          paragraphs: [
            "Minds We Honour conversations are intended for adults. Guest suggestions and participation requests should come from adults, or with the clear involvement of a parent or guardian.",
          ],
        },
        {
          heading: "Changes to this policy",
          paragraphs: [
            "This policy may be updated as the series grows or as the website changes. The date at the top of this page shows when it was last updated. Important changes affecting guests who have already agreed to take part will be discussed with them directly.",
          ],
        },
      ]}
    />
  );
}
