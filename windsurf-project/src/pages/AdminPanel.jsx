import { useState } from 'react'
import { supabase } from '../lib/supabaseClient'

export default function AdminPanel() {
  const [form, setForm] = useState({ admin_id: '', admin_name: '', admin_mobile: '', title: '', author: '', disclaimer: false })
  const [file, setFile] = useState(null)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState(null)

  const onChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    setMessage(null)

    if (!file) return setMessage({ type: 'error', text: 'Please select a PDF or ePub file.' })
    if (!form.disclaimer) return setMessage({ type: 'error', text: 'You must certify non-copyrighted content.' })
    if (!/\.(pdf|epub)$/i.test(file.name)) return setMessage({ type: 'error', text: 'Only PDF or ePub files are allowed.' })

    try {
      setLoading(true)

      const filePath = `${form.admin_id}/${Date.now()}-${file.name}`
      const { error: upErr } = await supabase.storage.from('books').upload(filePath, file, { upsert: false })
      if (upErr) throw upErr

      const { data: insertData, error: dbErr } = await supabase.from('books').insert({
        title: form.title,
        author: form.author,
        file_path: filePath,
        admin_id: form.admin_id,
        admin_name: form.admin_name,
        admin_mobile: form.admin_mobile,
        non_copyrighted: form.disclaimer,
      }).select().single()
      if (dbErr) throw dbErr

      setMessage({ type: 'success', text: `Uploaded: ${insertData.title}` })
      setForm({ admin_id: form.admin_id, admin_name: form.admin_name, admin_mobile: form.admin_mobile, title: '', author: '', disclaimer: false })
      setFile(null)
    } catch (err) {
      setMessage({ type: 'error', text: err.message })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="grid lg:grid-cols-2 gap-8">
        <div className="card p-6">
          <h2 className="text-2xl font-bold mb-4">Admin Details</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            <input name="admin_id" value={form.admin_id} onChange={onChange} placeholder="Admin ID" className="input" />
            <input name="admin_name" value={form.admin_name} onChange={onChange} placeholder="Admin Name" className="input" />
            <input name="admin_mobile" value={form.admin_mobile} onChange={onChange} placeholder="Admin Mobile" className="input" />
          </div>
        </div>

        <form onSubmit={onSubmit} className="card p-6">
          <h2 className="text-2xl font-bold mb-4">Upload Book</h2>
          <div className="grid gap-4">
            <input name="title" value={form.title} onChange={onChange} placeholder="Book Title" className="input" />
            <input name="author" value={form.author} onChange={onChange} placeholder="Book Author" className="input" />
            <input type="file" accept=".pdf,.epub" onChange={(e) => setFile(e.target.files?.[0] || null)} className="block" />

            <label className="flex items-start gap-2 text-sm">
              <input type="checkbox" name="disclaimer" checked={form.disclaimer} onChange={onChange} />
              <span>I certify this upload is non-copyrighted or I have the rights to upload.</span>
            </label>

            <button disabled={loading} className="btn btn-primary w-fit">{loading ? 'Uploading...' : 'Upload Book'}</button>
            {message && (
              <div className={`mt-2 text-sm ${message.type === 'error' ? 'text-red-600' : 'text-green-600'}`}>{message.text}</div>
            )}
          </div>
        </form>
      </div>

      <style>{`.input{ @apply w-full rounded-lg border border-slate-200 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500; }`}</style>
    </div>
  )
}
