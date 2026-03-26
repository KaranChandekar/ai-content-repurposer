import { z } from "zod";

export const TwitterThreadSchema = z.object({
  tweets: z.array(z.object({
    text: z.string().max(280),
    hasMedia: z.boolean().describe("Whether this tweet should have an image"),
  })),
  hookTweet: z.string().max(280).describe("The attention-grabbing first tweet"),
});

export const LinkedinPostSchema = z.object({
  text: z.string().max(3000),
  headline: z.string().max(150),
  hashtags: z.array(z.string()),
  callToAction: z.string(),
});

export const EmailNewsletterSchema = z.object({
  subject: z.string().max(60),
  preheader: z.string().max(100),
  sections: z.array(z.object({
    heading: z.string(),
    body: z.string(),
  })),
  callToAction: z.object({ text: z.string(), description: z.string() }),
});

export const SlideOutlineSchema = z.object({
  title: z.string(),
  slides: z.array(z.object({
    title: z.string(),
    bulletPoints: z.array(z.string()),
    speakerNotes: z.string(),
  })),
});

export const VideoScriptSchema = z.object({
  hook: z.string().describe("First 3 seconds to capture attention"),
  sections: z.array(z.object({
    timestamp: z.string(),
    narration: z.string(),
    visualDirection: z.string(),
  })),
  callToAction: z.string(),
  estimatedDuration: z.string(),
});

export const RepurposedContentSchema = z.object({
  twitterThread: TwitterThreadSchema.optional(),
  linkedinPost: LinkedinPostSchema.optional(),
  emailNewsletter: EmailNewsletterSchema.optional(),
  slideOutline: SlideOutlineSchema.optional(),
  videoScript: VideoScriptSchema.optional(),
});

export const BrandVoiceSchema = z.object({
  tone: z.enum(["professional", "casual", "witty", "authoritative", "friendly"]),
  audience: z.string().min(1),
  keywords: z.array(z.string()),
  avoidWords: z.array(z.string()),
  examples: z.array(z.string()),
});
