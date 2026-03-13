export const DisableDraftMode = () => {
  return (
    <a
      href="/api/draft-mode/disable"
      className="fixed bottom-4 right-4 z-50 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors"
    >
      Disable Draft Mode
    </a>
  );
};
