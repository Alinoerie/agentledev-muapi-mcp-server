export type CatalogModel = {
  id: string;
  tool: string;
  name: string;
  family: "image" | "video" | "audio" | "edit";
  tagline: string;
  cost: number;
  flagship: boolean;
};

export const CATALOG: CatalogModel[] = [
  {
    id: "flux-dev",
    tool: "muapi_image_generate",
    name: "FLUX.1 Dev",
    family: "image",
    tagline: "Open-source image model. Standaard voor fotorealisme.",
    cost: 1,
    flagship: true
  },
  {
    id: "midjourney",
    tool: "muapi_image_generate",
    name: "Midjourney",
    family: "image",
    tagline: "Artistieke stijl, sterke compositie.",
    cost: 4,
    flagship: true
  },
  {
    id: "gpt4o",
    tool: "muapi_image_generate",
    name: "GPT-4o Image",
    family: "image",
    tagline: "Sterk in tekst-in-beeld en instructiegetrouw.",
    cost: 3,
    flagship: true
  },
  {
    id: "kling-master",
    tool: "muapi_video_generate",
    name: "Kling Master",
    family: "video",
    tagline: "Cinematische video, sterke motion fidelity.",
    cost: 8,
    flagship: true
  },
  {
    id: "veo3",
    tool: "muapi_video_generate",
    name: "Veo 3",
    family: "video",
    tagline: "Google's vlaggenschip. Natuurlijke beweging, audio.",
    cost: 12,
    flagship: true
  },
  {
    id: "wan2.1",
    tool: "muapi_video_generate",
    name: "Wan 2.1",
    family: "video",
    tagline: "Open-source video model. Snel, goedkoop.",
    cost: 4,
    flagship: true
  },
  {
    id: "suno",
    tool: "muapi_audio_create",
    name: "Suno",
    family: "audio",
    tagline: "Originele muziek. Prompt, titel, optioneel instrumentaal.",
    cost: 5,
    flagship: true
  },
  {
    id: "mmaudio",
    tool: "muapi_audio_from_text",
    name: "MMAudio",
    family: "audio",
    tagline: "Soundeffects en ambient audio uit tekst.",
    cost: 2,
    flagship: true
  }
];

export const FLAGSHIP = CATALOG.filter((m) => m.flagship);

export function modelsForFamily(family: CatalogModel["family"]) {
  return CATALOG.filter((m) => m.family === family);
}
