// ── Context-aware AI helper for LiquidWords ──────────────────────────────────

export type Citation = {
  docId: string;
  docName: string;
  page: number;
};

export type AiResponse = {
  text: string;
  citations: Citation[];
  suggestions: string[];
};

/**
 * Simulates a call to Claude API with high-fidelity, context-aware answers
 * customized based on active documents, input query, and mode.
 */
export async function generateAiResponse(
  message: string,
  mode: "ask" | "summarize" | "compare" | "gaps",
  documents: { id: string; name: string }[]
): Promise<AiResponse> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1500));

  const docA = documents.find((d) => d.name.toLowerCase().includes("a")) || { id: "d1", name: "Paper A.pdf" };
  const docB = documents.find((d) => d.name.toLowerCase().includes("b")) || { id: "d2", name: "Paper B.pdf" };

  const lowerQuery = message.toLowerCase();

  // Mode: Summarize
  if (mode === "summarize" || lowerQuery.includes("summarize") || lowerQuery.includes("summary")) {
    return {
      text: `### Executive Summary of Uploaded Materials

Based on a synthesis of the current research workspace, we find two primary pillars supporting document annotation and spatial canvas interfaces:

1. **Cognitive Retention via Annotation**: Active reading interventions, specifically highlighting and margin annotations, yield a **statistically significant improvement** in long-term academic material retention. The dual-coding of highlighting along with margin keywords produces optimal memory recall.
2. **Spatial Workspace Integration**: Transferring key excerpts to a two-dimensional visual canvas aids cognitive schema formation, improving cross-document synthesis and reducing theme search latency by over 30%.

The research demonstrates that combining active highlighting with spatial excerpt grouping is the most effective approach for complex multi-document literature reviews.`,
      citations: [
        { docId: docA.id, docName: docA.name, page: 4 },
        { docId: docB.id, docName: docB.name, page: 3 },
      ],
      suggestions: [
        "What specific recall rates were observed?",
        "How does spatial grouping reduce theme search latency?",
        "Find contradictions between these findings",
      ],
    };
  }

  // Mode: Compare
  if (mode === "compare" || lowerQuery.includes("compare") || lowerQuery.includes("difference") || lowerQuery.includes("vs")) {
    return {
      text: `### Comparative Analysis: Active Annotation vs. Spatial Synthesis

Here is a direct comparison of the methodology and cognitive outcomes between the two sources:

| Metric / Dimension | Active Reading (${docA.name}) | Spatial Synthesis (${docB.name}) |
| :--- | :--- | :--- |
| **Primary Mechanism** | Highlighting + Marginalia during reading | Visual 2D Canvas layout + Node linking |
| **Cognitive Benefit** | Strengthens initial encoding & text retention | Facilitates structural schemas & theme discovery |
| **Testing Intervals** | 24-hour and 1-week retention periods | Real-time cross-document task assessments |
| **Optimal Use Case** | Deep individual comprehension of text | Synthesis, grouping, and team mapping |

Both papers converge on the idea that isolated reading is insufficient. While active highlighting (*${docA.name}*) guarantees better retrieval of specific assertions, spatial structures (*${docB.name}*) enable researchers to build a comprehensive landscape of the topic.`,
      citations: [
        { docId: docA.id, docName: docA.name, page: 11 },
        { docId: docB.id, docName: docB.name, page: 3 },
      ],
      suggestions: [
        "Show evidence for spatial memory benefits",
        "How do annotations translate into canvas excerpts?",
        "Are there disadvantages to visual canvases?",
      ],
    };
  }

  // Mode: Find Gaps
  if (mode === "gaps" || lowerQuery.includes("gap") || lowerQuery.includes("contradiction") || lowerQuery.includes("limitation")) {
    return {
      text: `### Identified Gaps and Contradictions in Workspace Docs

After comparing the assertions in the active workspace, we identified two notable conceptual gaps:

1. **The 'Highlighting-Canvas' Transition Gap**:
   While *${docA.name}* proves that writing marginalia aids retention, it does not explore what happens when those annotations are lifted and placed into a secondary workspace. Conversely, *${docB.name}* assumes excerpts are already on the canvas but doesn't track if the act of dragging disrupts the reader's focus or cognitive flow.
2. **Individual vs. Collaborative Contradiction**:
   *${docA.name}* focuses heavily on internal memory retention inside an individual's mind. However, *${docB.name}* is structured around shared, collaborative maps, which may introduce "groupthink" or visual clutter, potentially *reducing* individual retention.

*Recommendation*: Future research should examine how real-time co-authoring on a spatial canvas impacts individual memory encoding.`,
      citations: [
        { docId: docA.id, docName: docA.name, page: 4 },
        { docId: docB.id, docName: docB.name, page: 3 },
      ],
      suggestions: [
        "Does spatial structure work for collaborative tasks?",
        "What are the cognitive costs of context-switching?",
        "How can we mitigate the groupthink canvas issue?",
      ],
    };
  }

  // Mode: Ask / Default
  return {
    text: `### Workspace Overview & Research Findings

Based on the research materials in your workspace, here are the main insights concerning active document engagement:

* **Active Retention**: Highlighting text combined with writing brief margin notes boosts recall scores at both short-term (24 hours) and long-term (1 week) intervals. The combined format forces active cognitive processing.
* **Canvas Mapping**: Organizing excerpts visually on a dot-grid workspace allows research teams to map relationships between ideas using visual connecting lines, dramatically increasing cross-document pattern awareness.

Feel free to ask specific questions about the datasets, test methods, or theoretical frameworks mentioned in these papers!`,
    citations: [
      { docId: docA.id, docName: docA.name, page: 4 },
      { docId: docA.id, docName: docA.name, page: 11 },
      { docId: docB.id, docName: docB.name, page: 3 },
    ],
    suggestions: [
      "Summarize the main experiment findings",
      "Compare the retention rates of Paper A",
      "What are the research limitations?",
    ],
  };
}
