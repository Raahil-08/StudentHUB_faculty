import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center glass-card p-8 rounded-lg shadow-lg">
        <h1 className="mb-4 text-6xl font-bold bg-gradient-primary bg-clip-text text-transparent">404</h1>
        <p className="mb-4 text-xl text-foreground">Oops! Page not found</p>
        <p className="mb-6 text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <a 
          href="/faculty/submissions" 
          className="inline-flex items-center px-6 py-3 text-white bg-gradient-primary rounded-lg hover:opacity-90 transition-opacity"
        >
          Return to Faculty Dashboard
        </a>
      </div>
    </div>
  );
};

export default NotFound;
