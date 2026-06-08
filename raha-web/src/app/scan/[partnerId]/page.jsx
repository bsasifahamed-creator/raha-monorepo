'use client'

import { useEffect, useRef, useState } from 'react'
import { useParams } from 'next/navigation'
import Image from 'next/image'
import {
  QrCode,
  CheckCircle2,
  AlertTriangle,
  Loader2,
  X,
  Camera,
  Building,
  User,
  Sparkles,
  Calendar
} from 'lucide-react'

import {
  makeGeneralGETCall,
  makeGeneralPOSTCall
} from '@/helpers/api/api-call-handlers-client'
import partnerApi from '@/api/partner'
import customerApi from '@/api/customer'

export default function PartnerScannerPage() {
  const { partnerId } = useParams()

  // App States
  const [partner, setPartner] = useState(null)
  const [loadingPartner, setLoadingPartner] = useState(true)
  const [scannerActive, setScannerActive] = useState(false)
  const [markingVisit, setMarkingVisit] = useState(false)
  const [scanResult, setScanResult] = useState(null) // null, 'success', 'error'
  const [scannedCustomer, setScannedCustomer] = useState(null)
  const [errorMessage, setErrorMessage] = useState('')

  // Scanner Refs
  const videoRef = useRef(null)
  const scannerRef = useRef(null)
  const isProcessingRef = useRef(false)

  // Fetch Partner details on mount
  useEffect(() => {
    if (!partnerId) return

    makeGeneralGETCall({
      urlPath: partnerApi.detail,
      reqBody: { id: partnerId },
      successCallBack: (res) => {
        setPartner(res?.data)
        setLoadingPartner(false)
      },
      errorCallBack: () => {
        setLoadingPartner(false)
      }
    })
  }, [partnerId])

  // Cleanup scanner on unmount
  useEffect(() => {
    return () => stopScanner()
  }, [])

  const startScanner = async () => {
    setScanResult(null)
    setErrorMessage('')
    setScannerActive(true)
    isProcessingRef.current = false

    // Wait for video element to mount
    setTimeout(async () => {
      try {
        const videoEl = videoRef.current
        if (!videoEl) {
          stopScanner()
          return
        }

        const QrScanner = (await import('qr-scanner')).default

        const scanner = new QrScanner(
          videoEl,
          (result) => handleQrCodeScanned(result.data),
          {
            preferredCamera: 'environment',
            highlightScanRegion: false,
            highlightCodeOutline: false,
            returnDetailedScanResult: true
          }
        )

        scannerRef.current = scanner
        await scanner.start()
      } catch (err) {
        console.error('Failed to start scanner:', err)
        setErrorMessage(
          'Camera access failed. Please enable permissions and try again.'
        )
        setScannerActive(false)
      }
    }, 100)
  }

  const stopScanner = () => {
    if (scannerRef.current) {
      try {
        scannerRef.current.stop()
        scannerRef.current.destroy()
      } catch {}
      scannerRef.current = null
    }

    if (videoRef.current) {
      videoRef.current.srcObject = null
    }

    setScannerActive(false)
  }

  const handleQrCodeScanned = async (scannedText) => {
    // Guard against multiple rapid-fire callbacks
    if (isProcessingRef.current) return
    isProcessingRef.current = true

    try {
      if (!scannedText) {
        setErrorMessage('No QR code content detected.')
        setScanResult('error')
        isProcessingRef.current = false
        return
      }

      let text = scannedText.trim()
      let customerId = text

      // Extract ID from URL (e.g. https://daman4less.com/verify/69f1e48dcd982336bed50c76)
      try {
        const url = new URL(text)
        const pathSegments = url.pathname.split('/').filter(Boolean)
        const verifyIdx = pathSegments.indexOf('verify')
        if (verifyIdx !== -1 && pathSegments[verifyIdx + 1]) {
          customerId = pathSegments[verifyIdx + 1]
        }
      } catch {
        // Not a URL — try regex fallback
        const verifyMatch = text.match(/\/verify\/([0-9a-fA-F]{24})/i)
        if (verifyMatch) {
          customerId = verifyMatch[1]
        }
      }

      // Final validation — must be a 24-char hex string (MongoDB ObjectId)
      const hex24Regex = /^[0-9a-fA-F]{24}$/

      if (!hex24Regex.test(customerId)) {
        const fallback = text.match(/[0-9a-fA-F]{24}/)

        if (fallback) {
          customerId = fallback[0]
        } else {
          setErrorMessage(
            'Invalid QR Code. Please scan a valid membership card.'
          )
          setScanResult('error')
          isProcessingRef.current = false
          return
        }
      }

      // Stop scanner after valid parse
      stopScanner()
      markVisit(customerId)
    } catch (err) {
      console.error('Error parsing QR code:', err)
      setErrorMessage('Failed to parse QR code. Please try again.')
      setScanResult('error')
      isProcessingRef.current = false
    }
  }

  const markVisit = async (customerId) => {
    setMarkingVisit(true)

    try {
      await makeGeneralPOSTCall({
        urlPath: customerApi.markVisit,
        reqBody: {
          customerId,
          partnerId
        },
        successCallBack: (res) => {
          setScannedCustomer(res?.data || { customerId })
          setScanResult('success')
          setMarkingVisit(false)
        },
        errorCallBack: (err) => {
          setErrorMessage(
            err?.message || 'Failed to mark visit. Please try again.'
          )
          setScanResult('error')
          setMarkingVisit(false)
        }
      })
    } catch (err) {
      console.error('Error during markVisit call:', err)
      setErrorMessage(
        err?.message ||
          err?.response?.data?.message ||
          'A network error occurred. Please try again.'
      )
      setScanResult('error')
      setMarkingVisit(false)
    }
  }

  const handleScanAgain = () => {
    setScanResult(null)
    setScannedCustomer(null)
    setErrorMessage('')
    startScanner()
  }

  if (loadingPartner) {
    return (
      <div className='flex min-h-screen flex-col items-center justify-center bg-[#050505] px-4 text-white'>
        <Loader2 className='h-10 w-10 animate-spin text-[#AF5BBC]' />
        <p className='font-cygre-medium mt-4 text-white/60'>
          Loading partner details...
        </p>
      </div>
    )
  }

  return (
    <main className='font-cygre-book flex min-h-screen flex-col bg-[#050505] text-white'>
      {/* Top Header */}
      <header className='sticky top-0 z-50 border-b border-white/5 bg-[#0a0a0a] px-6 py-4 shadow-lg backdrop-blur-md'>
        <div className='mx-auto flex max-w-md items-center justify-between'>
          <div className='flex items-center gap-3'>
            <div className='flex h-10 w-10 items-center justify-center rounded-xl border border-[#AF5BBC]/20 bg-gradient-to-br from-[#AF5BBC]/20 to-[#543B95]/5 shadow-[0_0_15px_rgba(175,91,188,0.1)]'>
              <Building className='h-5 w-5 text-[#AF5BBC]' />
            </div>
            <div>
              <h1 className='font-cygre-semibold text-base leading-tight tracking-wide text-white'>
                {partner?.name || 'Partner'}
              </h1>
              <p className='font-cygre-semibold text-[10px] tracking-wider text-[#AF5BBC]/80 uppercase'>
                Record Visit
              </p>
            </div>
          </div>
          <Image
            src='/assets/logos/Raha-Logo.png'
            width={75}
            height={25}
            alt='Raha'
            className='h-auto w-16 object-contain'
          />
        </div>
      </header>

      {/* Main Content Area */}
      <div className='mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center px-4 py-8'>
        {/* State 1: Visit Marked Successfully */}
        {scanResult === 'success' && (
          <div className='animate-in fade-in zoom-in w-full space-y-6 text-center duration-300'>
            <div className='relative mx-auto h-28 w-28'>
              <div className='absolute inset-0 rounded-full'></div>
              <div className='relative flex h-full w-full items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10 shadow-[0_0_40px_rgba(16,185,129,0.2)]'>
                <CheckCircle2 className='h-16 w-16 text-emerald-400' />
              </div>
            </div>

            <div className='space-y-2'>
              <h2 className='font-cygre-semibold text-3xl tracking-tight text-emerald-400'>
                Visit Recorded
              </h2>
              <p className='font-cygre-medium text-white/60'>
                The member's visit has been recorded successfully.
              </p>
            </div>

            {/* Member Card Summary */}
            <div className='space-y-4 overflow-hidden rounded-2xl border border-white/5 bg-[#0d0d0d] p-5 text-left shadow-xl'>
              <div className='flex items-center gap-2 border-b border-white/5 pb-3'>
                <Sparkles className='h-4 w-4 text-[#AF5BBC]' />
                <span className='font-cygre-semibold text-xs tracking-widest text-white/50 uppercase'>
                  Member Details
                </span>
              </div>

              <div className='space-y-3'>
                <div className='flex items-center justify-between'>
                  <div className='flex items-center gap-2 text-sm text-white/40'>
                    <User className='h-4 w-4' />
                    <span>Member ID</span>
                  </div>
                  <span className='rounded border border-white/5 bg-white/5 px-2 py-1 font-mono text-xs text-white/80'>
                    {scannedCustomer?.customer?.slice(-8).toUpperCase() ||
                      'N/A'}
                  </span>
                </div>
                {scannedCustomer?.planName && (
                  <div className='flex items-center justify-between'>
                    <div className='flex items-center gap-2 text-sm text-white/40'>
                      <Sparkles className='h-4 w-4' />
                      <span>Membership Plan</span>
                    </div>
                    <span className='font-cygre-semibold rounded-full border border-[#AF5BBC]/20 bg-[#AF5BBC]/10 px-3 py-1 text-sm tracking-wider text-[#AF5BBC] uppercase'>
                      {scannedCustomer?.planName}
                    </span>
                  </div>
                )}
                <div className='flex items-center justify-between'>
                  <div className='flex items-center gap-2 text-sm text-white/40'>
                    <Calendar className='h-4 w-4' />
                    <span>Visit Time</span>
                  </div>
                  <span className='font-cygre-medium text-sm text-white/80'>
                    {new Date(
                      scannedCustomer?.visitDate || Date.now()
                    ).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={handleScanAgain}
              className='font-cygre-semibold w-full rounded-xl border border-white/20 bg-[linear-gradient(to_left,#AF5BBC,#543B95)] py-4 text-base text-white shadow-[0_4px_20px_rgba(175,91,188,0.2)] transition-all hover:opacity-90 active:scale-[0.98]'
            >
              Scan Next Card
            </button>
          </div>
        )}

        {/* State 2: Scan Error / Plan Expired */}
        {scanResult === 'error' && (
          <div className='animate-in fade-in zoom-in w-full space-y-6 text-center duration-300'>
            <div className='relative mx-auto h-28 w-28'>
              <div className='absolute inset-0 animate-pulse rounded-full bg-red-500/20'></div>
              <div className='relative flex h-full w-full items-center justify-center rounded-full border border-red-500/30 bg-red-500/10 shadow-[0_0_40px_rgba(239,68,68,0.2)]'>
                <AlertTriangle className='h-16 w-16 text-red-500' />
              </div>
            </div>

            <div className='space-y-2'>
              <h2 className='font-cygre-semibold text-3xl tracking-tight text-red-500'>
                Visit Failed
              </h2>
              <p className='font-cygre-semibold mx-auto max-w-xs text-lg text-white/70'>
                {errorMessage}
              </p>
            </div>

            <div className='flex flex-col gap-3 pt-4'>
              <button
                onClick={handleScanAgain}
                className='font-cygre-semibold w-full rounded-xl bg-white py-4 text-base text-black transition-all hover:bg-neutral-100 active:scale-[0.98]'
              >
                Try Scanning Again
              </button>
            </div>
          </div>
        )}

        {/* State 3: Active Scanner */}
        <div
          className={`w-full flex-col items-center space-y-6 duration-200 ${
            scannerActive && !scanResult ? 'animate-in fade-in flex' : 'hidden'
          }`}
        >
          <div className='space-y-1 text-center'>
            <h2 className='font-cygre-semibold text-lg text-white'>
              Scan Card QR Code
            </h2>
            <p className='text-xs text-white/50'>
              Place the QR code inside the scanner frame
            </p>
          </div>

          {/* Scanning Container */}
          <div className='relative flex aspect-square w-full max-w-[320px] items-center justify-center overflow-hidden rounded-3xl border-2 border-white/10 bg-black/40 shadow-2xl'>
            <video
              ref={videoRef}
              className='h-full w-full object-cover'
              playsInline
              muted
            />

            {/* Scan HUD Overlay */}
            <div className='pointer-events-none absolute inset-0 flex flex-col justify-between p-6'>
              <div className='flex justify-between'>
                <div className='h-8 w-8 rounded-tl-xl border-t-4 border-l-4 border-[#AF5BBC]'></div>
                <div className='h-8 w-8 rounded-tr-xl border-t-4 border-r-4 border-[#AF5BBC]'></div>
              </div>
              {/* Scanning animation line */}
              <div className='h-0.5 w-full animate-bounce bg-gradient-to-r from-transparent via-[#AF5BBC] to-transparent shadow-[0_0_10px_#AF5BBC]'></div>
              <div className='flex justify-between'>
                <div className='h-8 w-8 rounded-bl-xl border-b-4 border-l-4 border-[#AF5BBC]'></div>
                <div className='h-8 w-8 rounded-br-xl border-r-4 border-b-4 border-[#AF5BBC]'></div>
              </div>
            </div>
          </div>

          {/* Cancel Button */}
          <button
            onClick={stopScanner}
            className='font-cygre-medium flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm text-white/80 transition-all hover:bg-white/10 active:scale-95'
          >
            <X className='h-4 w-4' />
            Cancel
          </button>
        </div>

        {/* State 4: Default Landing Screen */}
        {!scannerActive && !scanResult && (
          <div className='animate-in fade-in w-full space-y-8 py-4 text-center duration-300'>
            {/* Visual HUD Mock */}
            <div className='relative mx-auto flex h-32 w-32 items-center justify-center rounded-3xl border border-white/5 bg-[#0a0a0a] shadow-inner'>
              <div className='absolute -inset-1 rounded-3xl bg-gradient-to-br from-[#AF5BBC]/20 to-transparent opacity-55 blur-sm'></div>
              <QrCode className='relative h-16 w-16 text-[#AF5BBC]/90' />
            </div>

            <div className='space-y-2'>
              <h2 className='font-cygre-semibold text-2xl tracking-tight'>
                Record Customer Visit
              </h2>
              <p className='mx-auto max-w-[260px] text-sm leading-relaxed text-white/40'>
                Tap the button below to start the camera scanner and record a
                customer visit.
              </p>
            </div>

            {/* Start scan button */}
            <button
              onClick={startScanner}
              disabled={markingVisit}
              className='group font-cygre-semibold relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-2xl border border-white/20 bg-[linear-gradient(to_left,#AF5BBC,#543B95)] py-4 text-base text-white shadow-[0_4px_25px_rgba(175,91,188,0.15)] transition-all hover:opacity-90 active:scale-[0.98]'
            >
              {markingVisit ? (
                <>
                  <Loader2 className='h-5 w-5 animate-spin' />
                  <span>Processing...</span>
                </>
              ) : (
                <>
                  <Camera className='h-5 w-5 transition-transform group-hover:scale-110' />
                  <span>Open Scanner</span>
                </>
              )}
            </button>

            {/* Quick helper message */}
            <div className='inline-block rounded-xl border border-white/5 bg-white/[0.01] px-4 py-3 text-xs text-white/30'>
              Supports both physical card QR and digital mobile wallet checks.
            </div>
          </div>
        )}
      </div>

      {/* Footer Info */}
      <footer className='font-cygre-semibold border-t border-white/5 bg-[#030303] py-6 text-center text-[10px] tracking-wider text-white/30 uppercase'>
        © {new Date().getFullYear()} Raha Your Lifestyle Wallet. All rights
        reserved.
      </footer>
    </main>
  )
}
