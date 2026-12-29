# Story Points Scoring System #

We don't equate story points with hours. Instead, **story points measure relative effort**, which is a combination of three factors: **Complexity** (how hard it is to code), **Volume** (how much work there is), and **Uncertainty/Risk** (how many unknowns exist).

We use the modified Fibonacci sequence (**1, 2, 3, 5, 8, 13, 21**) because as tasks grow larger, our ability to estimate them accurately drops. The widening gaps between numbers reflect that uncertainty.

### Our Mock Project: ""PetWalk""

Imagine we are building **PetWalk**, a mobile app that connects dog owners with local, background-checked dog walkers (essentially ""Uber for dog walking"").

Before estimating, the team agrees on a **Baseline Story**—a simple, well-understood task that equals **2 points**. Everything else is measured against this baseline.

---

### Story Point Breakdown & Examples

| Points | User Story | PM’s Rationale (Complexity, Volume, Uncertainty) |
| --- | --- | --- |
| **1** | *""As a dog owner, I want to update my dog’s weight on their profile so walkers know how big they are.""* | **Trivial effort.** The database field and UI screen already exist. It’s just adding a simple text input and saving a number. Almost zero risk. |
| **2** *(Baseline)* | *""As a dog owner, I want to add a profile photo of my dog so the walker can recognize them.""* | **Our Baseline.** Standard CRUD (Create, Read, Update, Delete) functionality. We’ve built image uploaders before, using an existing cloud storage SDK. Very low uncertainty. |
| **3** | *""As a walker, I want to filter available walks by distance (1, 3, or 5 miles) so I don't travel too far.""* | **Moderate volume, low risk.** Requires updating the UI with filter buttons, modifying the backend query, and using standard GPS radius math. Well-understood, just more moving parts than a 2. |
| **5** | *""As a dog owner, I want to pay for a walk using Apple Pay or a credit card so the transaction is seamless.""* | **High complexity & external dependencies.** Even with a third-party tool like Stripe, handling payment tokens, failed transactions, receipts, and security compliance introduces significant edge cases and testing volume. |
| **8** | *""As a dog owner, I want to track my dog’s walk on a live map so I know they are safe.""* | **High complexity, volume, and uncertainty.** Involves real-time GPS polling from the walker's phone, WebSockets to push data to the owner's map, battery drain considerations, and handling dropped cell signals. |
| **13** | *""As a user, I want to use an AI matching algorithm that pairs my dog with the best walker based on temperament, breed history, and past reviews.""* | **Too big / High risk.** A 13 is a warning sign. There are massive unknowns here (data modeling, training the algorithm, defining ""temperament"" metrics). As a PM, I would ask the team to break this down into smaller stories before bringing it into a sprint. |
| **21** | *""As a user, I want an in-app social network where owners can share photos, comment, and organize group playdates.""* | **This is an Epic, not a story.** Way too massive and vague to estimate accurately. It needs to be broken down into a dozen smaller 2-, 3-, and 5-point stories across multiple sprints. |

---

### How I Facilitate This in a Planning Meeting

When the team is estimating, I watch out for three common traps:

1. **The ""Hour-Conversion"" Trap:** If a developer says, *""That’s a 3 because it’ll take me about a day and a half,""* I gently intervene. A senior dev might finish a 3-point story in 4 hours, while a junior dev takes 2 days. The *size* of the problem hasn't changed, only the speed of the person doing it.
2. **Planning Poker Disagreements:** If one developer votes **2** and another votes **8** on the Stripe payment story, that’s a goldmine of information. The ""2"" voter might know about an existing library that makes it easy, while the ""8"" voter might remember a compliance hurdle. We discuss the gap, align, and re-vote.
3. **Splitting 8s and 13s:** Anything 8 or above carries a high risk of spilling over into the next sprint incomplete. I’ll always challenge the team: *""How can we slice this 8-point Live Map into a 3-point 'MVP' (maybe just showing start/end pins) and a 5-point 'Real-time tracking' story?""*"