import { Fragment } from "react";

// Headline ke har letter ko alag span banata hai. CSS se ek wave guzarti hai.
// Screen reader ke liye h1 par aria-label lagta hai, isliye yahan aria-hidden hai.
export default function WaveText({ text }) {
  const words = text.split(" ");
  let i = 0;
  return (
    <span aria-hidden="true">
      {words.map((word, w) => (
        <Fragment key={w}>
          <span className="inline-block whitespace-nowrap">
            {[...word].map((ch, c) => (
              <span key={c} className="wave-letter" style={{ "--i": i++ }}>{ch}</span>
            ))}
          </span>
          {w < words.length - 1 && " "}
        </Fragment>
      ))}
    </span>
  );
}