'use client'

import { useState } from 'react'
import { Zap, CheckCircle } from 'lucide-react'
import { supabase } from '@/lib/supabase'

const companySizes = ['1-10 employees', '10-50 employees', '50-200 employees', '200+ employees']
const currentTools = ['Spreadsheets (Excel/Google Sheets)', 'Notion / Airtable', 'Greenhouse', 'Lever', 'Workday', 'BambooHR', 'Nothing yet', 'Other']

export default function SignupPage() {
  const [form, setForm] = useState({ name: '', email: '', companySize: '', currentTool: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      if (supabase) {
        const { error: dbError } = await supabase.from('waitlist').insert({
          name: form.name,
          email: form.email,
          company_size: form.companySize,
          current_tool: form.currentTool,
        })
        if (dbError && dbError.code !== '23505') { // 23505 = unique violation
          throw dbError
        }
      } else {
        console.warn('Supabase not configured — submission logged locally only')
        console.log('Waitlist submission:', form)
      }
      setSubmitted(true)
    } catch (err) {
      console.error(err)
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">You&apos;re on the list!</h1>
          <p className="text-gray-600 text-lg mb-6">
            We&apos;ll reach out to <strong>{form.email}</strong> within 24 hours with your early access.
          </p>
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm text-left">
            <p className="text-sm font-semibold text-gray-500 mb-3">While you wait, check out the demo:</p>
            <a
              href="/demo"
              className="block w-full text-center py-3 px-6 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-[#0F4C81] to-[#00B4D8] hover:opacity-90 transition-opacity"
            >
              Explore Live Demo →
            </a>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <div className="max-w-lg mx-auto px-4 py-16">
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-[#0F4C81] to-[#00B4D8]">
              <Zap className="w-5 h-5 text-white" fill="white" />
            </div>
            <span className="text-2xl font-bold text-[#0F4C81]">HireWire</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-3">Join the waitlist</h1>
          <p className="text-gray-500">Get early access + 3 months free on Growth plan.</p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Full name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Sarah Chen"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#00B4D8] focus:ring-2 focus:ring-[#00B4D8]/20 outline-none transition-all text-gray-900"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Work email</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="sarah@company.com"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#00B4D8] focus:ring-2 focus:ring-[#00B4D8]/20 outline-none transition-all text-gray-900"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Company size</label>
              <select
                value={form.companySize}
                onChange={(e) => setForm({ ...form, companySize: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#00B4D8] focus:ring-2 focus:ring-[#00B4D8]/20 outline-none transition-all text-gray-900 bg-white"
              >
                <option value="">Select company size</option>
                {companySizes.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Current hiring tool</label>
              <select
                value={form.currentTool}
                onChange={(e) => setForm({ ...form, currentTool: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#00B4D8] focus:ring-2 focus:ring-[#00B4D8]/20 outline-none transition-all text-gray-900 bg-white"
              >
                <option value="">Select your current tool</option>
                {currentTools.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>

            {error && (
              <div className="p-3 bg-red-50 border border-red-100 rounded-xl text-sm text-red-600">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-6 rounded-xl font-semibold text-white bg-gradient-to-r from-[#0F4C81] to-[#00B4D8] hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Joining...' : 'Join Waitlist →'}
            </button>
          </form>

          <p className="text-center text-xs text-gray-400 mt-4">
            No spam. We&apos;ll email you about your early access only.
          </p>
        </div>
      </div>
    </div>
  )
}
