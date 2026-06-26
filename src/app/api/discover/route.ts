import { camelCase } from 'lodash'
import MDNS from 'multicast-dns'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const debug = searchParams.get('debug') === 'true'
  let found = false
  const serviceInstanceNames = new Set<string>()

  // Create MDNS instance
  const mdns = MDNS()

  if (debug) {
    console.log(
      '[mDNS Discovery] Starting discovery for _home-assistant._tcp.local',
    )
  }

  const result = await new Promise((resolve) => {
    mdns.on('response', (response) => {
      // Logic from original file, adapted if necessary
      const ptrRecords = (response.answers || []).filter(
        (a) => a.type === 'PTR' && a.name === '_home-assistant._tcp.local',
      )

      ptrRecords.forEach((ptrRecord) => {
        if (ptrRecord.data) {
          const instanceName =
            typeof ptrRecord.data === 'string'
              ? ptrRecord.data
              : String(ptrRecord.data)
          serviceInstanceNames.add(instanceName)
          found = true
        }
      })

      const allRecords = [
        ...(response.answers || []),
        ...(response.additionals || []),
      ]

      for (const record of allRecords) {
        if (record.type === 'TXT') {
          const matchesInstance =
            serviceInstanceNames.size === 0 ||
            serviceInstanceNames.has(record.name) ||
            record.name === '_home-assistant._tcp.local'

          if (matchesInstance && record.data) {
            // @ts-ignore
            const buffers: Buffer[] = Array.isArray(record.data)
              ? record.data
              : [record.data]

            const data = Object.fromEntries(
              buffers
                .filter((buf) => buf && buf.length > 0)
                .map((buf) => {
                  const str = Buffer.isBuffer(buf)
                    ? buf.toString('utf-8')
                    : String(buf)
                  const [key, ...valueParts] = str.split('=')
                  const val = valueParts.join('=')

                  if (!key) return null

                  return [
                    camelCase(key),
                    val === 'True' ? true : val === 'False' ? false : val,
                  ]
                })
                .filter((entry): entry is [string, any] => entry !== null),
            )

            if (Object.keys(data).length > 0) {
              mdns.destroy()
              resolve(data)
              return
            }
          }
        }
      }
    })

    mdns.query({
      questions: [
        {
          type: 'PTR',
          name: '_home-assistant._tcp.local',
        },
      ],
    })

    setTimeout(() => {
      // Check if mdns is destroyed?
      // mdns.destroy(); // It might be destroyed already if resolved.
      // We can wrap mdns.destroy in a try/catch or check.
      try {
        mdns.destroy()
      } catch (e) {}

      if (!found) {
        resolve({})
      }
    }, 5000)
  })

  return NextResponse.json(result)
}
