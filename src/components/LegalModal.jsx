import React, { useEffect, useState } from 'react'
import { X, ShieldCheck, FileText, CheckCircle2, MessageSquare, ExternalLink, Lock } from 'lucide-react'
import { soundFx } from '../utils/audio'

export default function LegalModal({ activeTab = 'privacy', onClose, onTabChange }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'unset'
    }
  }, [onClose])

  const copyShareLink = () => {
    const url = `${window.location.origin}${window.location.pathname}#${activeTab}`
    navigator.clipboard.writeText(url)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
    soundFx.playClick()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-10 bg-neutral-950/80 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-white rounded-3xl shadow-2xl border border-neutral-200 text-neutral-900 overflow-hidden text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-5 sm:p-6 border-b border-neutral-200 bg-neutral-50/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-orange-100 border border-orange-200 flex items-center justify-center text-[#ea580c]">
              {activeTab === 'privacy' ? (
                <ShieldCheck className="w-5 h-5" />
              ) : (
                <FileText className="w-5 h-5" />
              )}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-display font-bold text-lg sm:text-xl text-neutral-950">
                  {activeTab === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
                </h2>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> Meta Compliant
                </span>
              </div>
              <p className="text-xs text-neutral-500 font-mono">
                REACT J Software Solutions • Last Updated: September 23, 2026
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-center">
            {/* Tabs */}
            <div className="flex items-center bg-neutral-200/80 p-1 rounded-xl">
              <button
                type="button"
                onClick={() => {
                  soundFx.playClick()
                  onTabChange('privacy')
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activeTab === 'privacy'
                    ? 'bg-white text-neutral-950 shadow-sm'
                    : 'text-neutral-600 hover:text-neutral-950'
                }`}
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => {
                  soundFx.playClick()
                  onTabChange('terms')
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  activeTab === 'terms'
                    ? 'bg-white text-neutral-950 shadow-sm'
                    : 'text-neutral-600 hover:text-neutral-950'
                }`}
              >
                Terms of Service
              </button>
            </div>

            {/* Close Button */}
            <button
              type="button"
              onClick={() => {
                soundFx.playClick()
                onClose()
              }}
              className="w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 border border-neutral-200 flex items-center justify-center text-neutral-700 transition-all ml-1"
              aria-label="Close modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Content */}
        <div className="overflow-y-auto p-5 sm:p-8 sm:py-6 space-y-8 text-neutral-700 leading-relaxed text-sm selection:bg-orange-100 selection:text-orange-900">
          {activeTab === 'privacy' ? (
            /* PRIVACY POLICY CONTENT */
            <div className="space-y-6">
              <div className="p-4 rounded-2xl bg-orange-50/70 border border-orange-200/70 text-neutral-800 text-xs sm:text-sm">
                <p className="leading-relaxed">
                  Welcome to <strong>REACT J Software Solutions</strong> (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;). We provide website development, mobile application development, UI/UX design, digital marketing solutions, and automated communication tools. This Privacy Policy describes how we collect, use, disclose, and protect your personal information when you visit our website (
                  <a href="https://www.reactj.com" target="_blank" rel="noopener noreferrer" className="text-[#ea580c] font-semibold underline">
                    https://www.reactj.com
                  </a>
                  ), communicate with us via WhatsApp, or engage our digital services.
                </p>
              </div>

              {/* Section 1 */}
              <div className="border border-neutral-200 rounded-2xl p-5 bg-white shadow-xs">
                <h3 className="font-display font-bold text-base text-neutral-950 mb-3 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-neutral-900 text-white text-xs flex items-center justify-center font-mono">1</span>
                  Information We Collect
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 mb-3">
                  We collect information that you directly provide to us as well as data gathered automatically through our digital platforms:
                </p>
                <div className="space-y-2.5 text-xs sm:text-sm">
                  <div className="p-2.5 rounded-xl bg-neutral-50 border border-neutral-100">
                    <span className="font-semibold text-neutral-900">Direct Contact Information:</span> Name, email address, phone number, billing address, and company details when you submit forms, request quotes, or sign service contracts.
                  </div>
                  <div className="p-2.5 rounded-xl bg-emerald-50/50 border border-emerald-100">
                    <span className="font-semibold text-emerald-950 flex items-center gap-1.5 mb-1">
                      <MessageSquare className="w-3.5 h-3.5 text-emerald-600" /> WhatsApp &amp; Messaging Data:
                    </span>
                    Phone number, sender profile name, conversation history, delivery status receipts, and message content exchanged through our automated WhatsApp Business Cloud API integration.
                  </div>
                  <div className="p-2.5 rounded-xl bg-neutral-50 border border-neutral-100">
                    <span className="font-semibold text-neutral-900">Project &amp; Technical Assets:</span> Design briefs, credentials, source materials, media assets, and analytics data provided by clients for web/app development and digital marketing campaigns.
                  </div>
                  <div className="p-2.5 rounded-xl bg-neutral-50 border border-neutral-100">
                    <span className="font-semibold text-neutral-900">Technical &amp; Usage Data:</span> IP address, browser type, operating system, referral URLs, page views, and timestamps gathered automatically via cookies and web analytics tools.
                  </div>
                </div>
              </div>

              {/* Section 2 */}
              <div className="border border-neutral-200 rounded-2xl p-5 bg-white shadow-xs">
                <h3 className="font-display font-bold text-base text-neutral-950 mb-3 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-neutral-900 text-white text-xs flex items-center justify-center font-mono">2</span>
                  How We Use Your Information
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 mb-3">
                  We process your personal information for the following business purposes:
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-neutral-700">
                  <li>Delivering, designing, and maintaining website, app development, UI/UX, and digital marketing deliverables.</li>
                  <li>Sending automated transactional alerts, project status updates, quotes, and customer support messages via WhatsApp Business API and email.</li>
                  <li>Invoicing, payment processing, and accounting compliance.</li>
                  <li>Improving website performance, technical functionality, and user experience.</li>
                  <li>Preventing security threats, fraud, and unauthorized system access.</li>
                </ul>
              </div>

              {/* Section 3 */}
              <div className="border border-emerald-200 rounded-2xl p-5 bg-emerald-50/30 shadow-xs">
                <h3 className="font-display font-bold text-base text-emerald-950 mb-3 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-emerald-700 text-white text-xs flex items-center justify-center font-mono">3</span>
                  WhatsApp Messaging Policy &amp; Consent
                </h3>
                <div className="space-y-2.5 text-xs sm:text-sm">
                  <div className="p-2.5 rounded-xl bg-white border border-emerald-200">
                    <span className="font-semibold text-emerald-950">Opt-In:</span> We only initiate WhatsApp communications if you have explicitly opted in via our website forms, service agreements, or by directly contacting our official WhatsApp business number.
                  </div>
                  <div className="p-2.5 rounded-xl bg-white border border-emerald-200">
                    <span className="font-semibold text-emerald-950">Types of Messages:</span> Automated communications may include service notifications, appointment confirmations, project milestones, and account support.
                  </div>
                  <div className="p-2.5 rounded-xl bg-white border border-emerald-200">
                    <span className="font-semibold text-emerald-950">Opt-Out:</span> You may stop receiving WhatsApp communications at any time by replying <strong>STOP</strong>, <strong>UNSUBSCRIBE</strong>, or contacting support directly.
                  </div>
                </div>
              </div>

              {/* Section 4 */}
              <div className="border border-neutral-200 rounded-2xl p-5 bg-white shadow-xs">
                <h3 className="font-display font-bold text-base text-neutral-950 mb-3 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-neutral-900 text-white text-xs flex items-center justify-center font-mono">4</span>
                  Data Sharing and Third-Party Processors
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 mb-3">
                  We do not sell, rent, or trade your personal data. We only share information with trusted third-party service providers essential to our operations:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm">
                  <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-200">
                    <span className="font-semibold text-neutral-950 block mb-1">Cloud &amp; Infrastructure Providers</span>
                    Hosting, database, and serverless compute platforms (e.g., Vercel, cloud storage).
                  </div>
                  <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-200">
                    <span className="font-semibold text-neutral-950 block mb-1">Communication Infrastructure</span>
                    Meta Platforms, Inc. (WhatsApp Cloud API) to route and deliver automated chat messages.
                  </div>
                  <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-200">
                    <span className="font-semibold text-neutral-950 block mb-1">Payment Gateways</span>
                    Authorized payment processors to handle secure billing transactions.
                  </div>
                  <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-200">
                    <span className="font-semibold text-neutral-950 block mb-1">Legal Requirements</span>
                    When required to comply with court orders, regulatory inquiries, or relevant local/international laws.
                  </div>
                </div>
              </div>

              {/* Section 5 & 6 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-neutral-200 rounded-2xl p-5 bg-white shadow-xs">
                  <h3 className="font-display font-bold text-base text-neutral-950 mb-2 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-neutral-900 text-white text-xs flex items-center justify-center font-mono">5</span>
                    Data Security &amp; Storage
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                    We employ industry-standard security protocols, including HTTPS encryption, restricted API authentication tokens, and secure database storage, to safeguard your data against unauthorized disclosure, alteration, or deletion.
                  </p>
                </div>

                <div className="border border-neutral-200 rounded-2xl p-5 bg-white shadow-xs">
                  <h3 className="font-display font-bold text-base text-neutral-950 mb-2 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-neutral-900 text-white text-xs flex items-center justify-center font-mono">6</span>
                    User Rights
                  </h3>
                  <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-neutral-600">
                    <li>Access the personal data we hold about you.</li>
                    <li>Request correction of incomplete or outdated information.</li>
                    <li>Request deletion of your personal records, subject to legal and accounting record-keeping obligations.</li>
                  </ul>
                </div>
              </div>

              {/* Section 7 */}
              <div className="border border-orange-200 rounded-2xl p-5 bg-orange-50/50 shadow-xs">
                <h3 className="font-display font-bold text-base text-neutral-950 mb-2 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-[#ea580c] text-white text-xs flex items-center justify-center font-mono">7</span>
                  Contact Us
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 mb-3">
                  For privacy enquiries, data deletion requests, or questions regarding this policy:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                  <div className="p-2 rounded-lg bg-white border border-orange-200">
                    <strong>Company:</strong> REACT J Software Solutions
                  </div>
                  <div className="p-2 rounded-lg bg-white border border-orange-200">
                    <strong>Website:</strong>{' '}
                    <a href="https://www.reactj.com" target="_blank" rel="noopener noreferrer" className="text-[#ea580c] underline">
                      https://www.reactj.com
                    </a>
                  </div>
                  <div className="p-2 rounded-lg bg-white border border-orange-200">
                    <strong>Email:</strong>{' '}
                    <a href="mailto:hr@reactj.com" className="text-[#ea580c] underline">
                      hr@reactj.com
                    </a>
                  </div>
                  <div className="p-2 rounded-lg bg-white border border-orange-200">
                    <strong>Location:</strong> Hyderabad, Telangana, India
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* TERMS OF SERVICE CONTENT */
            <div className="space-y-6">
              <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200/70 text-neutral-800 text-xs sm:text-sm">
                <p className="leading-relaxed">
                  These Terms of Service (&quot;Terms&quot;) constitute a legally binding agreement between <strong>REACT J Software Solutions</strong> (&quot;Company,&quot; &quot;we,&quot; &quot;us&quot;) and any individual or entity (&quot;Client,&quot; &quot;User,&quot; or &quot;you&quot;) accessing our website (
                  <a href="https://www.reactj.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 font-semibold underline">
                    https://www.reactj.com
                  </a>
                  ) or contracting our professional services.
                </p>
                <p className="mt-2 text-neutral-600 text-xs">
                  By accessing our website, engaging our services, or messaging our automated systems, you acknowledge that you have read, understood, and agreed to these Terms.
                </p>
              </div>

              {/* Section 1 */}
              <div className="border border-neutral-200 rounded-2xl p-5 bg-white shadow-xs">
                <h3 className="font-display font-bold text-base text-neutral-950 mb-3 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-neutral-900 text-white text-xs flex items-center justify-center font-mono">1</span>
                  Scope of Services
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 mb-3">
                  REACT J Software Solutions provides professional technology services, including:
                </p>
                <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-neutral-700 mb-3">
                  <li>Custom Website Development &amp; Web Application Engineering</li>
                  <li>Mobile Application Development (iOS, Android, Cross-Platform)</li>
                  <li>UI/UX Design, Prototyping, and Design System Architecture</li>
                  <li>Digital Marketing, Search Engine Optimization (SEO), and Growth Campaigns</li>
                  <li>Automated Business Messaging &amp; System Integrations</li>
                </ul>
                <p className="text-xs text-neutral-500 italic">
                  Specific deliverables, project timelines, and commercial payment milestones will be outlined in individual Statements of Work (SOW) or formal client proposals.
                </p>
              </div>

              {/* Section 2 */}
              <div className="border border-neutral-200 rounded-2xl p-5 bg-white shadow-xs">
                <h3 className="font-display font-bold text-base text-neutral-950 mb-3 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-neutral-900 text-white text-xs flex items-center justify-center font-mono">2</span>
                  Client Responsibilities &amp; Materials
                </h3>
                <div className="space-y-2.5 text-xs sm:text-sm">
                  <div className="p-2.5 rounded-xl bg-neutral-50 border border-neutral-100">
                    <span className="font-semibold text-neutral-900">Assets &amp; Content:</span> The Client is responsible for supplying all required project assets (logos, branding guidelines, content copy, third-party API credentials, and product data) in a timely manner.
                  </div>
                  <div className="p-2.5 rounded-xl bg-neutral-50 border border-neutral-100">
                    <span className="font-semibold text-neutral-900">Rights Ownership:</span> The Client warrants that all assets provided do not infringe on any third-party copyrights, trademarks, or proprietary rights.
                  </div>
                  <div className="p-2.5 rounded-xl bg-neutral-50 border border-neutral-100">
                    <span className="font-semibold text-neutral-900">Approvals:</span> Delay in milestone review and sign-off may result in corresponding extensions to scheduled project delivery dates.
                  </div>
                </div>
              </div>

              {/* Section 3 */}
              <div className="border border-neutral-200 rounded-2xl p-5 bg-white shadow-xs">
                <h3 className="font-display font-bold text-base text-neutral-950 mb-3 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-neutral-900 text-white text-xs flex items-center justify-center font-mono">3</span>
                  Intellectual Property Rights
                </h3>
                <div className="space-y-2.5 text-xs sm:text-sm">
                  <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-100">
                    <span className="font-semibold text-neutral-900 block mb-1">Final Deliverables:</span>
                    Upon complete receipt of all project fees, ownership of bespoke source code, visual layouts, and graphics developed specifically for the Client will transfer to the Client.
                  </div>
                  <div className="p-3 rounded-xl bg-neutral-50 border border-neutral-100">
                    <span className="font-semibold text-neutral-900 block mb-1">Pre-Existing Frameworks:</span>
                    REACT J Software Solutions retains all rights to its pre-existing code libraries, developer utilities, proprietary starter templates, and general technical methodologies used during development.
                  </div>
                </div>
              </div>

              {/* Section 4 */}
              <div className="border border-emerald-200 rounded-2xl p-5 bg-emerald-50/30 shadow-xs">
                <h3 className="font-display font-bold text-base text-emerald-950 mb-3 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-emerald-700 text-white text-xs flex items-center justify-center font-mono">4</span>
                  WhatsApp &amp; Automated Communications
                </h3>
                <div className="space-y-2 text-xs sm:text-sm text-neutral-700">
                  <p>By providing your phone number on our website or communicating with our official business line, you consent to receive customer support, transaction notifications, and project updates via WhatsApp.</p>
                  <p>You agree not to use our messaging channels to transmit abusive, unlawful, obscene, or fraudulent messages.</p>
                  <p>We reserve the right to block numbers or terminate automated services for users violating platform communication guidelines.</p>
                </div>
              </div>

              {/* Section 5 & 6 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-neutral-200 rounded-2xl p-5 bg-white shadow-xs">
                  <h3 className="font-display font-bold text-base text-neutral-950 mb-2 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-neutral-900 text-white text-xs flex items-center justify-center font-mono">5</span>
                    Payments, Fees &amp; Invoicing
                  </h3>
                  <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-neutral-600">
                    <li>Payments must be remitted according to the payment schedule defined in the applicable project quotation or invoice.</li>
                    <li>Advance deposits and initial milestone payments are non-refundable once work has officially commenced.</li>
                    <li>Any applicable government taxes (including GST where required) will be itemized on invoices and borne by the Client.</li>
                  </ul>
                </div>

                <div className="border border-neutral-200 rounded-2xl p-5 bg-white shadow-xs">
                  <h3 className="font-display font-bold text-base text-neutral-950 mb-2 flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-neutral-900 text-white text-xs flex items-center justify-center font-mono">6</span>
                    Warranties &amp; Limitation of Liability
                  </h3>
                  <div className="space-y-2 text-xs sm:text-sm text-neutral-600">
                    <p><strong>Service Quality:</strong> We build software to industry best practices and will deliver a defined bug-fix warranty period post-deployment as stated in the project contract.</p>
                    <p><strong>Third-Party Platforms:</strong> We are not liable for outages, policy adjustments, price changes, or API deprecations imposed by third-party platforms (e.g., Meta/WhatsApp, hosting providers, Google, payment processors).</p>
                    <p><strong>Maximum Liability:</strong> Total cumulative liability is strictly limited to the amount paid by the Client for the specific service in dispute.</p>
                  </div>
                </div>
              </div>

              {/* Section 7, 8, 9 */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="border border-neutral-200 rounded-2xl p-4 bg-white shadow-xs">
                  <h4 className="font-bold text-xs uppercase tracking-wider text-neutral-900 mb-1.5 flex items-center gap-1.5">
                    <span className="w-4 h-4 rounded bg-neutral-800 text-white text-[10px] flex items-center justify-center font-mono">7</span>
                    Termination
                  </h4>
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    Either party may terminate upon written notice if the other breaches a material obligation and fails to remedy within 14 days. Client remains obligated for work completed.
                  </p>
                </div>
                <div className="border border-neutral-200 rounded-2xl p-4 bg-white shadow-xs">
                  <h4 className="font-bold text-xs uppercase tracking-wider text-neutral-900 mb-1.5 flex items-center gap-1.5">
                    <span className="w-4 h-4 rounded bg-neutral-800 text-white text-[10px] flex items-center justify-center font-mono">8</span>
                    Governing Law
                  </h4>
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    Governed by the laws of India. Exclusive jurisdiction rests with competent courts in Hyderabad, Telangana, India.
                  </p>
                </div>
                <div className="border border-neutral-200 rounded-2xl p-4 bg-white shadow-xs">
                  <h4 className="font-bold text-xs uppercase tracking-wider text-neutral-900 mb-1.5 flex items-center gap-1.5">
                    <span className="w-4 h-4 rounded bg-neutral-800 text-white text-[10px] flex items-center justify-center font-mono">9</span>
                    Modifications
                  </h4>
                  <p className="text-xs text-neutral-600 leading-relaxed">
                    We reserve the right to revise these terms periodically. Updated versions will be published directly to this URL.
                  </p>
                </div>
              </div>

              {/* Section 10 */}
              <div className="border border-blue-200 rounded-2xl p-5 bg-blue-50/50 shadow-xs">
                <h3 className="font-display font-bold text-base text-neutral-950 mb-2 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-blue-600 text-white text-xs flex items-center justify-center font-mono">10</span>
                  Contact Information
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                  <div className="p-2 rounded-lg bg-white border border-blue-200">
                    <strong>Company:</strong> REACT J Software Solutions
                  </div>
                  <div className="p-2 rounded-lg bg-white border border-blue-200">
                    <strong>Website:</strong>{' '}
                    <a href="https://www.reactj.com" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">
                      https://www.reactj.com
                    </a>
                  </div>
                  <div className="p-2 rounded-lg bg-white border border-blue-200">
                    <strong>Email:</strong>{' '}
                    <a href="mailto:hr@reactj.com" className="text-blue-600 underline">
                      hr@reactj.com
                    </a>
                  </div>
                  <div className="p-2 rounded-lg bg-white border border-blue-200">
                    <strong>Location:</strong> Hyderabad, Telangana, India
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer Bar */}
        <div className="p-4 sm:px-6 border-t border-neutral-200 bg-neutral-50/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-neutral-500 font-mono">
            <Lock className="w-3.5 h-3.5 text-neutral-400" />
            <span>Official Legal Documentation of reactj.com</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={copyShareLink}
              className="px-3 py-1.5 rounded-lg border border-neutral-300 bg-white hover:bg-neutral-100 text-neutral-700 font-mono text-xs flex items-center gap-1.5 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>{copied ? 'Link Copied!' : 'Copy Direct Link'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundFx.playClick()
                onClose()
              }}
              className="px-4 py-1.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-white font-semibold transition-colors"
            >
              I Understand &amp; Close
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
