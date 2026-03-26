export type ContentFormat = "twitterThread" | "linkedinPost" | "emailNewsletter" | "slideOutline" | "videoScript";

export type BrandTone = "professional" | "casual" | "witty" | "authoritative" | "friendly";

export interface BrandVoice {
  tone: BrandTone;
  audience: string;
  keywords: string[];
  avoidWords: string[];
  examples: string[];
}

export interface GenerationRequest {
  content: string;
  formats: ContentFormat[];
  brandVoice?: BrandVoice;
}

export interface TwitterThread {
  tweets: { text: string; hasMedia: boolean }[];
  hookTweet: string;
}

export interface LinkedinPost {
  text: string;
  headline: string;
  hashtags: string[];
  callToAction: string;
}

export interface EmailNewsletter {
  subject: string;
  preheader: string;
  sections: { heading: string; body: string }[];
  callToAction: { text: string; description: string };
}

export interface SlideOutline {
  title: string;
  slides: { title: string; bulletPoints: string[]; speakerNotes: string }[];
}

export interface VideoScript {
  hook: string;
  sections: { timestamp: string; narration: string; visualDirection: string }[];
  callToAction: string;
  estimatedDuration: string;
}

export interface RepurposedContent {
  twitterThread?: TwitterThread;
  linkedinPost?: LinkedinPost;
  emailNewsletter?: EmailNewsletter;
  slideOutline?: SlideOutline;
  videoScript?: VideoScript;
}

export interface UserPlan {
  name: "free" | "pro" | "team";
  generationsPerMonth: number;
  formatsPerGeneration: number;
}

export const PLAN_LIMITS: Record<string, UserPlan> = {
  free: { name: "free", generationsPerMonth: 10, formatsPerGeneration: 3 },
  pro: { name: "pro", generationsPerMonth: 100, formatsPerGeneration: 5 },
  team: { name: "team", generationsPerMonth: 500, formatsPerGeneration: 5 },
};
