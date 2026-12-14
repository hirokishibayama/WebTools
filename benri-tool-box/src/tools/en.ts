import type { FaqItem, HowToStep, ToolDefinition, ToolSeo } from "@/tools/types";
import { getAllTools, getToolBySlug } from "@/tools/registry";

/** English copy for a tool page. Only tools listed here have an English page. */
type EnglishToolContent = {
  name: string;
  description: string;
  seo: ToolSeo;
  keywords: string[];
  howTo: HowToStep[];
  faqs: FaqItem[];
};

const EN_CONTENT: Record<string, EnglishToolContent> = {
  "text-counter": {
    name: "Character Counter",
    description:
      "Count characters, characters without spaces, lines and paragraphs as you type. Works with Japanese and English text.",
    keywords: ["character counter", "word count", "Japanese character count", "line count"],
    seo: {
      title: "Character Counter for Japanese and English Text (Free)",
      description:
        "Free online character counter. See characters, characters without spaces, lines and paragraphs in real time. Handles Japanese, English and emoji.",
      h1: "Character Counter",
    },
    howTo: [
      {
        title: "Type or paste your text",
        description: "Enter text in the box, or paste it from your clipboard.",
      },
      {
        title: "Read the counts",
        description:
          "Characters, characters without spaces, lines and paragraphs update as you type.",
      },
      {
        title: "Copy if you need to",
        description: "Use “Copy text” to copy what you typed.",
      },
    ],
    faqs: [
      {
        question: "Do spaces and line breaks count as characters?",
        answer:
          "“Characters” includes spaces and line breaks. “Without spaces” leaves out spaces, tabs and line breaks.",
      },
      {
        question: "How are Japanese characters and emoji counted?",
        answer:
          "Each Unicode code point counts as one character, so a kanji, a kana or most emoji count as one.",
      },
      {
        question: "Is my text sent to a server?",
        answer: "No. Everything runs in your browser and nothing you type leaves your device.",
      },
    ],
  },
  "zenkaku-hankaku": {
    name: "Full-width / Half-width Converter",
    description:
      "Convert Japanese full-width (zenkaku) and half-width (hankaku) letters, numbers, symbols and katakana.",
    keywords: ["zenkaku hankaku", "full-width to half-width", "half-width katakana", "Japanese forms"],
    seo: {
      title: "Full-width / Half-width (Zenkaku–Hankaku) Converter",
      description:
        "Free converter for Japanese full-width and half-width characters. Fix numbers, letters and katakana for Japanese forms and websites.",
      h1: "Full-width / Half-width Converter",
    },
    howTo: [
      {
        title: "Pick a conversion",
        description:
          "Choose full-width to half-width, the reverse, or convert only letters and numbers or only katakana.",
      },
      {
        title: "Enter your text",
        description: "Type or paste text on the left. The result appears on the right.",
      },
      {
        title: "Copy the result",
        description: "Use “Copy result” and paste it where you need it.",
      },
    ],
    faqs: [
      {
        question: "What are full-width and half-width characters?",
        answer:
          "Japanese text uses wide “full-width” forms such as ＡＢＣ１２３, and narrow “half-width” forms such as ABC123. Many Japanese forms ask for one or the other.",
      },
      {
        question: "When do I need this?",
        answer:
          "Japanese websites and paper forms often reject the wrong width for phone numbers, postal codes or names in katakana. Convert the text first and paste it in.",
      },
      {
        question: "Is my text sent to a server?",
        answer: "No. The conversion runs entirely in your browser.",
      },
    ],
  },
  "ai-proofread": {
    name: "Japanese → English AI Translator & Proofreader",
    description:
      "Translate Japanese into natural, business or formal English with AI, or proofread Japanese text. Notes are written in English.",
    keywords: ["Japanese to English", "AI translation", "Japanese proofreading", "business English"],
    seo: {
      title: "Japanese to English AI Translator & Japanese Proofreader (Free)",
      description:
        "Paste Japanese text and get natural, business and formal English versions, or have AI proofread your Japanese. Free daily limit, no sign-up.",
      h1: "Japanese → English AI Translator & Proofreader",
    },
    howTo: [
      {
        title: "Paste Japanese text",
        description: "Paste an email, a notice or any Japanese text into the box.",
      },
      {
        title: "Translate or proofread",
        description:
          "Press “Translate to English” for three English versions, or “Proofread Japanese” to polish Japanese you wrote.",
      },
      {
        title: "Pick a version and copy",
        description:
          "Switch between the tabs and copy the one that fits. The notes tab explains tricky phrases in English.",
      },
    ],
    faqs: [
      {
        question: "Is it free?",
        answer:
          "Yes. Each visitor can run it a limited number of times per hour and per day. The site is supported by ads.",
      },
      {
        question: "Can I use it for Japanese I wrote myself?",
        answer:
          "Yes. “Proofread Japanese” fixes typos and awkward wording and gives business and polite (keigo) versions, with notes in English.",
      },
      {
        question: "Is my text stored?",
        answer:
          "Your text is sent to the AI service only to create the result and is not saved on this site.",
      },
    ],
  },
  "pdf-compress": {
    name: "PDF Compressor",
    description: "Shrink PDF files in your browser. Nothing is uploaded.",
    keywords: ["compress pdf", "reduce pdf size", "pdf compressor", "private pdf"],
    seo: {
      title: "Compress PDF in Your Browser (Free, No Upload)",
      description:
        "Reduce PDF file size right in your browser. Your file never leaves your device. Free and no sign-up.",
      h1: "PDF Compressor",
    },
    howTo: [
      {
        title: "Choose a PDF",
        description: "Drag and drop a PDF, or click to pick one.",
      },
      {
        title: "Wait a moment",
        description: "The file is rebuilt in your browser and the new size is shown.",
      },
      {
        title: "Download",
        description: "Press “Download compressed PDF” to save it.",
      },
    ],
    faqs: [
      {
        question: "Is my PDF uploaded anywhere?",
        answer: "No. The PDF is processed only in your browser.",
      },
      {
        question: "Why did the size barely change?",
        answer:
          "This tool re-saves the PDF structure. PDFs that are mostly scanned images may shrink only a little.",
      },
      {
        question: "Can it open password-protected PDFs?",
        answer: "Encrypted PDFs may fail. Try a PDF without a password.",
      },
    ],
  },
  "image-compress": {
    name: "Image Compressor",
    description: "Compress PNG, JPEG and WebP images in your browser. Nothing is uploaded.",
    keywords: ["compress image", "reduce image size", "jpeg compressor", "png compressor"],
    seo: {
      title: "Compress Images in Your Browser (PNG, JPEG, WebP)",
      description:
        "Reduce image file size with a quality slider. PNG, JPEG and WebP supported. Your images never leave your device.",
      h1: "Image Compressor",
    },
    howTo: [
      {
        title: "Set the quality",
        description: "Lower quality makes a smaller file. 70% is a good place to start.",
      },
      {
        title: "Choose an image",
        description: "Drag and drop a PNG, JPEG or WebP image, or click to pick one.",
      },
      {
        title: "Check and download",
        description: "Compare the sizes, look at the preview, then download.",
      },
    ],
    faqs: [
      {
        question: "Are my images uploaded?",
        answer: "No. Compression happens in your browser.",
      },
      {
        question: "Which formats work?",
        answer: "PNG, JPEG and WebP. The output keeps the same format.",
      },
      {
        question: "Will large photos be resized?",
        answer: "Very large images are scaled so the longest side is at most 2560 pixels.",
      },
    ],
  },
};

function toEnglish(tool: ToolDefinition): ToolDefinition {
  const content = EN_CONTENT[tool.slug];
  return { ...tool, ...content };
}

export function hasEnglishVersion(slug: string): boolean {
  return slug in EN_CONTENT;
}

export function getEnglishTools(): ToolDefinition[] {
  return getAllTools()
    .filter((tool) => hasEnglishVersion(tool.slug))
    .map(toEnglish);
}

export function getEnglishToolBySlug(slug: string): ToolDefinition | undefined {
  if (!hasEnglishVersion(slug)) return undefined;
  const tool = getToolBySlug(slug);
  return tool ? toEnglish(tool) : undefined;
}

export function getEnglishSlugs(): string[] {
  return getEnglishTools().map((tool) => tool.slug);
}

export function getRelatedEnglishTools(slug: string, limit = 3): ToolDefinition[] {
  const tool = getToolBySlug(slug);
  if (!tool) return [];
  const related = tool.relatedSlugs
    .map((s) => getEnglishToolBySlug(s))
    .filter((t): t is ToolDefinition => Boolean(t));
  const others = getEnglishTools().filter(
    (t) => t.slug !== slug && !related.some((r) => r.slug === t.slug),
  );
  return [...related, ...others].slice(0, limit);
}
