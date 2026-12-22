export const starterQuestions = {
  goal: {
    legend: "What would you like to do?",
    options: [
      "Build something new",
      "Improve what I have",
      "Automate repetitive work",
      "Add AI to a product",
      "Sell online",
    ],
  },
  platform: {
    legend: "Where will people use it?",
    options: ["On the web", "On phones", "Both", "Not sure yet"],
  },
  stage: {
    legend: "How far along are you?",
    options: ["Just an idea", "Planning stage", "Existing product", "Ready to start"],
  },
} as const;

export type StarterKey = keyof typeof starterQuestions;
export type StarterAnswers = Record<StarterKey, string>;

export type Suggestion = { title: string; text: string; service: string; offerReview: boolean };

/** Suggests a sensible first step from the three answers. */
export function suggest({ goal, platform }: StarterAnswers): Suggestion {
  const result = (title: string, text: string, service: string, offerReview = false) => ({
    title,
    text,
    service,
    offerReview,
  });

  if (goal === "Improve what I have")
    return result(
      "A free review of what you have",
      "We look at it for about 30 minutes and send a short video covering three problems. Then you decide what to fix.",
      platform === "On phones" ? "Mobile App Development" : "Website Development",
      true,
    );
  if (goal === "Automate repetitive work")
    return result(
      "One workflow, mapped and automated",
      "Pick the task your team repeats most. We map it, automate the fixed parts, and measure the time saved before doing more.",
      "AI Automation",
    );
  if (goal === "Add AI to a product")
    return result(
      "A small AI feature, tested properly",
      "One use case, your own data, and a test set that shows whether the answers are good enough to release.",
      "Generative AI Development",
    );
  if (goal === "Sell online")
    return result(
      "An online store with a simple checkout",
      "Start with your main products, one payment method and a short checkout. Add more features once orders come in.",
      "E-commerce Development",
    );
  if (platform === "On phones")
    return result(
      "A clickable app prototype",
      "See and tap through the main screens before development. Changes cost far less at this stage.",
      "Mobile App Development",
    );
  if (platform === "Both")
    return result(
      "One backend, web first",
      "Build the shared foundation and a web version, learn from real use, then add the app without starting over.",
      "SaaS Development",
    );
  if (platform === "Not sure yet")
    return result(
      "A discovery call",
      "Tell us the problem and who has it. We will suggest the simplest thing worth building first.",
      "Other",
    );
  return result(
    "A focused first version",
    "A web product that does its main job well, planned so you can add features later.",
    "Website Development",
  );
}
