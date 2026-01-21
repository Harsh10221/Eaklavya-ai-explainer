import React, { useState } from 'react';
import { sendRequest } from './service/Llmrequest';

// Mock Component for the AI Result
const AIExplainer = () => {
    const [topic, setTopic] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);

    const handleGenerate = async() => {
        setLoading(true);
       const response = await sendRequest(topic)
        console.log("I am here",response)
        // Logic to call Gemini API would go here
        setTimeout(() => {
            setResult(response); // Using mock data for UI demo
            setLoading(false);
        }, 2000);
    };


      const ExampleCard = ({ example }) => (
        <section className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
          <h3 className="text-lg font-bold text-emerald-900 mb-3 flex items-center gap-2">
            <span className="bg-emerald-200 text-emerald-700 p-1 rounded-md text-sm">02</span>
            Worked Example
          </h3>
          <div className="space-y-3">
            <p className="text-emerald-800 font-medium">{example.scenario}</p>
            <div className="bg-white/50 p-4 rounded-xl border border-emerald-200">
              <code className="text-emerald-900 font-mono block mb-2 font-bold">{example.formula}</code>
              <ul className="list-disc list-inside space-y-1 text-emerald-700 text-sm">
                {example.steps.map((step, i) => <li key={i}>{step}</li>)}
              </ul>
            </div>
          </div>
        </section>
      );

    const ConceptSection = ({ data }) => (
        <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
            <span className="bg-indigo-100 text-indigo-600 p-1 rounded-md text-sm">01</span>
            Step-by-Step Breakdown
          </h3>
          <div className="space-y-4">
            {data.map((step, i) => (
              <div key={i} className="flex gap-4">
                <div className="w-px bg-slate-200 relative"><div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-indigo-400" /></div>
                <p className="pb-4 text-slate-700 leading-relaxed">{step}</p>
              </div>
            ))}
          </div>
        </section>
      );

      const QuizSection = ({ quiz }) => {
        const [selected, setSelected] = useState(null);
        const [isSubmitted, setIsSubmitted] = useState(false);
      
        return (
          <section className="bg-indigo-900 text-white rounded-2xl p-6 shadow-lg">
            <h3 className="text-lg font-bold mb-4 text-indigo-200 uppercase tracking-wider text-sm">Practice Quiz</h3>
            <p className="text-xl mb-6 font-medium">{quiz.question}</p>
            
            <div className="grid gap-3">
              {quiz.options.map((opt, i) => (
                <button 
                  key={i}
                  onClick={() => !isSubmitted && setSelected(i)}
                  className={`p-4 rounded-xl text-left transition-all border-2 
                  ${!isSubmitted ? (
                    // Styles BEFORE submission
                    selected === i 
                      ? 'border-indigo-400 bg-indigo-800' 
                      : 'border-indigo-800 bg-indigo-950/50 hover:bg-indigo-800/50'
                  ) : (
                    // Styles AFTER submission (The fix)
                    i === quiz.correctIndex 
                      ? 'border-emerald-500 bg-emerald-900/50 text-white' // Correct answer (Green)
                      : selected === i 
                        ? 'border-red-500 bg-red-900/30' // Wrong choice by user (Red - Optional)
                        : 'border-indigo-900 bg-indigo-950/20 opacity-50' // Unselected/Incorrect
                  )}`}   >
                  {opt}
                </button>
              ))}
            </div>
      
            {!isSubmitted ? (
              <button 
                onClick={() => setIsSubmitted(true)}
                className="mt-6 w-full bg-indigo-500 py-3 rounded-xl font-bold hover:bg-indigo-400"
                disabled={selected === null}
              >
                Check Answer
              </button>
            ) : (

              <div className="mt-6 p-4 rounded-xl bg-white/10 border border-white/20">
                <p className="font-semibold mb-1">
                  {selected === quiz.correctIndex ? "✅ Brilliant!" : "❌ Not quite right."}
                </p>
                <p className="text-indigo-100 text-sm leading-relaxed">
                  {selected === quiz.correctIndex ? quiz.explanation : quiz.wrongExplanations[selected]}
                </p>
              </div>

            )}
          </section>

        );
      };



    return (
        <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans text-slate-900">
            <div className="max-w-2xl mx-auto">
                {/* Header */}
                <header className="mb-8 text-center">
                    <h1 className="text-3xl font-bold text-indigo-600 mb-2">Eklavya AI Explainer</h1>
                    <p className="text-slate-500">Master any JEE/NEET concept in minutes.</p>
                </header>

                {/* Search Input */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-2 flex gap-2 mb-8 focus-within:ring-2 ring-indigo-500 transition-all">
                    <input
                        className="flex-1 px-2 py-3 outline-none text-lg"
                        placeholder="Enter a topic (e.g., Newton's 2nd Law)"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                    />
                    <button
                        onClick={handleGenerate}
                        className="bg-indigo-600 text-white px-4 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition-colors disabled:bg-slate-300"
                        disabled={!topic || loading}
                    >
                        {loading ? "Generating..." : "Explain"}
                    </button>
                </div>

                {/* Results Area */}
                {result && (
                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <ConceptSection data={result.breakdown} />
                        <ExampleCard example={result.workedExample} />
                        <QuizSection quiz={result.quiz} />
                    </div>
                )}
            </div>
        </div>
    );
};

export default AIExplainer;