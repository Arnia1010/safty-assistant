import React from 'react';
import { Rule, Answers, AnswerState, Question } from '../types';
import { getRelevantQuestions } from './Recommendation'; // Import helper

interface ChecklistProps {
  rules: Rule[];
  answers: Answers;
  setAnswers: React.Dispatch<React.SetStateAction<Answers>>;
}

const QuestionRow: React.FC<{ question: Question; answer: AnswerState; onChange: (answer: AnswerState) => void; }> = ({ question, answer, onChange }) => {
    return (
        <div className="py-4">
            <p className="text-sm font-medium text-slate-800">{question.text}</p>
            <fieldset className="flex items-center space-x-4 space-x-reverse mt-2">
                <legend className="sr-only">{question.text}</legend>
                <label className="flex items-center space-x-2 space-x-reverse cursor-pointer">
                    <input
                        type="radio"
                        name={question.id}
                        checked={answer === AnswerState.YES}
                        onChange={() => onChange(AnswerState.YES)}
                        className="h-4 w-4 text-cyan-600 border-slate-300 focus:ring-cyan-500"
                    />
                    <span className="text-sm">بله</span>
                </label>
                <label className="flex items-center space-x-2 space-x-reverse cursor-pointer">
                    <input
                        type="radio"
                        name={question.id}
                        checked={answer === AnswerState.NO}
                        onChange={() => onChange(AnswerState.NO)}
                        className="h-4 w-4 text-red-600 border-slate-300 focus:ring-red-500"
                    />
                    <span className="text-sm">خیر</span>
                </label>
            </fieldset>
        </div>
    );
};

const QuestionBlock: React.FC<{
    questions: Question[];
    answers: Answers;
    onAnswer: (questionId: string, answer: AnswerState) => void;
}> = ({ questions, answers, onAnswer }) => {
    return (
        <div className="divide-y divide-slate-200">
            {questions.map((q) => {
                const currentAnswer = answers[q.id] || AnswerState.UNANSWERED;
                const subQuestionsToShow = q.subQuestions?.[currentAnswer as AnswerState.YES | AnswerState.NO];

                return (
                    <div key={q.id}>
                        <QuestionRow
                            question={q}
                            answer={currentAnswer}
                            onChange={(answer) => onAnswer(q.id, answer)}
                        />
                        {subQuestionsToShow && (
                            <div className="pr-4 border-r-2 border-cyan-200 ml-2 transition-all duration-300 ease-in-out">
                                <QuestionBlock
                                    questions={subQuestionsToShow}
                                    answers={answers}
                                    onAnswer={onAnswer}
                                />
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );
};


export const Checklist: React.FC<ChecklistProps> = ({ rules, answers, setAnswers }) => {
    
    const handleAnswerChange = (questionId: string, answer: AnswerState) => {
        setAnswers(prev => {
            const newAnswers = { ...prev };
            
            // Function to recursively find a question by ID
            const findQuestion = (qId: string, questions: Question[]): Question | null => {
                for (const q of questions) {
                    if (q.id === qId) return q;
                    if (q.subQuestions) {
                        const subQ = findQuestion(qId, Object.values(q.subQuestions).flat());
                        if (subQ) return subQ;
                    }
                }
                return null;
            }

            // Clean up answers for sub-questions if the parent answer changes
            const cleanSubAnswers = (questions: Question[]) => {
                for (const q of questions) {
                    delete newAnswers[q.id];
                    if (q.subQuestions) {
                       cleanSubAnswers(Object.values(q.subQuestions).flat());
                    }
                }
            }

            const question = findQuestion(questionId, rules.flatMap(r => r.questions));
            if (question?.subQuestions) {
                const oldAnswer = newAnswers[questionId];
                if (oldAnswer && oldAnswer !== answer) {
                    const subQsToClean = Object.values(question.subQuestions).flat();
                    cleanSubAnswers(subQsToClean);
                }
            }
            
            newAnswers[questionId] = answer;
            return newAnswers;
        });
    };

    return (
        <div className="space-y-6">
            {rules.map((rule) => {
                 const relevantQuestions = getRelevantQuestions([rule], answers);
                 const answeredCount = relevantQuestions.filter(q => answers[q.id] && answers[q.id] !== AnswerState.UNANSWERED).length;

                 return (
                    <div key={rule.id} className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                        <div className="flex justify-between items-center">
                            <h3 className="font-bold text-md text-cyan-800">{rule.description}</h3>
                            <span className="text-xs font-mono bg-cyan-100 text-cyan-700 px-2 py-1 rounded-full">{answeredCount} / {relevantQuestions.length}</span>
                        </div>
                        <div className="mt-2">
                           <QuestionBlock questions={rule.questions} answers={answers} onAnswer={handleAnswerChange} />
                        </div>
                    </div>
                 )
            })}
        </div>
    );
};