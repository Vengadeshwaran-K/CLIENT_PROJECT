import { Share2, Loader2 } from 'lucide-react'

export default function ShareButton({ onClick, isGenerating }) {
  return (
    <div className="mx-4 mt-4 mb-8">
      <button
        type="button"
        onClick={onClick}
        disabled={isGenerating}
        className="w-full flex items-center justify-center gap-2 rounded-2xl bg-whatsapp active:bg-whatsapp-dark disabled:opacity-70 text-white font-bold text-base py-4 shadow-sm transition-colors duration-150 active:scale-[0.99]"
      >
        {isGenerating ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Preparing report…
          </>
        ) : (
          <>
            <Share2 className="w-5 h-5" />
            Share
          </>
        )}
      </button>
    </div>
  )
}
