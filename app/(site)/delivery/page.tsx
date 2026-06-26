import { client } from '@/sanity/lib/client'
import { clientDeliveriesQuery, siteSettingsQuery } from '@/sanity/lib/queries'

interface ClientDelivery {
  _id: string
  clientName: string
  eventType: string
  eventDate: string
  driveLink: string
}

export const revalidate = 0 // Always fetch fresh data from Sanity

export default async function DeliveryPage() {
  const [deliveries, settings] = await Promise.all([
    client.fetch(clientDeliveriesQuery).catch(() => []),
    client.fetch(siteSettingsQuery).catch(() => null),
  ])

  const email = settings?.email || 'info@manjuvideo.com'

  return (
    <main className="delivery-wrap section--light" aria-labelledby="delivery-title">
      <div className="container">
        {/* Header */}
        <div className="reveal">
          <p className="t-label">Your Files</p>
          <h1 className="t-display t-display-lg mt-sm" id="delivery-title">
            Client Access
          </h1>
          <p className="t-body mt-sm" style={{ maxWidth: '520px' }}>
            Find your name in the list below and click <strong>Access Files</strong> to open your delivered photos and videos. If you can't find your entry or have trouble, please contact us and we'll send the link directly.
          </p>
        </div>

        {/* CMS Instructions for Manju */}
        <div className="delivery-notice reveal mt-lg">
          <p className="t-label" style={{ marginBottom: '0.5rem', fontSize: '0.65rem' }}>
            ✏ Note for Manju Video — how to manage this list
          </p>
          <p>
            You can add, edit, or delete client access links directly from the{' '}
            <a href="/studio" style={{ textDecoration: 'underline', color: 'var(--text-dark)' }}>
              Sanity Studio Dashboard
            </a>
            . You can also toggle the &ldquo;Active / Published&rdquo; switch to hide a client's link from the site without deleting their entry.
          </p>
        </div>

        {/* Client List */}
        <div className="delivery-list reveal mt-xl" role="list" aria-label="Client file delivery list">
          {deliveries.length > 0 ? (
            deliveries.map((delivery: ClientDelivery) => {
              // Format event date (e.g. "June 2025")
              let formattedDate = ''
              if (delivery.eventDate) {
                const dateObj = new Date(delivery.eventDate)
                formattedDate = dateObj.toLocaleDateString('en-US', {
                  month: 'long',
                  year: 'numeric',
                  timeZone: 'UTC', // prevent timezone shift issues
                })
              }

              return (
                <div key={delivery._id} className="delivery-item" role="listitem">
                  <div>
                    <p className="delivery-item__name">{delivery.clientName}</p>
                    <p className="delivery-item__meta">
                      {delivery.eventType} &middot; {formattedDate}
                    </p>
                  </div>
                  <a
                    href={delivery.driveLink}
                    className="btn-primary"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Access files for ${delivery.clientName}`}
                  >
                    Access Files ↗
                  </a>
                </div>
              )
            })
          ) : (
            <div
              style={{
                padding: '3rem 0',
                textAlign: 'center',
                borderTop: '1px solid rgba(201,194,180,0.35)',
                borderBottom: '1px solid rgba(201,194,180,0.35)',
              }}
            >
              <p className="t-body" style={{ margin: 0 }}>
                No file deliveries are currently active.
              </p>
            </div>
          )}
        </div>

        {/* Contact note */}
        <div className="reveal mt-xl" style={{ paddingTop: '2rem', borderTop: '1px solid rgba(201,194,180,0.35)' }}>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: '1.75' }}>
            Can't find your files? Reach out at{' '}
            <a
              href={`mailto:${email}`}
              style={{
                color: 'var(--text-dark)',
                borderBottom: '1px solid var(--divider)',
                paddingBottom: '1px',
                transition: 'border-color 0.2s ease',
              }}
            >
              {email}
            </a>{' '}
            and we'll send your link directly.
          </p>
        </div>
      </div>
    </main>
  )
}
