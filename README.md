This is the EnyoWebServices website, built with Next.js and static export.

## Run locally

Install dependencies, then run the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Open on a phone or tablet

1. Connect the computer and phone/tablet to the same Wi-Fi network.
2. Run `npm run dev` on the computer.
3. Find the computer's IPv4 address with `ipconfig` on Windows.
4. On the phone/tablet, open `http://<computer-ip>:3000` (for example, `http://192.168.1.36:3000`).

For production, run `npm run build` followed by `npm start`. The static server also listens on the local network.

## Environment variables

Public website, social, map, YouTube, and privacy-reference URLs are configured in `.env`.
Use `.env.example` as the template for new checkouts. Existing private integration
settings (such as the consultation form URL and analytics IDs) remain in `.env.local`;
do not commit secrets or `.env.local`.

Next.js loads `.env*` files from the project root and exposes `NEXT_PUBLIC_*` values
to the browser at build time.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
