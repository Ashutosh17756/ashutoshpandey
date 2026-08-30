import { useCallback, useState } from "react";
import Loader from "./components/Loader";
import CustomCursor from "./components/CustomCursor";
import ScrollProgress from "./components/ScrollProgress";
import Home from "./pages/Home";

export default function App() {
  const [loading, setLoading] = useState(true);

  const handleLoaderComplete = useCallback(() => setLoading(false), []);

  return (
    <>
      <Loader onComplete={handleLoaderComplete} />
      {!loading && (
        <>
          <CustomCursor />
          <ScrollProgress />
          <Home />
        </>
      )}
    </>
  );
}
