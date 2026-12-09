import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 text-foreground">
      <div className="text-center">
        <h1 className="mb-4 bg-gradient-primary bg-clip-text text-6xl font-bold text-transparent">404</h1>
        <p className="mb-6 text-xl text-muted-foreground">Cette page n'existe pas.</p>
        <a href="/" className="text-primary underline underline-offset-4 hover:text-primary/80">
          Retour à l'accueil
        </a>
      </div>
    </div>
  );
};

export default NotFound;
