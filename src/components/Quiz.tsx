import { useState, useEffect } from 'react';
import { questions, Question } from '@/data/questions';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, XCircle, Zap, Trophy, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';

interface QuizState {
  currentQuestionIndex: number;
  selectedAnswer: number | null;
  showExplanation: boolean;
  score: number;
  answeredQuestions: boolean[];
  isQuizComplete: boolean;
}

export const Quiz = () => {
  const [state, setState] = useState<QuizState>({
    currentQuestionIndex: 0,
    selectedAnswer: null,
    showExplanation: false,
    score: 0,
    answeredQuestions: new Array(questions.length).fill(false),
    isQuizComplete: false,
  });

  const currentQuestion: Question = questions[state.currentQuestionIndex];
  const progress = ((state.currentQuestionIndex + 1) / questions.length) * 100;

  const handleAnswerSelect = (selectedIndex: number) => {
    if (state.showExplanation) return;
    
    setState(prev => ({
      ...prev,
      selectedAnswer: selectedIndex,
    }));
  };

  const handleSubmitAnswer = () => {
    if (state.selectedAnswer === null) return;

    const isCorrect = state.selectedAnswer === currentQuestion.correctAnswer;
    const newAnsweredQuestions = [...state.answeredQuestions];
    newAnsweredQuestions[state.currentQuestionIndex] = true;

    setState(prev => ({
      ...prev,
      showExplanation: true,
      score: isCorrect ? prev.score + 1 : prev.score,
      answeredQuestions: newAnsweredQuestions,
    }));
  };

  const handleNextQuestion = () => {
    if (state.currentQuestionIndex < questions.length - 1) {
      setState(prev => ({
        ...prev,
        currentQuestionIndex: prev.currentQuestionIndex + 1,
        selectedAnswer: null,
        showExplanation: false,
      }));
    } else {
      setState(prev => ({
        ...prev,
        isQuizComplete: true,
      }));
    }
  };

  const handleRestartQuiz = () => {
    setState({
      currentQuestionIndex: 0,
      selectedAnswer: null,
      showExplanation: false,
      score: 0,
      answeredQuestions: new Array(questions.length).fill(false),
      isQuizComplete: false,
    });
  };

  const getScoreMessage = () => {
    const percentage = (state.score / questions.length) * 100;
    if (percentage >= 90) return { message: "¡Excelente! 🎉", color: "text-success" };
    if (percentage >= 70) return { message: "¡Muy bien! 👏", color: "text-success" };
    if (percentage >= 50) return { message: "Buen trabajo 👍", color: "text-warning" };
    return { message: "Sigue practicando 📚", color: "text-error" };
  };

  if (state.isQuizComplete) {
    const scoreMessage = getScoreMessage();
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-primary/10 flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl border-none shadow-2xl bg-card/95 backdrop-blur">
          <CardContent className="p-8 text-center">
            <div className="mb-6">
              <Trophy className="w-20 h-20 mx-auto mb-4 text-warning animate-bounce" />
              <h2 className="text-3xl font-bold mb-2">¡Quiz Completado!</h2>
              <p className={cn("text-xl font-semibold", scoreMessage.color)}>
                {scoreMessage.message}
              </p>
            </div>
            
            <div className="mb-8">
              <div className="text-6xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
                {state.score}/{questions.length}
              </div>
              <p className="text-muted-foreground">Respuestas correctas</p>
            </div>

            <Button
              onClick={handleRestartQuiz}
              className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90"
              size="lg"
            >
              <RotateCcw className="w-5 h-5 mr-2" />
              Reintentar Quiz
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-primary/10 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Zap className="w-8 h-8 text-primary" />
              <h1 className="text-2xl font-bold">Quiz Energético</h1>
            </div>
            <div className="text-sm text-muted-foreground">
              Pregunta {state.currentQuestionIndex + 1} de {questions.length}
            </div>
          </div>
          <Progress value={progress} className="h-3" />
        </div>

        {/* Question Card */}
        <Card className="border-none shadow-2xl bg-card/95 backdrop-blur mb-6">
          <CardContent className="p-8">
            <h2 className="text-xl font-semibold mb-6 leading-relaxed">
              {currentQuestion.question}
            </h2>

            <div className="grid gap-4">
              {currentQuestion.options.map((option, index) => {
                let buttonStyle = "justify-start text-left h-auto p-4 font-medium transition-all duration-300";
                
                if (state.showExplanation) {
                  if (index === currentQuestion.correctAnswer) {
                    buttonStyle += " bg-success/20 border-success text-success-foreground hover:bg-success/30";
                  } else if (index === state.selectedAnswer && index !== currentQuestion.correctAnswer) {
                    buttonStyle += " bg-error/20 border-error text-error-foreground hover:bg-error/30";
                  } else {
                    buttonStyle += " opacity-60";
                  }
                } else {
                  if (state.selectedAnswer === index) {
                    buttonStyle += " bg-primary/20 border-primary text-primary-foreground";
                  } else {
                    buttonStyle += " hover:bg-muted/50";
                  }
                }

                return (
                  <Button
                    key={index}
                    variant="outline"
                    className={buttonStyle}
                    onClick={() => handleAnswerSelect(index)}
                    disabled={state.showExplanation}
                  >
                    <span className="mr-3 font-bold text-lg">
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span>{option}</span>
                    {state.showExplanation && (
                      <div className="ml-auto">
                        {index === currentQuestion.correctAnswer && (
                          <CheckCircle className="w-6 h-6 text-success" />
                        )}
                        {index === state.selectedAnswer && index !== currentQuestion.correctAnswer && (
                          <XCircle className="w-6 h-6 text-error" />
                        )}
                      </div>
                    )}
                  </Button>
                );
              })}
            </div>

            {/* Explanation */}
            {state.showExplanation && (
              <div className="mt-6 p-4 bg-muted/30 rounded-lg border-l-4 border-primary">
                <h4 className="font-semibold mb-2">Explicación:</h4>
                <p className="text-muted-foreground">{currentQuestion.explanation}</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-between items-center">
          <div className="text-sm text-muted-foreground">
            Puntuación: <span className="font-semibold text-primary">{state.score}/{state.currentQuestionIndex + (state.showExplanation ? 1 : 0)}</span>
          </div>
          
          <div className="flex gap-3">
            {!state.showExplanation ? (
              <Button
                onClick={handleSubmitAnswer}
                disabled={state.selectedAnswer === null}
                className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90"
                size="lg"
              >
                Confirmar Respuesta
              </Button>
            ) : (
              <Button
                onClick={handleNextQuestion}
                className="bg-gradient-to-r from-secondary to-accent hover:from-secondary/90 hover:to-accent/90"
                size="lg"
              >
                {state.currentQuestionIndex < questions.length - 1 ? 'Siguiente Pregunta' : 'Ver Resultados'}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};