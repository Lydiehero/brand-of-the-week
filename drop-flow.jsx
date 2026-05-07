/* DropFlow — orchestrator. Skips intro: starts at swipe, ends at recap. */

const DropFlow = ({ variant, surface: surfaceProp, onClose, initialSwipeState }) => {
  const [stage, setStage] = useState("swipe"); // swipe | recap
  const [decisions, setDecisions] = useState([]);
  const [swipeState, setSwipeState] = useState(initialSwipeState || { idx: 0, decisions: [], confettiKey: 0 });

  // Auto-detect surface from viewport unless explicitly fixed.
  const [auto, setAuto] = useState(() =>
    typeof window !== "undefined" && window.matchMedia("(max-width: 820px)").matches ? "mobile" : "desktop"
  );
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 820px)");
    const onChange = () => setAuto(mq.matches ? "mobile" : "desktop");
    mq.addEventListener ? mq.addEventListener("change", onChange) : mq.addListener(onChange);
    return () => mq.removeEventListener ? mq.removeEventListener("change", onChange) : mq.removeListener(onChange);
  }, []);
  const surface = surfaceProp === "mobile" || surfaceProp === "desktop" ? surfaceProp : auto;

  const finish = (d) => { setDecisions(d); setStage("recap"); };
  const restart = () => {
    setDecisions([]);
    setSwipeState({ idx: 0, decisions: [], confettiKey: 0 });
    setStage("swipe");
  };
  const back = () => {
    const progressInfo = {
      idx: swipeState.idx,
      decisions: swipeState.decisions,
      total: window.BRANDS.length,
    };
    if (typeof onClose === "function") onClose(progressInfo);
    else window.location.href = "Ankorstore Home with Drop.html";
  };

  return (
    <div style={{ position: "relative", overflow: "hidden", borderRadius: "inherit" }}>
      {stage === "swipe" && (
        <SwipeDeck variant={variant} surface={surface}
          onComplete={finish} onBackToIntro={back}
          swipeState={swipeState} setSwipeState={setSwipeState}/>
      )}
      {stage === "recap" && (
        <RecapScreen variant={variant} surface={surface}
          decisions={decisions} onRestart={restart} onClose={onClose}/>
      )}
    </div>
  );
};

window.DropFlow = DropFlow;
