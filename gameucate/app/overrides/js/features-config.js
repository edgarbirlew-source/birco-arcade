// Feature switches for "Learn your way" (the 13-ways picker) and the learning-preference quiz.
// ON here. On the website, server.js serves this file from the environment, so either one can be turned off in
// Railway (LEARN_WAYS=off, WAY_QUIZ=off) without reverting any code. The store apps ship the values written here.
export const FEATURES_CONFIG = { learnYourWay: true, wayQuiz: true };
