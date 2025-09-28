import { useEffect, useMemo, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import BookCard from '../components/BookCard'

export default function UserPanel() {
  const [user, setUser] = useState({ user_id: '', user_name: '', user_mobile: '' })
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(false)
  const disabled = useMemo(() => !user.user_id || !user.user_name || !user.user_mobile, [user])

  const onChange = (e) => setUser((u) => ({ ...u, [e.target.name]: e.target.value }))

  const loadBooks = async () => {
    setLoading(true)
    try {
      // Join user_books with books to get tokens per user per book
      const { data, error } = await supabase
        .from('user_books')
        .select('id, tokens_remaining, book:books(id, title, author)')
        .eq('user_id', user.user_id)
        .order('updated_at', { ascending: false })
      if (error) throw error
      const mapped = (data || []).map((row) => ({
        id: row.book?.id,
        title: row.book?.title,
        author: row.book?.author,
        tokens_remaining: row.tokens_remaining,
        user_book_id: row.id,
      }))
      setBooks(mapped)
    } catch (err) {
      // eslint-disable-next-line no-alert
      alert(err.message)
    } finally {
      setLoading(false)
    }
  }

  const ensureUserBook = async (bookId) => {
    // Get or create user_books record with 5 tokens
    const { data: existing, error: selErr } = await supabase
      .from('user_books')
      .select('*')
      .eq('user_id', user.user_id)
      .eq('book_id', bookId)
      .maybeSingle()
    if (selErr) throw selErr
    if (existing) return existing
    const { data: inserted, error: insErr } = await supabase
      .from('user_books')
      .insert({ user_id: user.user_id, user_name: user.user_name, user_mobile: user.user_mobile, book_id: bookId, tokens_remaining: 5 })
      .select()
      .single()
    if (insErr) throw insErr
    return inserted
  }

  const handleAccess = async (book) => {
    try {
      const rec = await ensureUserBook(book.id)
      if (rec.tokens_remaining <= 0) {
        // eslint-disable-next-line no-alert
        alert('No tokens left for this book.')
        return
      }
      const { data, error } = await supabase
        .from('user_books')
        .update({ tokens_remaining: rec.tokens_remaining - 1 })
        .eq('id', rec.id)
        .select()
        .single()
      if (error) throw error
      setBooks((prev) => prev.map((b) => (b.id === book.id ? { ...b, tokens_remaining: data.tokens_remaining } : b)))
    } catch (err) {
      // eslint-disable-next-line no-alert
      alert(err.message)
    }
  }

  useEffect(() => {
    if (user.user_id) loadBooks()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user.user_id])

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="card p-6 mb-8">
        <h2 className="text-2xl font-bold mb-4">User Details</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          <input name="user_id" value={user.user_id} onChange={onChange} placeholder="User ID" className="input" />
          <input name="user_name" value={user.user_name} onChange={onChange} placeholder="User Name" className="input" />
          <input name="user_mobile" value={user.user_mobile} onChange={onChange} placeholder="User Mobile" className="input" />
        </div>
        <div className="mt-4">
          <button disabled={disabled || loading} onClick={loadBooks} className="btn btn-primary">{loading ? 'Loading...' : 'Load My Books'}</button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {books.length === 0 && (
          <div className="text-slate-600">No books yet. Ask admin to assign or access a book.</div>
        )}
        {books.map((b) => (
          <BookCard key={b.id} book={b} onAccess={handleAccess} />
        ))}
      </div>

      <style>{`.input{ @apply w-full rounded-lg border border-slate-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500; }`}</style>
    </div>
  )
}
