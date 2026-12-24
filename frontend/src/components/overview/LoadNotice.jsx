import { Alert } from '../ui/Alert.jsx';
import { Button } from '../ui/Button.jsx';
import { describeError } from '../../lib/api.js';

export function LoadNotice({ message, error, retry }) {
  return <Alert variant="warning" title={message}><div className="flex flex-wrap gap-3 items-center"><span>The service may be waking up. Try again in a moment.</span><Button size="sm" variant="secondary" onClick={retry}>Try again</Button></div><details className="mt-3 text-xs"><summary className="cursor-pointer">Technical details</summary>{describeError(error)}</details></Alert>;
}
