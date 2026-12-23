# Portfolio

Color grading portfolio built with Next.js, shadcn/ui and Sanity.

Content is edited in the [Studio](https://portfolio-0l8ma75p.sanity.studio). Its
code is in [studio-portfolio](https://github.com/emmackermann/studio-portfolio).

## Development

```sh
pnpm install
pnpm dev    # http://localhost:3000
pnpm lint
pnpm build
```

`src/sanity/types.ts` is generated. After changing a query, run
`npm run typegen` in `studio-portfolio`.

## Contact form

Messages are sent with [Resend](https://resend.com) to the email address in the
Studio's site settings. Copy `.env.example` to `.env.local` and add an API key,
then set the same variables in the hosting settings.
