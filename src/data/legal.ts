import type { TL, TText } from "@/lib/i18n";
import { t, tf } from "@/lib/i18n";

export const owner = "Shihab Mahamud";
export const ownerUrl = "https://developershihab.com";

export const repoUrl = "https://github.com/mt-shihab26/salah-guide";
const issuesUrl = `${repoUrl}/issues`;
const licenseUrl = `${repoUrl}/blob/main/LICENSE`;
export const legalUpdated = "2026-12-31";

type TLegalLink = { label: TText; href: string };

type TLegalSection = {
    id: string;
    title: TL;
    body: TL[];
    list?: TL[];
    links?: TLegalLink[];
};

type TLegalPage = {
    id: "about" | "privacy" | "terms" | "disclaimer" | "copyright" | "contact";
    label: TL;
    footerLabel?: TL;
    desc: TL;
    href: string;
    sections: TLegalSection[];
};

const contact = (body: TL): TLegalSection => ({
    id: "contact",
    title: t("Contact"),
    body: [body, t("Issues on GitHub are public, so don't include private information.")],
    links: [
        {
            label: t("Open an issue on GitHub"),
            href: issuesUrl,
        },
        { label: t("Developer's website"), href: ownerUrl },
    ],
});

export const legalPages: TLegalPage[] = [
    {
        id: "about",
        label: t("About Salah Guide"),
        desc: t("What Salah Guide is, what you can do with it and who makes it."),
        href: "/about",
        sections: [
            {
                id: "what",
                title: t("What it is"),
                body: [
                    t(
                        "Salah Guide helps you learn to pray, one step at a time. Every recitation is in Arabic, with audio, and with pronunciation and meaning in Bangla and English.",
                    ),
                ],
            },
            {
                id: "features",
                title: t("What you can do with it"),
                body: [],
                list: [
                    t("Learn each step of Salah and short Surahs"),
                    t("Listen to the audio of every recitation, slow it down or repeat it"),
                    t("Follow a whole prayer step by step, alone or behind an imam"),
                    t("Mark what you have memorized and review it before you forget"),
                    t("See prayer times and the Qibla for where you are"),
                    t("Read it without internet after your first visit"),
                ],
            },
            {
                id: "madhhab",
                title: t("The method it follows"),
                body: [
                    t(
                        "Follows the commonly practised Sunni Hanafi method in Bangladesh. Some practices may vary between madhhabs.",
                    ),
                ],
            },
            {
                id: "review",
                title: t("How the content was checked"),
                body: [
                    t(
                        "The Quran and Hadith references were checked against quran.com and an open hadith dataset. A qualified scholar has not yet reviewed the notes on where scholars differ, or whether each hadith fits the Hanafi ruling.",
                    ),
                ],
            },
            {
                id: "free",
                title: t("Free for everyone"),
                body: [
                    t(
                        "Salah Guide has no accounts, ads or analytics, and it doesn't sell your data. Your settings and progress stay in your browser.",
                    ),
                    t("Salah Guide is in the public domain. Anyone may use it freely."),
                ],
                links: [{ label: t("Source code on GitHub"), href: repoUrl }],
            },
            {
                id: "owner",
                title: t("Who makes Salah Guide"),
                body: [
                    tf("Salah Guide is made by {owner}. You can find out more on their website.", {
                        owner,
                    }),
                ],
                links: [{ label: t("Developer's website"), href: ownerUrl }],
            },
        ],
    },
    {
        id: "privacy",
        label: t("Privacy Policy"),
        desc: t("What Salah Guide saves on your device, and what is sent to other services."),
        href: "/privacy",
        sections: [
            {
                id: "summary",
                title: t("In short"),
                body: [
                    t(
                        "Salah Guide has no accounts, ads or analytics, and it doesn't sell your data. Your settings and progress stay in your browser.",
                    ),
                ],
            },
            {
                id: "storage",
                title: t("Cookies and data saved on your device"),
                body: [
                    t(
                        "Salah Guide doesn't set cookies. It uses your browser's local storage to remember:",
                    ),
                ],
                list: [
                    t("Your language, theme, display and posture settings"),
                    t("What you have memorized and when to review it"),
                    t("Practice mode"),
                    t("Audio speed and repeat"),
                    t("Your last location and its place name, if you use prayer times"),
                ],
            },
            {
                id: "offline",
                title: t("Offline copy"),
                body: [
                    t(
                        "Your browser also saves a copy of the pages, so the site works without internet.",
                    ),
                ],
            },
            {
                id: "location",
                title: t("Your location"),
                body: [
                    t(
                        "The prayer times page asks for your location only when you tap the location button. Prayer times and the Qibla are calculated on your device, and your exact location is saved only there.",
                    ),
                    t(
                        "To find the place name, your browser sends coordinates rounded to about 1 km to BigDataCloud. Like any website you connect to, BigDataCloud also sees your IP address.",
                    ),
                    t(
                        "If you turn on the compass, your device's direction is used on the page and is not saved or sent.",
                    ),
                ],
                links: [
                    {
                        label: t("BigDataCloud privacy policy"),
                        href: "https://www.bigdatacloud.com/privacy-and-cookie-policy",
                    },
                ],
            },
            {
                id: "hosting",
                title: t("Hosting"),
                body: [
                    t(
                        "The site is hosted on Cloudflare. To deliver and protect the site, Cloudflare processes technical data such as your IP address and browser type.",
                    ),
                ],
                links: [
                    {
                        label: t("Cloudflare privacy policy"),
                        href: "https://www.cloudflare.com/privacypolicy/",
                    },
                ],
            },
            {
                id: "delete",
                title: t("Deleting your data"),
                body: [
                    t(
                        "Clear this site's data in your browser settings to delete everything saved on your device, including your memorization progress. You can also turn off location access there.",
                    ),
                ],
            },
            {
                id: "changes",
                title: t("Changes to this policy"),
                body: [
                    t(
                        "If this policy changes, the new version and its date will be shown on this page.",
                    ),
                ],
            },
            contact(t("Do you have a question about privacy? Get in touch on GitHub.")),
        ],
    },
    {
        id: "terms",
        label: t("Terms of Use"),
        desc: t("The terms for using Salah Guide."),
        href: "/terms",
        sections: [
            {
                id: "agreement",
                title: t("Using the site"),
                body: [
                    t(
                        "By using Salah Guide, you agree to these terms. If you don't agree, please don't use the site.",
                    ),
                    t("Salah Guide is free to use, and you don't need an account."),
                ],
            },
            {
                id: "allowed",
                title: t("What you may do"),
                body: [
                    t(
                        "You may read, copy, change, print and share the guide for any purpose. The Public Domain page explains more.",
                    ),
                ],
            },
            {
                id: "not-allowed",
                title: t("What you may not do"),
                body: [t("Please don't:")],
                list: [
                    t("Disrupt the site or try to break its security"),
                    t("Use the site for anything unlawful"),
                ],
            },
            {
                id: "warranty",
                title: t("No guarantee"),
                body: [
                    t(
                        "The site is provided as it is. We try to keep it correct and available, but we can't promise that it will always be free of mistakes or interruptions. Please also read the Disclaimer.",
                    ),
                ],
            },
            {
                id: "liability",
                title: t("Liability"),
                body: [
                    t(
                        "As far as the law allows, Salah Guide and its owner are not liable for any loss that comes from using the site or being unable to use it.",
                    ),
                ],
            },
            {
                id: "third-party",
                title: t("Other websites"),
                body: [
                    t(
                        "The site links to other websites, such as quran.com and sunnah.com. They have their own terms, and we don't control their content.",
                    ),
                ],
            },
            {
                id: "changes",
                title: t("Changes to these terms"),
                body: [
                    t(
                        "These terms may change. The new version and its date will be shown on this page, and it applies from that date.",
                    ),
                ],
            },
            contact(t("Do you have a question about these terms? Get in touch on GitHub.")),
        ],
    },
    {
        id: "disclaimer",
        label: t("Disclaimer"),
        desc: t("What to keep in mind when you learn from Salah Guide."),
        href: "/disclaimer",
        sections: [
            {
                id: "religious",
                title: t("Not a religious ruling"),
                body: [
                    t(
                        "Salah Guide is a learning aid. It is not a fatwa and doesn't replace a qualified scholar or teacher. For questions about your own situation, ask a scholar you trust.",
                    ),
                ],
            },
            {
                id: "madhhab",
                title: t("The method it follows"),
                body: [
                    t(
                        "Follows the commonly practised Sunni Hanafi method in Bangladesh. Some practices may vary between madhhabs.",
                    ),
                ],
            },
            {
                id: "review",
                title: t("How the content was checked"),
                body: [
                    t(
                        "The Quran and Hadith references were checked against quran.com and an open hadith dataset. A qualified scholar has not yet reviewed the notes on where scholars differ, or whether each hadith fits the Hanafi ruling.",
                    ),
                ],
            },
            {
                id: "pronunciation",
                title: t("Pronunciation and meaning"),
                body: [
                    t(
                        "Bangla and English transliteration cannot perfectly represent every Arabic sound. Use it as a memorization aid, but learn the correct Arabic pronunciation from a qualified Quran teacher or reliable recitation.",
                    ),
                    t(
                        "The Bangla and English meanings help you understand the recitations. They don't replace the Arabic text or a full tafsir.",
                    ),
                ],
            },
            {
                id: "times",
                title: t("Prayer times & Qibla"),
                body: [
                    t(
                        "Prayer times are calculated with the Karachi method and Hanafi Asr. They can differ from your local mosque's timetable by a few minutes or more, so follow your mosque if they differ.",
                    ),
                    t(
                        "The Qibla direction depends on your device's location and compass. Metal, magnets and phone cases can make the compass wrong.",
                    ),
                ],
            },
            contact(t("Did you find a mistake? Please report it on GitHub so it can be fixed.")),
        ],
    },
    {
        id: "copyright",
        label: t("Public Domain"),
        footerLabel: t("Copyright"),
        desc: t("Salah Guide is in the public domain. Anyone may use it freely."),
        href: "/copyright",
        sections: [
            {
                id: "ours",
                title: t("No copyright"),
                body: [
                    t(
                        "Salah Guide is dedicated to the public domain under CC0 1.0. As far as the law allows, its owner gives up all copyright in its design, code, illustrations and original writing.",
                    ),
                ],
                links: [
                    {
                        label: t("CC0 1.0 Public Domain Dedication"),
                        href: "https://creativecommons.org/publicdomain/zero/1.0/",
                    },
                    { label: t("LICENSE file on GitHub"), href: licenseUrl },
                ],
            },
            {
                id: "sacred",
                title: t("Quran and Hadith"),
                body: [
                    t(
                        "We claim no copyright over the Arabic text of the Quran, the Hadith or the duas.",
                    ),
                ],
            },
            {
                id: "use",
                title: t("What you may do"),
                body: [
                    t(
                        "You may copy, change, print, share, republish or sell any of it, for any purpose. You don't need to ask for permission or name Salah Guide as the source.",
                    ),
                    t(
                        "When you share the recitations, please keep the text and meanings correct. This is a request, not a condition.",
                    ),
                ],
            },
            {
                id: "fonts",
                title: t("Fonts"),
                body: [
                    t(
                        "The Inter, Noto Sans Bengali and Amiri fonts are not part of this dedication. They belong to their own authors and are used under the SIL Open Font License 1.1.",
                    ),
                ],
                links: [
                    {
                        label: t("SIL Open Font License"),
                        href: "https://openfontlicense.org/",
                    },
                ],
            },
            {
                id: "audio",
                title: t("Audio"),
                body: [
                    t(
                        "The audio recordings are not part of this dedication. They belong to their reciters and publishers. The Quran is recited by Mahmoud Khalil Al-Husary (EveryAyah). The duas come from Masnun Dua, Hisn al-Muslim and Small Khadem.",
                    ),
                ],
                links: [
                    { label: "EveryAyah", href: "https://everyayah.com/" },
                    { label: "Masnun Dua", href: "https://github.com/islamicapi/masnun-dua" },
                    { label: "Hisn al-Muslim", href: "https://www.hisnmuslim.com/" },
                    {
                        label: "Small Khadem",
                        href: "https://archive.org/details/DuaQunootWww.smallkhadem.com",
                    },
                ],
            },
            contact(
                t(
                    "If you believe something here uses your work without permission, get in touch on GitHub. Say which page and which content you mean.",
                ),
            ),
        ],
    },
    {
        id: "contact",
        label: t("Contact"),
        desc: t("How to report a mistake, ask a question or suggest an improvement."),
        href: "/contact",
        sections: [
            {
                id: "github",
                title: t("Mistakes, questions and ideas"),
                body: [
                    t(
                        "Open an issue on GitHub. If you found a mistake, say which page and step it is on, and give a reference for the correction if you can.",
                    ),
                    t("Issues on GitHub are public, so don't include private information."),
                ],
                links: [{ label: t("Open an issue on GitHub"), href: issuesUrl }],
            },
            {
                id: "owner",
                title: t("Who makes Salah Guide"),
                body: [
                    tf("Salah Guide is made by {owner}. You can find out more on their website.", {
                        owner,
                    }),
                ],
                links: [{ label: t("Developer's website"), href: ownerUrl }],
            },
            {
                id: "rulings",
                title: t("Religious questions"),
                body: [
                    t("We can't give religious rulings. Please ask a qualified scholar you trust."),
                ],
            },
        ],
    },
];
