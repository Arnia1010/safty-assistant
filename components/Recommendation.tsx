
import React, { useMemo } from 'react';
import { Rule, Answers, AnswerState, Question } from '../types';

interface RecommendationProps {
  rules: Rule[];
  answers: Answers;
}

// Helper function to get all relevant questions based on answers (traversing sub-questions)
export const getRelevantQuestions = (rules: Rule[], answers: Answers): Question[] => {
    const allQuestions: Question[] = [];

    const traverse = (questions: Question[]) => {
        for (const q of questions) {
            allQuestions.push(q);
            const answer = answers[q.id];
            if (answer && q.subQuestions?.[answer as AnswerState.YES | AnswerState.NO]) {
                traverse(q.subQuestions[answer as AnswerState.YES | AnswerState.NO]!);
            }
        }
    };

    traverse(rules.flatMap(r => r.questions));
    return allQuestions;
};


const checkRuleCompliance = (rule: Rule, answers: Answers): { isCompliant: boolean; failedQuestions: Question[] } => {
    const relevantQuestions = getRelevantQuestions([rule], answers);
    
    // Not compliant if not all relevant questions are answered
    if (relevantQuestions.some(q => !answers[q.id] || answers[q.id] === AnswerState.UNANSWERED)) {
        return { isCompliant: false, failedQuestions: [] };
    }

    const failedQuestions = relevantQuestions.filter(q => answers[q.id] !== q.passingAnswer);

    return { isCompliant: failedQuestions.length === 0, failedQuestions };
};


export const Recommendation: React.FC<RecommendationProps> = ({ rules, answers }) => {
    
    const { compliantRules, nonCompliantDetails, totalQuestions, answeredQuestions } = useMemo(() => {
        const relevantQuestions = getRelevantQuestions(rules, answers);
        const answeredCount = Object.values(answers).filter(a => a !== AnswerState.UNANSWERED).length;

        const compliant: Rule[] = [];
        const nonCompliant: { rule: Rule; failedQuestions: Question[] }[] = [];

        rules.forEach(rule => {
            const { isCompliant, failedQuestions } = checkRuleCompliance(rule, answers);
             // Only consider a rule for compliance check if all its relevant questions are answered
            const ruleRelevantQuestions = getRelevantQuestions([rule], answers);
            if(ruleRelevantQuestions.every(q => answers[q.id] && answers[q.id] !== AnswerState.UNANSWERED)) {
                if (isCompliant) {
                    compliant.push(rule);
                } else if (failedQuestions.length > 0) {
                    nonCompliant.push({ rule, failedQuestions });
                }
            }
        });

        return { 
            compliantRules: compliant, 
            nonCompliantDetails: nonCompliant,
            totalQuestions: relevantQuestions.length,
            answeredQuestions: answeredCount
        };
    }, [rules, answers]);


    if (answeredQuestions < totalQuestions || rules.length === 0) {
        const progress = totalQuestions > 0 ? (answeredQuestions / totalQuestions) * 100 : 0;
        return (
            <div className="flex flex-col items-center justify-center h-full text-center p-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                <h3 className="mt-2 text-lg font-medium text-slate-800">در انتظار تکمیل چک‌لیست</h3>
                <p className="mt-1 text-sm text-slate-500">
                    لطفاً به تمام سوالات در چک‌لیست پاسخ دهید تا نظریه نهایی نمایش داده شود.
                </p>
                <div className="w-full bg-slate-200 rounded-full h-2.5 mt-4">
                    <div className="bg-cyan-600 h-2.5 rounded-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
                </div>
                 <p className="mt-2 text-xs text-slate-500 font-mono">{answeredQuestions} / {totalQuestions}</p>
            </div>
        )
    }

    if (compliantRules.length > 0) {
        return (
            <div className="p-4 rounded-lg bg-green-50 border border-green-300">
                <div className="flex items-start">
                    <div className="flex-shrink-0">
                         <svg className="h-8 w-8 text-green-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                    </div>
                    <div className="mr-3 flex-1">
                        <h3 className="text-xl font-bold text-green-800">توصیه: واگذاری انشعاب بلامانع است</h3>
                        <div className="mt-2 text-sm text-green-700">
                            <p>بر اساس پاسخ‌های ارائه شده، شرایط با یک یا چند بند از صورتجلسه مطابقت دارد. واگذاری انشعاب با اخذ تعهدنامه محضری امکان‌پذیر است.</p>
                        </div>
                    </div>
                </div>
                 <div className="mt-4 border-t border-green-200 pt-4">
                    <h4 className="font-semibold text-green-800">بندهای تطبیق‌یافته:</h4>
                    <ul className="mt-2 space-y-3 text-sm text-green-700 list-disc list-inside">
                        {compliantRules.map(rule => (
                            <li key={rule.id}>
                                <span className="font-bold">{rule.description}:</span>
                                <p className="text-xs italic mt-1 pr-2">{rule.fullText}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        );
    }

    return (
        <div className="p-4 rounded-lg bg-red-50 border border-red-300">
            <div className="flex items-start">
                <div className="flex-shrink-0">
                    <svg className="h-8 w-8 text-red-500" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                </div>
                <div className="mr-3 flex-1">
                    <h3 className="text-xl font-bold text-red-800">توصیه: واگذاری انشعاب مورد تایید نیست</h3>
                    <div className="mt-2 text-sm text-red-700">
                        <p>شرایط فعلی با هیچ‌کدام از بندهای صورتجلسه برای واگذاری انشعاب مطابقت ندارد. موارد عدم انطباق به شرح زیر است:</p>
                    </div>
                </div>
            </div>
            <div className="mt-4 border-t border-red-200 pt-4">
                <h4 className="font-semibold text-red-800">دلایل عدم انطباق:</h4>
                <ul className="mt-2 space-y-4 text-sm text-red-700">
                    {nonCompliantDetails.map(({ rule, failedQuestions }) => (
                        <li key={rule.id}>
                            <p className="font-bold">{rule.description}:</p>
                            <ul className="mt-1 list-disc list-inside pr-4 space-y-1">
                                {failedQuestions.map((q: Question) => (
                                    <li key={q.id}>
                                        <span className="font-semibold">شرط نامنطبق:</span>
                                        <span className="mr-1">{q.text}</span>
                                    </li>
                                ))}
                            </ul>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};