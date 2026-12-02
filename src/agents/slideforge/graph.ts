import { ChatGoogle } from "@langchain/google/node";
import { Annotation, END, START, StateGraph } from "@langchain/langgraph";
import { z } from "zod";

import {
  GenerateRequest,
  Presentation,
  PresentationSchema,
} from "@/types/slideforge";

const model = new ChatGoogle({
  model: "gemini-2.5-flash",
  temperature: 0.5,
});

// Simplified schema for Gemini structured output
const AIResponseSchema = z.object({
  title: z.string(),
  subtitle: z.string(),
  slides: z.array(
    z.object({
      layout: z.enum(["title", "content", "closing"]),
      title: z.string(),
      subtitle: z.string(),
      bullets: z.array(z.string()),
      speakerNotes: z.string(),
    })
  ),
});

const structuredModel = model.withStructuredOutput(AIResponseSchema);

const SlideForgeState = Annotation.Root({
  request: Annotation<GenerateRequest>(),

  presentation: Annotation<Presentation | null>({
    reducer: (_current, next) => next,
    default: () => null,
  }),
});

const generateSlides = async (
  state: typeof SlideForgeState.State
) => {
  const { request } = state;

  const prompt = `
You are SlideForge, a professional AI presentation creator.

Create a complete PowerPoint presentation.

TOPIC:
${request.topic}

DESCRIPTION:
${request.description || "No additional description provided."}

AUDIENCE:
${request.audience}

NUMBER OF SLIDES:
Exactly ${request.slideCount} slides.

THEME:
${request.theme}

INSTRUCTIONS:

1. Generate exactly ${request.slideCount} slides.
2. First slide must use layout "title".
3. Last slide must use layout "closing".
4. All middle slides must use layout "content".
5. Give every slide a meaningful title.
6. Use 3-5 concise bullet points per content slide.
7. Keep slide content informative and easy to understand.
8. Avoid repeated information.
9. Explain the topic in a logical sequence.
10. Include practical examples where useful.
11. Do not invent statistics or references.
12. Include useful speaker notes.
13. Make the final slide a conclusion.

Return all fields required by the output schema.
For slides without a subtitle, use an empty string.
For slides without speaker notes, use an empty string.
`;

  const result = await structuredModel.invoke(prompt);

  // Normalize the AI response before application validation
  const normalized = {
    title: result.title.slice(0, 120),
    subtitle: result.subtitle.slice(0, 200),

    slides: result.slides.slice(0, request.slideCount).map(
      (slide, index, slides) => ({
        layout:
          index === 0
            ? "title" as const
            : index === slides.length - 1
              ? "closing" as const
              : "content" as const,

        title: slide.title.slice(0, 120),
        subtitle: slide.subtitle.slice(0, 200),
        bullets: slide.bullets.slice(0, 5).map((bullet) =>
          bullet.slice(0, 240)
        ),
        speakerNotes: slide.speakerNotes.slice(0, 1000),
      })
    ),
  };

  // Validate using the original application schema
  const presentation = PresentationSchema.parse(normalized);

  if (presentation.slides.length !== request.slideCount) {
    throw new Error(
      `Expected ${request.slideCount} slides, but AI generated ${presentation.slides.length}. Please regenerate.`
    );
  }

  return {
    presentation,
  };
};

const slideForgeGraph = new StateGraph(SlideForgeState)
  .addNode("generate_slides", generateSlides)
  .addEdge(START, "generate_slides")
  .addEdge("generate_slides", END)
  .compile();

export async function generatePresentation(
  request: GenerateRequest
): Promise<Presentation> {
  const result = await slideForgeGraph.invoke({ request });

  if (!result.presentation) {
    throw new Error("The AI could not generate the presentation.");
  }

  return PresentationSchema.parse(result.presentation);
}