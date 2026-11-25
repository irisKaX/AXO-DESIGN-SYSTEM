import { useId } from 'react'
import { Grid, Stack } from '../../design-system'

export function ScrollbarDemo() {
  const id = useId()
  return <Stack gap={4}>
    <p>Nativní scrollbary s AXO Iris Purple. Zkuste kolečko, trackpad, tažení úchytu a po zaměření klávesnici. Dark / Light / System přepnete společným ovladačem katalogu.</p>
    <Grid minItemWidth="16rem" gap={6}>
      <Stack gap={2}>
        <h3 id={`${id}-vertical`} className="font-semibold">Vertikální scrollování</h3>
        <div data-scrollbar-demo="vertical" role="region" aria-labelledby={`${id}-vertical`} tabIndex={0}
          className="h-48 overflow-y-auto rounded-lg border bg-background p-4">
          {Array.from({ length: 16 }, (_, index) => <p key={index} className="border-b py-3 last:border-b-0">Demo položka {index + 1}</p>)}
        </div>
      </Stack>
      <Stack gap={2}>
        <h3 id={`${id}-horizontal`} className="font-semibold">Horizontální scrollování</h3>
        <div data-scrollbar-demo="horizontal" role="region" aria-labelledby={`${id}-horizontal`} tabIndex={0}
          className="overflow-x-auto rounded-lg border bg-background p-4">
          <div className="flex w-max gap-4">
            {Array.from({ length: 8 }, (_, index) => <div key={index} className="w-48 shrink-0 rounded-lg border bg-muted p-4">
              <p className="font-semibold">Ukázka {index + 1}</p>
              <p className="mt-2 text-sm text-muted-foreground">Demo obsah pro kontrolu nativního vodorovného scrollbaru.</p>
            </div>)}
          </div>
        </div>
      </Stack>
    </Grid>
    <p className="text-sm text-muted-foreground">Chrome / Safari / Firefox: nativní varianta thin s AXO barvou a transparentním trackem. Přesnou šířku, zaoblení, hover / active odezvu a automatické skrývání řídí prohlížeč a systém. Starší prohlížeče používají CSS fallback s limitem 6 px. Vysoký kontrast a primárně dotyková zařízení zachovávají systémový vzhled.</p>
    <a href="#components/scroll-area" className="text-sm underline">Související komponenta ScrollArea →</a>
  </Stack>
}
