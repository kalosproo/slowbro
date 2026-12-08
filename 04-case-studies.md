# 04 Case Studies (first person, MDX)

Save each block as /content/case-studies/<slug>.mdx. Only facts from
00-content-seed.md. Keep TODO markers. No invented numbers.

---------------------------------------------------------------------
## finvace.mdx
---
slug: finvace
title: Finvace
tagline: One place for crypto, mutual funds and stocks, with the trades behind them.
stack: [React, Firebase, CoinGecko, mfapi.in, Twelve Data]
category: Fintech
live: TODO
repo: TODO
---

## The problem
My investments were spread across apps. Crypto was on one, mutual funds on
another, stocks on a third. None showed my whole portfolio, and none
remembered why I made a trade.

## What I built
Finvace pulls live prices for crypto, mutual funds and equities into a single
portfolio view. A built-in trade journal sits next to the holdings, so every
position keeps its reasoning.

## How it works
Three market-data APIs feed one normalized price layer: CoinGecko for crypto,
mfapi.in for Indian mutual fund NAVs and Twelve Data for equities. Firebase
handles auth and stores holdings and journal entries.

## Decisions I made
- One unified asset model, so adding a new asset class doesn't change the UI.
- The journal lives beside the holdings, not on a separate page, because that
  is where I actually reflect on a trade.

## Outcome
Live and iterated. TODO: add users or metrics only if real.

---------------------------------------------------------------------
## u-do.mdx
---
slug: u-do
title: U.Do
tagline: Tasks, habits, money and planning in one app, open before you sign in.
stack: [React, Firebase Auth, Firestore, Cloud Functions]
category: Productivity
live: TODO
repo: TODO
---

## The problem
I was juggling a to-do app, a habit tracker, a finance notebook and a
planner. Four apps meant four logins and no connected picture of my day.

## What I built
U.Do combines tasks, habits, finance entries and a planner in one place.

## Decisions I made
- Open by default: pages can be browsed without an account. Login is asked
  only when you try to change data, so people see the value first.
- Limits enforced on the server: free-tier limits live in Cloud Functions,
  not the UI, so they can't be bypassed from the client.
- Planned an admin console as a separate app, using Firebase custom claims,
  for monitoring users, usage and payments.

## Outcome
Live and in daily use. TODO: add real numbers only if available.

---------------------------------------------------------------------
## yoururl.mdx
---
slug: yoururl
title: YourURL
tagline: A URL shortener you can sign up for, pay for and run on your own domain.
stack: [Next.js 15, MongoDB, NextAuth v5, Razorpay]
category: SaaS
live: https://yoururl.in
repo: TODO
---

## The problem
I wanted to learn what it takes to ship a real SaaS, not just a demo. That
means accounts, billing and a custom domain.

## What I built
YourURL shortens links, lets users manage them from a dashboard and charges
through Razorpay. It is deployed at yoururl.in.

## How it works
Next.js 15 handles the app and redirects. MongoDB stores users and links.
NextAuth v5 manages sign-in, and Razorpay handles payments.

## Decisions I made
- Treated payments as a first-class feature from day one.
- Used a custom domain so the product feels like a product.

## Outcome
Live at yoururl.in. TODO: add links created or users only if real.

---------------------------------------------------------------------
## STILL TO WRITE (ask Claude): loggy-gig, lifeos-graphy, upfix
