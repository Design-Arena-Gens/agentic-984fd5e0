"use client";

import { useState } from 'react';
import { Input } from '@/components/Input';
import { Select } from '@/components/Select';
import { useRouter } from 'next/navigation';

export default function StartPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const res = await fetch('/api/submit', { method: 'POST', body: formData });
      if (!res.ok) {
        throw new Error('Submission failed');
      }
      router.push('/thank-you');
    } catch (err: any) {
      setError(err?.message ?? 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="container-narrow py-14">
      <h1 className="text-3xl font-bold">Submit Your Details</h1>
      <p className="mt-2 text-gray-600">Please fill in your information and upload clear photos of your left and right palms.</p>

      <form onSubmit={onSubmit} className="mt-8 grid gap-5 card p-6">
        <div className="grid md:grid-cols-2 gap-5">
          <Input name="fullName" label="Full Name" required placeholder="John Doe" />
          <Input name="dob" label="Date of Birth" type="date" required />
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          <Select name="gender" label="Gender" required defaultValue="">
            <option value="" disabled>Select gender</option>
            <option>Female</option>
            <option>Male</option>
            <option>Non-binary</option>
            <option>Prefer not to say</option>
          </Select>
          <Input name="email" label="Email Address" type="email" required placeholder="you@example.com" />
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          <label className="block">
            <span className="block text-sm font-medium text-gray-700">Left Hand Photo <span className="text-gold-600">*</span></span>
            <input name="leftPalm" type="file" accept="image/*" required className="mt-1 w-full rounded-xl border border-gold-100 bg-white/60 px-4 py-2" />
          </label>
          <label className="block">
            <span className="block text-sm font-medium text-gray-700">Right Hand Photo <span className="text-gold-600">*</span></span>
            <input name="rightPalm" type="file" accept="image/*" required className="mt-1 w-full rounded-xl border border-gold-100 bg-white/60 px-4 py-2" />
          </label>
        </div>

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-red-700">{error}</div>
        )}

        <div className="pt-2">
          <button disabled={loading} type="submit" className="btn btn-primary disabled:opacity-60">
            {loading ? 'Submitting...' : 'Submit'}
          </button>
        </div>
      </form>
    </main>
  );
}
