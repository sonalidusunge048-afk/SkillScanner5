import React, { useState } from "react";
import axios from "axios";
import "../Css/StudentEve.css";

function StudentEve({ answers }) {
  const [evaluation, setEvaluation] = useState("");
  const [loading, setLoading] = useState(false);
  const [ev, setEv] = useState(false);

  const handleEvaluate = async () => {
    setLoading(true);

    try {
      const prompt = `Evaluate the following candidate interview responses.
Give feedback in an Indian interviewer style.

Focus on:
- Technical skills
- Communication
- Problem-solving
- Confidence

Also provide:
1. Summary
2. Strengths
3. Weaknesses
4. Final Recommendation (Hire / Consider / Reject)

Interview Data:
${answers
  .map(
    (item, i) => `
Q${i + 1}: ${item.question}
A${i + 1}: ${item.answer}
`
  )
  .join("\n")}
`;

      const response = await axios.post(
        "https://api.groq.com/openai/v1/chat/completions",
        {
          model: "llama-3.3-70b-versatile",
          messages: [
            {
              role: "system",
              content: "You are an experienced Indian interviewer.",
            },
            { role: "user", content: prompt },
          ],
          temperature: 0.7,
          max_tokens: 800,
        },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${import.meta.env.VITE_GROQ_API_KEY}`, 
          },
        }
      );

      const text = response.data.choices[0].message.content;
      setEvaluation(text);
      setEv(true);
    } catch (error) {
      console.error(error);
      setEvaluation("Error generating evaluation.");
    }

    setLoading(false);
  };

  return (
    <div className="studenteve-container">
      {!ev && (
        <div>
          <h2>Interview Completed</h2>
          <p>Here are your answers:</p>

          <div className="studenteve-answers">
            {answers.map((item, index) => (
              <div key={index} style={{ marginBottom: "15px" }}>
                <p className="studenteve-q">
                  Q{index + 1}. {item.question}
                </p>
                <p className="studenteve-a">{item.answer}</p>
              </div>
            ))}
          </div>

          <button className="studenteve-eval-btn" onClick={handleEvaluate} disabled={loading}>
            {loading ? "Evaluating..." : "Evaluate Me"}
          </button>
        </div>
      )}

      {evaluation && ev && (
        <div className="studenteve-eval-result-wrapper">
          <div className="studenteve-eval-result">
            <h3 style={{textAlign: "center", color: "#4a6cf7", marginBottom: "18px"}}>Evaluation Result</h3>
            <pre>{evaluation}</pre>
          </div>
        </div>
      )}
    </div>
  );
}

export default StudentEve;