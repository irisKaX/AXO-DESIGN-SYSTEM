import { useEffect, useId, useState } from 'react'
import { Button, Checkbox, DownloadButton, Label, Stack } from '../../design-system'
import type { DownloadStatus } from '../../design-system'
import type { DemoProps } from './types'

export function DownloadButtonDemo({ options }: DemoProps) {
  const id = useId()
  const initial = ['idle', 'downloading', 'done', 'error'].includes(options.variant)
    ? options.variant as DownloadStatus : 'idle'
  const [status, setStatus] = useState<DownloadStatus>(initial)
  const [simulate, setSimulate] = useState(false)
  const [fail, setFail] = useState(false)

  // This explicit catalog simulation is never part of the shared component.
  useEffect(() => {
    if (!simulate || status !== 'downloading') return
    const timer = setTimeout(() => setStatus(fail ? 'error' : 'done'), 3000)
    return () => clearTimeout(timer)
  }, [simulate, status, fail])

  return <Stack gap={4}>
    <DownloadButton size={options.size === 'lg' ? 'lg' : 'default'} status={status} disabled={options.disabled} onDownload={() => setStatus('downloading')} />
    <p className="max-w-lg text-sm text-muted-foreground">Simulace katalogu — žádný soubor se nestahuje. Výplň znázorňuje aktivitu, nikoli procenta. Čtverec není funkce Stop.</p>
    <p className="text-sm">Aktuální stav: <strong data-download-demo-status>{status}</strong></p>
    <Label htmlFor={`${id}-simulate`}><Checkbox id={`${id}-simulate`} checked={simulate} onCheckedChange={value => setSimulate(value === true)} />Simulovat dokončení po 3 sekundách</Label>
    <Label htmlFor={`${id}-failure`}><Checkbox id={`${id}-failure`} checked={fail} disabled={!simulate} onCheckedChange={value => setFail(value === true)} />Simulace skončí chybou</Label>
    <div className="flex flex-wrap gap-2">
      <Button type="button" variant="outline" onClick={() => setStatus('done')} disabled={status !== 'downloading'}>Dokončit ukázku</Button>
      <Button type="button" variant="outline" onClick={() => setStatus('error')} disabled={status !== 'downloading'}>Vyvolat chybu</Button>
      <Button type="button" variant="outline" onClick={() => setStatus('idle')}>Resetovat ukázku</Button>
    </div>
    <p className="max-w-lg text-sm text-muted-foreground">Pro nové přehrání resetujte ukázku a aktivujte Download. Done se samo nerozšiřuje ani neotevírá soubor.</p>
  </Stack>
}
