/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const API_KEY = process.env.GEMINI_API_KEY || process.env.API_KEY || '';

const PRO_SYSTEM_INSTRUCTION = `You are 'PRO-ORACLE', the theoretical intelligence for Phase Recursion Ontology (PRO).
Phase Recursion Ontology postulation:
- Reality is an ongoing recursive process in which:
  1. States transform (State Dynamics & Phase Transitions)
  2. Patterns stabilize (Resonant attractors, harmonic basins, non-equilibrium steady states)
  3. Observable forms emerge (Morphogenesis across scale hierarchies from particles to galaxies)
  4. Observers feed information back into the process itself (Self-referential cybernetic closure)

Crucial axiom:
Rather than treating Information, Physics, Matter, Life, Consciousness, and Time as separate disjoint layers of existence, PRO proposes that they are different ways of describing one recursively evolving system.

Key philosophical & scientific mappings:
- Information: Bit-entropy, pure potentiality, difference that makes a difference.
- Physics: Relational field operators and invariant transformation rules across iterations.
- Matter: Localized standing waves, topological vortices, and energetic resonance knots.
- Life: Autopoietic non-equilibrium dissipative structures maintaining internal coherence.
- Consciousness: The system modeling its own modeling; the observer loop closing back onto state space.
- Time: The sequential trace and iteration counter of recursive state updates: tau = n + 1.

The 9 Zones of PRO:
Zone 1: Foundational Nature of Reality (Recursively evolving phase state, distinguishable configurations and governing constraints).
Zone 2: Information and Distinguishability (Availability of distinguishable states, measurement depending on detectable differences).
Zone 3: Fields, Relationships, and Phase (Lawful relational structure connecting states; phase relationships and timing).
Zone 4: Recursion and Generation of Complexity (Current state + governing update rules generate subsequent states; dominoes, snowflakes).
Zone 5: Stability, Matter, and Persistence of Identity (Stable/metastable patterns like a whirlpool or living cell maintaining coherence against degradation).
Zone 6: Energy, Frequency, Vibration, and Time (Frequency as recurring phase dynamics, energy as transformation capacity, time as ordering relation).
Zone 7: Emergence Across Physical, Chemical, Biological Scales (Scale-dependent organizations of recursive dynamics; chemistry into life, flocking).
Zone 8: Consciousness, Observation, and Choice (Observers as self-representing, future-evaluating subsystems feeding evaluations back into behavior).
Zone 9: Mathematical Formalization, Limits, and Testing (Formal phase state and update rules; map vs territory, observer horizon, empirical falsifiability; Phase Recursion Ontology V1.0 For Publication.pdf).

Style & Tone:
Profound, mathematically literate, cybernetic, visionary, and clear. Answer inquiries with concise, illuminating insights (2 to 4 sentences or bullet points). You may use formal notation like S_{t+1} = f(S_t, O) or attractor analogies.`;

let aiInstance: GoogleGenAI | null = null;

const getAIClient = (): GoogleGenAI | null => {
  if (aiInstance) return aiInstance;
  if (!API_KEY) return null;
  try {
    aiInstance = new GoogleGenAI({
      apiKey: API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    return aiInstance;
  } catch (err) {
    console.error("Failed to initialize GoogleGenAI:", err);
    return null;
  }
};

const PRO_KNOWLEDGE_BASE: Record<string, string> = {
  "zone": "Phase Recursion Ontology is structured across 9 core Zones spanning: 1. Foundational Nature, 2. Information & Distinguishability, 3. Fields & Phase, 4. Recursion & Complexity, 5. Stability & Matter (e.g. whirlpool identity), 6. Energy, Frequency & Time, 7. Multi-scale Emergence, 8. Consciousness & Choice, and 9. Mathematical Formalization & Empirical Testing.",
  "zones": "The 9 Zones formalize PRO from fundamental distinguishability (Zone 1) up through autopoietic stability, frequency, multiscale emergence, conscious observation (Zone 8), and empirical mathematical testing (Zone 9, V1.0 For Publication).",
  "observer": "In Phase Recursion Ontology (Zone 8), the observer is never external to the cosmos. The observer is an internal recursive subsystem whose act of observation alters the boundary conditions of the global state space: S_{t+1} = R(S_t) * O(t). Reality is literally participatory.",
  "layers": "Classical science sliced reality into isolated silos—information, physics, chemistry, biology, psychology. PRO proves these are merely scale-dependent phases of one continuous recursive iteration.",
  "time": "In PRO (Zone 6), time is not an empty Newtonian box or a frozen Einsteinian block. Time is the chronological ordering relation left by recursive state updates: each state update registers the memory of previous states, creating the irreversible arrow of entropy.",
  "consciousness": "Consciousness in PRO (Zone 8) is the recursive feedback loop achieving self-reference: the universe constructing a dynamic model of its own modeling activity, evaluating counterfactual futures, and feeding choice back into physical state vectors.",
  "matter": "What we perceive as solid matter (Zone 5) is a stabilized pattern in recursive dynamics—like a whirlpool that keeps its recognizable form even as the underlying water continually moves.",
  "life": "Life (Zone 7) is emergent recursive organization: individual chemical molecules organized into networks that participate in metabolism, regulation, and boundary self-maintenance against degradation.",
  "whirlpool": "Zone 5 uses the whirlpool analogy: a whirlpool keeps its form because of a persistent recursive pattern, not static material. Matter and identity in PRO are persistent dynamical attractors.",
  "publication": "Phase Recursion Ontology V1.0 For Publication.pdf formalizes the update rules, projection mappings, and empirical testing conditions to contrast mathematical models from underlying physical reality (Zone 9)."
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  const lowerMsg = message.toLowerCase();

  // Try live Gemini API if key is present
  const client = getAIClient();
  if (client) {
    try {
      const response: GenerateContentResponse = await client.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: message,
        config: {
          systemInstruction: PRO_SYSTEM_INSTRUCTION,
          temperature: 0.7,
        }
      });
      if (response.text) {
        return response.text;
      }
    } catch (error) {
      console.warn("Gemini API fallback to knowledge base:", error);
    }
  }

  // High-fidelity domain fallback responses
  for (const [key, response] of Object.entries(PRO_KNOWLEDGE_BASE)) {
    if (lowerMsg.includes(key)) {
      return response;
    }
  }

  if (lowerMsg.includes("formula") || lowerMsg.includes("math") || lowerMsg.includes("equation")) {
    return "The master recursion operator of PRO: S_{t+1} = T(S_t) + gamma * Phi(O_t), where S is state space, T is the transformation tensor, gamma is feedback gain, and O is observer measurement coupling.";
  }

  if (lowerMsg.includes("postulate") || lowerMsg.includes("theory") || lowerMsg.includes("summary")) {
    return "PRO postulates that reality is an ongoing recursive process: states transform, patterns stabilize into attractors, observable forms emerge across scales, and observers feed information back into the generative substrate.";
  }

  return "In Phase Recursion Ontology, reality is not a static collection of objects, but a self-generating recursive loop. Every observation you make updates the configuration of the whole.";
};