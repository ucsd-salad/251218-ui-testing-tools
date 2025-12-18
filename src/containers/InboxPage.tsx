import { useEffect, useState } from 'react'
import type { InboxViewState } from '../types'
import type { RequestsClient } from '../services/requestsClient'
import { InboxView } from '../components/InboxView'

type InboxPageProps = {
  client: RequestsClient
}

export function InboxPage({ client }: InboxPageProps) {
  const [state, setState] = useState<InboxViewState>({ kind: 'loading' })

  useEffect(() => {
    loadRequests()
  }, [])

  async function loadRequests() {
    setState({ kind: 'loading' })
    try {
      const items = await client.listRequests()
      setState({
        kind: 'ready',
        items,
        filter: 'all',
        sort: 'newest',
      })
    } catch (error) {
      setState({
        kind: 'error',
        message: error instanceof Error ? error.message : 'Failed to load requests',
      })
    }
  }

  function handleFilterChange(filter: 'all' | 'pending' | 'approved' | 'rejected') {
    if (state.kind === 'ready') {
      setState({ ...state, filter })
    }
  }

  function handleSortChange(sort: 'newest' | 'oldest') {
    if (state.kind === 'ready') {
      setState({ ...state, sort })
    }
  }

  async function handleApprove(id: string) {
    if (state.kind !== 'ready') return
    try {
      await client.updateStatus(id, 'approved')
      setState({
        ...state,
        items: state.items.map((item) =>
          item.id === id ? { ...item, status: 'approved' as const } : item
        ),
      })
    } catch (error) {
      // Silently ignore errors for now
    }
  }

  async function handleReject(id: string) {
    if (state.kind !== 'ready') return
    try {
      await client.updateStatus(id, 'rejected')
      setState({
        ...state,
        items: state.items.map((item) =>
          item.id === id ? { ...item, status: 'rejected' as const } : item
        ),
      })
    } catch (error) {
      // Silently ignore errors for now
    }
  }

  function handleCreate() {
    if (state.kind !== 'ready') return

    const title = prompt('Enter request title:')
    if (!title) return

    const requester = prompt('Enter requester name:')
    if (!requester) return

    const newRequest = {
      id: crypto.randomUUID(),
      title,
      requester,
      createdAt: new Date().toISOString(),
      status: 'pending' as const,
    }

    setState({
      ...state,
      items: [...state.items, newRequest],
    })
  }

  return (
    <InboxView
      state={state}
      onFilterChange={handleFilterChange}
      onSortChange={handleSortChange}
      onApprove={handleApprove}
      onReject={handleReject}
      onCreate={handleCreate}
    />
  )
}
