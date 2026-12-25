export function useAudit() {
  const isOpen = useState('audit-dialog-open', () => false)
  const context = useState('audit-dialog-context', () => 'Security audit')

  function openAudit(nextContext = 'Security audit') {
    context.value = nextContext
    isOpen.value = true
  }

  function closeAudit() {
    isOpen.value = false
  }

  return { isOpen, context, openAudit, closeAudit }
}
