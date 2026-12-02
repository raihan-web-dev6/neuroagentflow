
import React from "react";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  renderToBuffer,
} from "@react-pdf/renderer";

// PDF styles
const styles = StyleSheet.create({
  page: {
    paddingTop: 55,
    paddingBottom: 55,
    paddingHorizontal: 50,
    fontFamily: "Helvetica",
    fontSize: 11,
    lineHeight: 1.6,
    color: "#1e293b",
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#0f172a",
  },

  heading: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 16,
    marginBottom: 8,
    color: "#1d4ed8",
  },

  paragraph: {
    marginBottom: 10,
    textAlign: "justify",
  },
});

// Convert basic Markdown into PDF elements
function parseContent(content: string) {
  return content.split("\n").map((line, index) => {
    const trimmed = line.trim();

    if (!trimmed) return null;

    if (trimmed.startsWith("# ")) {
      return (
        <Text key={index} style={styles.title}>
          {trimmed.replace(/^# /, "")}
        </Text>
      );
    }

    if (trimmed.startsWith("## ")) {
      return (
        <Text key={index} style={styles.heading}>
          {trimmed.replace(/^## /, "")}
        </Text>
      );
    }

    if (trimmed.startsWith("### ")) {
      return (
        <Text key={index} style={styles.heading}>
          {trimmed.replace(/^### /, "")}
        </Text>
      );
    }

    if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
      return (
        <Text key={index} style={styles.paragraph}>
          {"• " + trimmed.slice(2)}
        </Text>
      );
    }

    if (/^\d+\.\s/.test(trimmed)) {
      return (
        <Text key={index} style={styles.paragraph}>
          {trimmed}
        </Text>
      );
    }

    return (
      <Text key={index} style={styles.paragraph}>
        {trimmed}
      </Text>
    );
  });
}

// Generate PDF
export async function generatePDF(content: string) {
  const pdfDocument = (
    <Document>
      <Page size="A4" style={styles.page} wrap>
        {parseContent(content)}
      </Page>
    </Document>
  );

  const pdfBuffer = await renderToBuffer(pdfDocument);

  return pdfBuffer;
}
