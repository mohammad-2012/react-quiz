import { useEffect } from "react";

export default function Timer({ dispatch, secondeRemaining }) {
  const mins = Math.floor(secondeRemaining / 60);
  const seconds = secondeRemaining % 60;

  useEffect(() => {
    const id = setInterval(() => {
      dispatch({ type: "tick" });
    }, 1000);

    return () => clearInterval(id);
  }, [dispatch]);

  return (
    <div className="timer">
      {mins < 10 && "0"}
      {mins}: {seconds < 10 && "0"}
      {seconds}
    </div>
  );
}
