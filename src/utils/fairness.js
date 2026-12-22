function toHex(buffer) {
  return Array.from(new Uint8Array(buffer))
    .map(byte => byte.toString(16).padStart(2, '0'))
    .join('')
}

export async function createCommitment(moveId) {
  const keyBytes = crypto.getRandomValues(new Uint8Array(32))
  const nonce = crypto.randomUUID()

  const key = await crypto.subtle.importKey(
    'raw',
    keyBytes,
    {
      name: 'HMAC',
      hash: 'SHA-256',
    },
    true,
    ['sign']
  )

  const message = new TextEncoder().encode(
    `${moveId}:${nonce}`
  )

  const signature = await crypto.subtle.sign(
    'HMAC',
    key,
    message
  )

  return {
    moveId,
    nonce,
    secret: toHex(keyBytes),
    commitment: toHex(signature),
  }
}

export async function verifyCommitment(proof) {
  try {
    const keyBytes = Uint8Array.from(
      proof.secret.match(/.{2}/g),
      byte => parseInt(byte, 16)
    )

    const key = await crypto.subtle.importKey(
      'raw',
      keyBytes,
      {
        name: 'HMAC',
        hash: 'SHA-256',
      },
      false,
      ['sign']
    )

    const message = new TextEncoder().encode(
      `${proof.moveId}:${proof.nonce}`
    )

    const signature = await crypto.subtle.sign(
      'HMAC',
      key,
      message
    )

    return toHex(signature) === proof.commitment
  } catch {
    return false
  }
}