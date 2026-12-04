/** Display selection only: strict mode never selects the original-camera fallback while AI is requested. */
export function presentationMode({strict,wantsAI,hasFrame,safeToPresent,hasHeld,error=false}) {
  if(!strict||!wantsAI)return 'normal';
  if(hasFrame&&safeToPresent&&!error)return 'live-ai';
  return hasHeld?'held-ai':'waiting-ai';
}
