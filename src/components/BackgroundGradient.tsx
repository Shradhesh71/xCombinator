export default function BackgroundGradient() {
  return (
    <>
      {/* White Glow Effect from Bottom - Reduced Height */}
      <div className="fixed bottom-0 left-0 right-0 h-[30vh] bg-gradient-to-t from-white/8 via-white/3 to-transparent pointer-events-none z-0"></div>
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-white/8 blur-[120px] rounded-full pointer-events-none z-0"></div>
    </>
  );
}
