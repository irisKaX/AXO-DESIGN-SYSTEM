import { useId, useState } from 'react'
import { Button, Checkbox, ImageCompare, Input, Label, NativeSelect, NativeSelectOption, Stack } from '../../design-system'

export function ImageCompareDemo() {
  const id = useId()
  const [position, setPosition] = useState(50)
  const [ratio, setRatio] = useState('16 / 9')
  const [fit, setFit] = useState<'cover' | 'contain'>('cover')
  const [labels, setLabels] = useState(true)
  const [portrait, setPortrait] = useState(false)

  return <Stack gap={4} className="w-full" data-image-compare-demo>
    <div className="flex flex-wrap items-end gap-4">
      <div className="grid gap-2">
        <Label htmlFor={`${id}-ratio`}>Poměr náhledu</Label>
        <NativeSelect id={`${id}-ratio`} value={ratio} onChange={event => setRatio(event.target.value)}>
          <NativeSelectOption value="16 / 9">16:9</NativeSelectOption>
          <NativeSelectOption value="4 / 3">4:3</NativeSelectOption>
          <NativeSelectOption value="1 / 1">1:1</NativeSelectOption>
          <NativeSelectOption value="3 / 4">3:4</NativeSelectOption>
        </NativeSelect>
      </div>
      <div className="grid gap-2">
        <Label htmlFor={`${id}-fit`}>Zobrazení obrázků</Label>
        <NativeSelect id={`${id}-fit`} value={fit} onChange={event => setFit(event.target.value as 'cover' | 'contain')}>
          <NativeSelectOption value="cover">Cover — vyplnit</NativeSelectOption>
          <NativeSelectOption value="contain">Contain — celý obrázek</NativeSelectOption>
        </NativeSelect>
      </div>
      <div className="grid gap-2 w-28">
        <Label htmlFor={`${id}-position`}>Pozice (%)</Label>
        <Input id={`${id}-position`} type="number" min={0} max={100} step={1} value={Math.round(position)}
          onChange={event => { if (Number.isFinite(event.target.valueAsNumber)) setPosition(Math.min(100, Math.max(0, event.target.valueAsNumber))) }} />
      </div>
      <Button type="button" variant="outline" onClick={() => setPosition(50)}>Reset na 50 %</Button>
    </div>
    <div className="flex flex-wrap gap-4">
      <Label htmlFor={`${id}-labels`}><Checkbox id={`${id}-labels`} checked={labels} onCheckedChange={value => setLabels(value === true)} />Popisky Před / Po</Label>
      <Label htmlFor={`${id}-portrait`}><Checkbox id={`${id}-portrait`} checked={portrait} onCheckedChange={value => setPortrait(value === true)} />Odlišný poměr zdroje Po (4:5)</Label>
    </div>
    <ImageCompare
      beforeSrc={`${import.meta.env.BASE_URL}demo/image-compare/before.jpg`}
      afterSrc={`${import.meta.env.BASE_URL}demo/image-compare/${portrait ? "after-portrait.jpg" : "after.jpg"}`}
      beforeAlt="Horský masiv — černobílá méně kvalitní demo fotografie"
      afterAlt="Stejný horský masiv — barevná detailní demo fotografie"
      beforeLabel={labels ? 'Před' : undefined} afterLabel={labels ? 'Po' : undefined}
      aria-label="Porovnání demo fotografie hor" aria-describedby={`${id}-instructions`}
      getValueText={value => `${Math.round(value)} % původního obrázku`}
      value={position} onValueChange={setPosition} aspectRatio={ratio} fit={fit}
    />
    <p id={`${id}-instructions`} className="text-sm text-muted-foreground">Přetáhněte linku nebo úchyt. Klávesnice: šipky po 1 %, Shift + šipky po 10 %, Home / End pro krajní pozice. Pozici lze zadat i číselně bez tažení.</p>
    <p className="text-sm text-muted-foreground">Demo data — statické varianty fotografie od <a className="underline" href="https://unsplash.com/photos/snow-capped-mountains-with-valley-and-forest-Bkci_8qcdvQ" target="_blank" rel="noreferrer">Kalena Emsleyho / Unsplash</a>. Komponenta obrázky nekonvertuje. U rozdílných zdrojových poměrů stran sdílí oba obrázky stejný rámeček a nastavení fit; jejich obsah se automaticky nezarovnává.</p>
  </Stack>
}
