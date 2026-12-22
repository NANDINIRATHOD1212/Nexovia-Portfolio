"use client";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { useEnquiry } from "@/components/forms/EnquiryContext";
import { starterQuestions, suggest, type StarterAnswers, type StarterKey } from "@/content/starter";

const lowerFirst = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

/** Three quick questions that suggest a first step and can fill in the enquiry form. */
export function Starter() {
  const { openDialog, prefill } = useEnquiry();
  const [answers, setAnswers] = useState<StarterAnswers>({
    goal: starterQuestions.goal.options[0],
    platform: starterQuestions.platform.options[0],
    stage: starterQuestions.stage.options[0],
  });
  const result = suggest(answers);

  const addToEnquiry = () => {
    prefill({
      service: result.service,
      stage: answers.stage,
      goals: `I’d like to: ${lowerFirst(answers.goal)}. Where people will use it: ${lowerFirst(answers.platform)}. Suggested start: ${lowerFirst(result.title)}.`,
    });
    document.getElementById("contact")?.scrollIntoView();
  };

  return (
    <section id="starter" className="band">
      <form onSubmit={(event) => event.preventDefault()} data-reveal>
        <h2>Not sure what you need?</h2>
        <p className="lead">
          Answer three quick questions and we’ll suggest a starting point. You can add your answers to the
          enquiry form with one click.
        </p>
        {(Object.keys(starterQuestions) as StarterKey[]).map((key) => (
          <fieldset key={key}>
            <legend>{starterQuestions[key].legend}</legend>
            <div className="option-group">
              {starterQuestions[key].options.map((option) => (
                <label key={option}>
                  <input
                    type="radio"
                    name={`starter-${key}`}
                    value={option}
                    checked={answers[key] === option}
                    onChange={() => setAnswers({ ...answers, [key]: option })}
                  />
                  <span>{option}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </form>
      <div className="starter-result" aria-live="polite" data-reveal>
        <small>A suggested starting point</small>
        <h3>{result.title}</h3>
        <p>{result.text}</p>
        <button
          type="button"
          className="btn btn-light"
          onClick={result.offerReview ? () => openDialog("review") : addToEnquiry}
        >
          {result.offerReview ? "Request a free review" : "Add this to my enquiry"}{" "}
          <ArrowRight className="icon" aria-hidden />
        </button>
        <button
          type="button"
          className="starter-alt"
          onClick={result.offerReview ? addToEnquiry : () => openDialog("meet")}
        >
          {result.offerReview ? "Or fill in the enquiry form" : "Or talk it through on a call"}
        </button>
      </div>
    </section>
  );
}
