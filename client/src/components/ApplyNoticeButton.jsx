import { toast } from 'react-hot-toast'

function ApplyNoticeButton({ className = '' }) {
  function handleApply() {
    toast('Applications will open when InternshipHub launches its application service.', {
      icon: 'ℹ️',
      duration: 4500,
    })
  }

  return (
    <button
      className={className}
      onClick={handleApply}
      type="button"
    >
      Apply now
    </button>
  )
}

export default ApplyNoticeButton
