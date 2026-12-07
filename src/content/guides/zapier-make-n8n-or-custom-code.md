---
title: 'Zapier, Make, n8n or custom code: how to choose for AI automation'
seoTitle: 'Zapier vs Make vs n8n vs Custom Code for AI Automation'
description: 'A plain guide to choosing between Zapier, Make, n8n and custom code for automating work in a small business, with the signs you have outgrown each one.'
summary: 'When an off-the-shelf automation tool is enough, when it stops being enough, and how to tell before you spend money.'
published: 2026-12-07
service: ai-automation
faqs:
  - q: 'Is Zapier good enough for a small business?'
    a: 'Often, yes. If the job is moving information from one app to another when something happens, Zapier or Make will do it without any code. Start there.'
  - q: 'When do I need custom code instead of Zapier or Make?'
    a: 'When the process reads messy documents, has many exceptions, needs a person to review results in a proper screen, handles sensitive data, or runs so often that per-task pricing becomes expensive.'
  - q: 'What is n8n?'
    a: 'n8n is an automation tool similar to Zapier and Make that you can also host on your own server. That gives you more control over data and cost, in exchange for more technical setup.'
---

Most small businesses should automate their first process with an off-the-shelf tool, and only pay for custom software when that tool runs out. The hard part is knowing when that point has arrived.

## What each option is

**Zapier** connects apps with simple "when this happens, do that" rules. It supports a very large number of apps and is the easiest to start with. You pay by the number of tasks it runs.

**Make** does the same job with a visual canvas where you draw the flow. It handles branching and loops better than Zapier, and takes a little longer to learn.

**n8n** is similar again, with one difference that matters: you can run it on your own server. Your data stays under your control and you are not paying per task, but someone technical has to set it up and look after it.

**Custom code** is software written for your process. It can do anything, costs more to build, and needs a developer to change.

## Start with the off-the-shelf tool when

- The job is moving information between apps you already use: a form to a spreadsheet, an email to a CRM, an invoice to your accounts software.
- The steps are the same every time.
- A mistake is easy to spot and cheap to fix.
- It runs tens or hundreds of times a month.

A new enquiry form that creates a CRM record, sends a reply and posts a message to your team is a Zapier job. Paying someone to write code for that would be a waste.

## Signs you have outgrown it

**The inputs are messy.** Reading a supplier invoice, a landlord brochure or a hand-filled form means dealing with documents laid out a hundred different ways. An AI step inside Zapier can read one, but you need testing against real examples, a way to flag low confidence and a fallback when the read fails.

**There are many exceptions.** When the flow chart needs twenty branches, it becomes hard to see what it does and harder to change safely.

**A person needs to check the result.** Off-the-shelf tools run in the background. If someone has to review, correct and approve what the AI produced, they need a proper screen to do it in.

**The data is sensitive.** Client documents passing through several third-party services may not fit your contracts or your regulator.

**The volume is high.** Per-task pricing that is trivial at a hundred runs a month is not trivial at fifty thousand.

**It has become critical.** If the business stops when the automation breaks, you want logs, alerts and tests.

## The middle route

It is rarely all or nothing. A common pattern is to keep Zapier or Make for the simple connections and build one small custom piece for the hard step, such as reading the documents. The off-the-shelf tool calls the custom piece and carries on.

## An example

MandateDeck, software I built for property brokers, reads landlord PDF brochures and turns them into a ranked comparison for the client. That could not be a Zapier flow: the documents vary too much, a wrong rent figure in front of a client is costly, and brokers need to correct what the AI extracted. It needed custom software with a rules-based fallback and a review screen.

The enquiry form on the same product, on the other hand, just stores the request and sends an email. No AI, nothing clever.

## How to decide

Write down the process step by step, then ask three questions. Are the inputs tidy? Is a mistake cheap? Is the volume low? Three yeses means use an off-the-shelf tool and set it up this week. One or more noes is worth a conversation before you build anything.
