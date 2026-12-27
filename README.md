# CAPTCHA Frontier

A two-minute test that asks whether you're human. It starts with traffic lights and ends with "Select every picture that misses you".

The point: a machine can guess the right picture. It can't mean it.

## Run it

```bash
npm install
npm run dev
```

It needs no keys, and nothing a visitor does leaves their device.

## Where things are

- `app/about/page.tsx`: the story behind it
- `lib/rounds.ts`: every question, picture description and reply
- `lib/certificate.ts`: the certificate's words, and how answers shape its pattern
- `lib/lace.ts`: the woven pattern
- `lib/save-certificate.ts`: the picture people save
- `public/pictures`: the pictures, named by round and position

## Pictures

- The Batman pictures in round 2 are engraved from film stills.
- The pictures in rounds 1, 3, 4 and 5 are engraved from Unsplash photos. `lib/credits.ts` lists who took which one, and the certificate page credits them.
