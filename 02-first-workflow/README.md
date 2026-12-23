# Section 2: Your first workflow

| Lesson | What you do | Finished file |
|---|---|---|
| 2.3, 2.4 | Write, run, break and fix your first workflow | `solution/first-workflow.yml` |
| 2.5 | Use `actions/checkout` and `actions/setup-node` | `solution/use-actions.yml` |
| 2.6 | A real CI for the tiny shop app in `start/` | `solution/shop-ci.yml` |
| 2.7 | GitHub's Node.js starter workflow, repaired | `solution/node-starter-fixed.yml` |

Workflows only run from `.github/workflows/`. Files in `solution/` do nothing until you copy them there.

## The shop app

`start/shop.js` adds up a cart and finds the last return day. `start/shop.test.js` has three tests.

To try it on your computer (you need Node.js 24 or newer):

    cd 02-first-workflow/start
    npm ci
    npm test

## Break it (lesson 2.6)

In `start/shop.js`, remove `* item.quantity`, then push to your pull request.
The test fails with `6 !== 13`: the code returned 6, but the test expected 13.
