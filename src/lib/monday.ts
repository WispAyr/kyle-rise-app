const MONDAY_API = 'https://api.monday.com/v2'
const API_KEY = process.env.MONDAY_API_KEY!
const BOARD_ID = process.env.MONDAY_WHITELIST_BOARD_ID!

async function mondayQuery(query: string, variables?: Record<string, any>) {
  const res = await fetch(MONDAY_API, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: API_KEY,
    },
    body: JSON.stringify({ query, variables }),
  })
  return res.json()
}

export async function createWhitelistItem(vrm: string, email: string, startDate: string, endDate: string, siteCode: string = 'KRS01') {
  const columnValues = JSON.stringify({
    text: vrm,
    text6: email,
    text7: siteCode,
    date4: { date: startDate },
    date40: { date: endDate },
    status: { label: 'Active' },
  })

  const query = `mutation { create_item(board_id: ${BOARD_ID}, item_name: "${vrm}", column_values: ${JSON.stringify(columnValues)}) { id } }`
  const result = await mondayQuery(query)
  return result?.data?.create_item?.id
}

export async function updateWhitelistStatus(itemId: string, status: string) {
  const columnValues = JSON.stringify({ status: { label: status } })
  const query = `mutation { change_multiple_column_values(board_id: ${BOARD_ID}, item_id: ${itemId}, column_values: ${JSON.stringify(columnValues)}) { id } }`
  return mondayQuery(query)
}
