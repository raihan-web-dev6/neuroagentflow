import pptxgen from "pptxgenjs";

import { Presentation, SlideTheme } from "@/types/slideforge";

const themes: Record<
  SlideTheme,
  {
    background: string;
    foreground: string;
    muted: string;
    accent: string;
  }
> = {
  midnight: {
    background: "0B1220",
    foreground: "FFFFFF",
    muted: "A8B5CC",
    accent: "60A5FA",
  },
  minimal: {
    background: "FFFFFF",
    foreground: "172033",
    muted: "64748B",
    accent: "2563EB",
  },
  corporate: {
    background: "10243D",
    foreground: "FFFFFF",
    muted: "CBD5E1",
    accent: "38BDF8",
  },
  creative: {
    background: "211638",
    foreground: "FFFFFF",
    muted: "D8C9ED",
    accent: "C084FC",
  },
};

export async function createPowerPoint(
  presentation: Presentation,
  themeName: SlideTheme,
): Promise<Buffer> {
  const pptx = new pptxgen();
  const theme = themes[themeName];

  pptx.layout = "LAYOUT_WIDE";
  pptx.author = "NeuroAgentFlow - SlideForge";
  pptx.subject = presentation.title;
  pptx.title = presentation.title;
  pptx.company = "NeuroAgentFlow";

  pptx.theme = {
    headFontFace: "Aptos Display",
    bodyFontFace: "Aptos",
  };

  presentation.slides.forEach((item, index) => {
    const slide = pptx.addSlide();

    slide.background = {
      color: theme.background,
    };

    // Top accent line
    slide.addShape(pptx.ShapeType.rect, {
      x: 0,
      y: 0,
      w: 13.333,
      h: 0.12,
      line: { color: theme.accent, transparency: 100 },
      fill: { color: theme.accent },
    });

    if (item.layout === "title") {
      slide.addText(presentation.title, {
        x: 0.9,
        y: 1.65,
        w: 11.5,
        h: 1.5,
        fontFace: "Aptos Display",
        fontSize: 34,
        bold: true,
        color: theme.foreground,
        align: "center",
        valign: "middle",
        margin: 0.1,
        breakLine: false,
        fit: "shrink",
      });

      slide.addText(item.subtitle || presentation.subtitle, {
        x: 1.5,
        y: 3.35,
        w: 10.3,
        h: 0.8,
        fontSize: 19,
        color: theme.muted,
        align: "center",
        valign: "middle",
        margin: 0.1,
        fit: "shrink",
      });
    } else if (item.layout === "closing") {
      slide.addText(item.title, {
        x: 1,
        y: 1.5,
        w: 11.3,
        h: 1.2,
        fontSize: 32,
        bold: true,
        color: theme.foreground,
        align: "center",
        valign: "middle",
        margin: 0.1,
        fit: "shrink",
      });

      if (item.subtitle) {
        slide.addText(item.subtitle, {
          x: 1.5,
          y: 2.9,
          w: 10.3,
          h: 0.8,
          fontSize: 20,
          color: theme.accent,
          align: "center",
          valign: "middle",
          margin: 0.1,
          fit: "shrink",
        });
      }

      item.bullets.forEach((bullet, bulletIndex) => {
        slide.addText(bullet, {
          x: 2,
          y: 4 + bulletIndex * 0.5,
          w: 9.3,
          h: 0.4,
          fontSize: 17,
          color: theme.muted,
          align: "center",
          margin: 0.05,
          fit: "shrink",
        });
      });
    } else {
      slide.addText(item.title, {
        x: 0.8,
        y: 0.65,
        w: 11.7,
        h: 0.85,
        fontSize: 27,
        bold: true,
        color: theme.foreground,
        margin: 0.05,
        fit: "shrink",
      });

      slide.addShape(pptx.ShapeType.rect, {
        x: 0.85,
        y: 1.62,
        w: 1.1,
        h: 0.055,
        line: { color: theme.accent, transparency: 100 },
        fill: { color: theme.accent },
      });

      if (item.subtitle) {
        slide.addText(item.subtitle, {
          x: 0.9,
          y: 1.9,
          w: 11.2,
          h: 0.55,
          fontSize: 16,
          color: theme.accent,
          margin: 0.05,
          fit: "shrink",
        });
      }

      const startY = item.subtitle ? 2.65 : 2.2;
      const availableHeight = 4.2;
      const rowHeight = Math.min(
        0.95,
        availableHeight / Math.max(item.bullets.length, 1),
      );

      item.bullets.forEach((bullet, bulletIndex) => {
        slide.addText(bullet, {
  x: 1.05,
  y: startY + bulletIndex * rowHeight,
  w: 11,
  h: rowHeight - 0.08,
  fontSize: 19,
  color: theme.foreground,
  bullet: {
    indent: 18,
  },
  valign: "middle",
  margin: 0.08,
  breakLine: false,
  fit: "shrink",
});
      });
    }

    // Slide number
    slide.addText(`${index + 1} / ${presentation.slides.length}`, {
      x: 11.7,
      y: 7.05,
      w: 0.9,
      h: 0.2,
      fontSize: 9,
      color: theme.muted,
      align: "right",
      margin: 0,
    });

    if (item.speakerNotes) {
      slide.addNotes(item.speakerNotes);
    }
  });

  const output = await pptx.write({
    outputType: "nodebuffer",
  });

  return Buffer.from(output as Uint8Array);
}
