export default function BookCard({ book, onAccess }) {
  return (
    <div className="card p-4 flex flex-col">
      <div className="flex items-center gap-3 mb-3">
        <div className="h-14 w-14 rounded-md bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500" />
        <div>
          <div className="font-semibold text-slate-800">{book.title}</div>
          <div className="text-sm text-slate-500">by {book.author}</div>
        </div>
      </div>
      <div className="mt-auto flex items-center justify-between">
        <span className="text-sm text-slate-600">Tokens left: <span className="font-semibold">{book.tokens_remaining ?? 5}</span></span>
        {onAccess && (
          <button onClick={() => onAccess(book)} className="btn btn-secondary">Access</button>
        )}
      </div>
    </div>
  )
}
