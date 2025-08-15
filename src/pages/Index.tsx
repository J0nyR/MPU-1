import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-900 p-4 text-center">
      <div className="flex-grow flex flex-col items-center justify-center">
        <h1 className="text-4xl font-bold mb-4 text-gray-800 dark:text-gray-100">
          Marine Engineering Module
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-2xl">
          Welcome! Click the button below to view the interactive learning module for Main Propulsion Engines, complete with dual-language support.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
            <Button asChild size="lg">
              <Link to="/marine-engineering">View Module</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/syllabus">View Syllabus</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/glossary">View Glossary</Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link to="/assessment">Take Assessment</Link>
            </Button>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Index;