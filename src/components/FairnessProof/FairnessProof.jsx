
import { useState } from 'react'
import { ShieldCheck, ShieldAlert, LoaderCircle } from 'lucide-react'
import { verifyCommitment } from '../../utils/fairness'

export default function FairnessProof({ proof, revealed }) {
  const [verified, setVerified] = useState(null)
  const [checking, setChecking] = useState(false)

  if (!proof) return null

  async function check() {
    if (!revealed || checking || verified !== null) return

    setChecking(true)

    try {
      const valid = await verifyCommitment(proof)
      setVerified(valid)
    } catch (error) {
      console.error('Verification error:', error)
      setVerified(false)
    } finally {
      setChecking(false)
    }
  }

  return (
    <div className="mt-6 bg-slate-800 border border-white/10 rounded-2xl p-5">
      <div className="flex items-center gap-2 mb-4">
        <ShieldCheck className="text-violet-400" size={22} />

        <h3 className="font-bold text-lg">
          Fairness verification
        </h3>
      </div>

      <p className="text-xs text-slate-400 mb-2">
        HMAC-SHA256 commitment
      </p>

      <div className="bg-slate-950 p-3 rounded-lg break-all text-xs text-violet-300">
        {proof.commitment}
      </div>

      {!revealed ? (
        <p className="mt-4 text-sm text-yellow-400">
          Computer has committed to its move. Waiting for your selection...
        </p>
      ) : (
        <>
          <div className="mt-4 text-sm text-slate-300">
            Computer move: <b>{proof.moveId}</b>
          </div>

          <div className="mt-2 text-sm text-slate-300">
            Nonce: <span className="break-all">{proof.nonce}</span>
          </div>

          <div className="mt-2 text-sm text-slate-300">
            Secret: <span className="break-all">{proof.secret}</span>
          </div>

          <button
            onClick={check}
            disabled={checking || verified !== null}
            className="mt-5 flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 px-4 py-2 rounded-xl font-bold transition"
          >
            {checking ? (
              <>
                <LoaderCircle size={18} className="animate-spin" />
                Checking...
              </>
            ) : (
              'Verify computer move'
            )}
          </button>

          {verified !== null && (
            <div className={`mt-4 flex items-center gap-2 ${
              verified ? 'text-emerald-400' : 'text-red-400'
            }`}>
              {verified ? (
                <ShieldCheck size={20} />
              ) : (
                <ShieldAlert size={20} />
              )}

              {verified
                ? 'Commitment successfully verified!'
                : 'Verification failed!'
              }
            </div>
          )}
        </>
      )}
    </div>
  )
}
