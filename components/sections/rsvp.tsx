
'use client';

import { useState, type FormEvent } from 'react';
import { Reveal } from '@/components/ui/reveal';

const SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbzYcm0WdUdm6o0gJDlPQp45ftOJcO2ZHIxRGjY5M7QF8-ZVBDHedWQGM84ENiYEb7e2/exec';

type Attendance = 'yes' | 'no' | '';

export function RSVP() {
  const [name, setName] = useState('');
  const [attendance, setAttendance] = useState<Attendance>('');
  const [message, setMessage] = useState('');

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (loading) return;

    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }

    if (!attendance) {
      setError('Please select whether you will attend.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        body: new URLSearchParams({
          name: name.trim(),
          attendance,
          message: message.trim(),
        }),
      });

      setSubmitted(true);
    } catch (err) {
      console.error('RSVP submission failed:', err);
      setError('Unable to send your RSVP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="rsvp"
      className="relative isolate overflow-hidden bg-[#F8F5EB] px-5 py-16 text-[#33372D] sm:px-8 sm:py-20"
    >
      {/* Botanical details */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-12 z-0 w-[150px] opacity-[0.07] mix-blend-multiply sm:w-[190px]"
      >
        <img
          src="/images/decorations/botanical.webp"
          alt=""
          className="h-auto w-full"
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-0 z-0 w-[150px] rotate-180 opacity-[0.07] mix-blend-multiply sm:w-[190px]"
      >
        <img
          src="/images/decorations/botanical.webp"
          alt=""
          className="h-auto w-full"
        />
      </div>

      {/* RSVP Card */}

      <div className="relative z-10 mx-auto w-full max-w-[620px] border border-[#B5A36D]/35 bg-[#FFFEF8]/55 p-6 sm:p-10">

        {/* Delicate inner border */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[5px] border border-[#B5A36D]/15"
        />

        <div className="relative z-10">

          {/* Heading */}

          <Reveal className="mb-8 sm:mb-9">
            <div className="flex items-center gap-3">
              <span className="font-italiana text-[9px] tracking-[.3em] text-[#596B4D]">
                RSVP
              </span>

              <span className="h-px w-8 bg-[#B5A36D]/60" />
            </div>

            <h2 className="mt-3 font-italiana text-[32px] leading-tight text-[#33372D] sm:text-[40px]">
              Will you join us?
            </h2>

            <p className="mt-2 font-italiana text-[14px] text-[#8B9F7B] sm:text-base">
              We would love to celebrate with you.
            </p>

            <div className="mt-6 h-px w-full bg-[#B5A36D]/30" />
          </Reveal>

          {/* Success state */}

          {submitted ? (
            <Reveal className="py-10 text-center">
              <span className="text-3xl text-[#B5A36D]">
                ✧
              </span>

              <h3 className="mt-5 font-italiana text-2xl text-[#596B4D] sm:text-3xl">
                Thank you, {name}!
              </h3>

              <p className="mx-auto mt-3 max-w-sm font-italiana text-sm leading-relaxed text-[#8B9F7B] sm:text-base">
                {attendance === 'yes'
                  ? 'We are so happy you will be celebrating with us. Looking forward to seeing you!'
                  : 'Thank you for letting us know. You will be missed, and we send you our love.'}
              </p>

              <span className="mt-6 block text-xl text-[#B5A36D]">
                ♡
              </span>
            </Reveal>
          ) : (

            /* RSVP Form */

            <form
              onSubmit={handleSubmit}
              className="space-y-7 sm:space-y-8"
            >

              {/* Name */}

              <div>
                <label
                  htmlFor="rsvp-name"
                  className="mb-3 block font-italiana text-[9px] font-semibold tracking-[.2em] text-[#596B4D]"
                >
                  YOUR NAME
                </label>

                <input
                  id="rsvp-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={100}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="Enter your name"
                  className="
                    w-full border-0 border-b border-[#B5A36D]/40
                    bg-transparent px-0 py-2.5
                    font-italiana text-base text-[#33372D]
                    outline-none transition-colors
                    placeholder:text-[#B9B9A9]
                    focus:border-[#596B4D]
                  "
                />
              </div>

              {/* Attendance */}

              <fieldset>
                <legend className="mb-4 font-italiana text-[9px] font-semibold tracking-[.2em] text-[#596B4D]">
                  WILL YOU ATTEND?
                </legend>

                <div className="flex flex-wrap justify-center gap-3">

                  <button
                    type="button"
                    aria-pressed={attendance === 'yes'}
                    onClick={() => {
                      setAttendance('yes');
                      setError('');
                    }}
                    className={`
                      min-w-[135px] border px-4 py-2.5
                      font-italiana text-[9px] tracking-[.12em]
                      transition-colors duration-300
                      ${
                        attendance === 'yes'
                          ? 'border-[#596B4D] bg-[#596B4D] text-[#F8F5EB]'
                          : 'border-[#B5A36D]/50 text-[#596B4D] hover:border-[#596B4D]'
                      }
                    `}
                  >
                    JOYFULLY, YES
                  </button>

                  <button
                    type="button"
                    aria-pressed={attendance === 'no'}
                    onClick={() => {
                      setAttendance('no');
                      setError('');
                    }}
                    className={`
                      min-w-[135px] border px-4 py-2.5
                      font-italiana text-[9px] tracking-[.12em]
                      transition-colors duration-300
                      ${
                        attendance === 'no'
                          ? 'border-[#596B4D] bg-[#596B4D] text-[#F8F5EB]'
                          : 'border-[#B5A36D]/50 text-[#596B4D] hover:border-[#596B4D]'
                      }
                    `}
                  >
                    REGRETFULLY, NO
                  </button>

                </div>
              </fieldset>

              {/* Message */}

              <div>
                <label
                  htmlFor="rsvp-message"
                  className="mb-3 block font-italiana text-[9px] font-semibold tracking-[.2em] text-[#596B4D]"
                >
                  MESSAGE

                  <span className="ml-2 font-normal tracking-normal text-[#A5A28F]">
                    (OPTIONAL)
                  </span>
                </label>

                <textarea
                  id="rsvp-message"
                  name="message"
                  rows={3}
                  maxLength={1000}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Leave a little message..."
                  className="
                    w-full resize-none border border-[#B5A36D]/35
                    bg-[#FFFEF8]/50 p-3.5
                    font-italiana text-sm text-[#33372D]
                    outline-none transition-colors
                    placeholder:text-[#B9B9A9]
                    focus:border-[#596B4D]
                  "
                />
              </div>

              {/* Error message */}

              {error && (
                <p
                  role="alert"
                  className="text-center font-italiana text-sm text-red-700"
                >
                  {error}
                </p>
              )}

              {/* Submit */}

              <div className="pt-1">
                <button
                  type="submit"
                  disabled={loading}
                  className="
                    w-full border border-[#596B4D]
                    bg-[#596B4D] px-5 py-3.5
                    font-italiana text-[9px] font-semibold tracking-[.22em]
                    text-[#F8F5EB]
                    transition-colors duration-300
                    hover:bg-[#46563C]
                    disabled:cursor-not-allowed disabled:opacity-60
                    focus-visible:outline-none
                    focus-visible:ring-2 focus-visible:ring-[#8B9F7B]
                    focus-visible:ring-offset-2
                  "
                >
                  {loading ? 'SENDING...' : 'SEND RSVP'}
                </button>

                <p className="mt-5 text-center font-italiana text-[8px] tracking-[.2em] text-[#A5A28F]">
                  THANK YOU FOR LETTING US KNOW!
                </p>
              </div>

            </form>
          )}

        </div>
      </div>
    </section>
  );
}
