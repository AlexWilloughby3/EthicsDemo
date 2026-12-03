The site measures **who understands a result**, not who or what produced it. A human-written proof that no one else can follow is treated exactly like an opaque AI-generated one. Understanding is what lets a result be built on, taught, and applied, and it can be checked. Origin can't be checked reliably.

## Uploading

Authors submit the paper, its Lean development, and a declaration for each listed result: who understands the specification, and who understands the proof (see [Every submission must](#/guidelines#every-submission-must) above). There is no AI-use disclosure.

Declarations are per result and per axis, so authors don't have to make an all-or-nothing claim. A PhD student who is confident in a statement but hazy on part of its proof should declare the specification only. Being Level 2 is a normal, honest state, not a failure.

## Peer review

Before listing, a referee tests the declarations rather than taking them on trust:

- **Specifications:** the referee checks that each Lean statement says what the paper claims.
- **Proofs:** each person declaring a proof is asked to explain it to the referee, without appealing to "Lean accepted it". A declaration that doesn't survive this is removed before the paper is listed.
- A referee who comes to understand a result may add their own declaration, marked *(referee)*.

Correctness is not the referee's job: the Lean kernels and institutional re-checks already settle that.

## Reader claims

Once a paper is listed, any reader with a **verified researcher account** (one account per person, tied to an ORCID iD and institution) can press *I understand this* on a result, like a like button. Claims are public and named.

Reader claims are a signal, **not a declaration**. They never change a paper's level on their own, so a crowd of fake or careless accounts can't push a paper up. They count once a referee confirms them at re-evaluation (below), and they tell everyone else which results have readers who could help explain them.

## Re-evaluation

A paper's review can be reopened **at most once every 6 months** from its last review. This stops repeated requests from clogging peer review, and gives time for real understanding to build up. Re-evaluation is triggered by:

- the authors, e.g. after adding an explanatory section or a new declarer;
- reader claims building up on a proof no one has yet declared, which queues the paper automatically.

At re-evaluation, a referee interviews a sample of the reader claimants as in peer review. Confirmed claimants become ordinary declarations, and the level is recomputed.

## How levels change over time

Levels are recomputed whenever the inputs change, so they can go **up**:

- new declarations confirmed at re-evaluation;
- a follow-up paper whose authors come to understand a cited proof and declare it (as in arXiv:2611.00327).

or **down**:

- a declarer withdraws a declaration in a new version;
- a challenge succeeds (below);
- a paper it cites drops out of Level 1. This propagates automatically through every paper that cites it.

## Challenges

If you can't follow a proof that someone has declared they understand, you can **challenge the declaration** from a verified account, pointing to the step you can't follow. The declarer has 30 days to answer publicly or to a referee. If they can't, the declaration is suspended and the level is recomputed. Challenges do not need the 6-month wait, since they can only lower a level.

Suspended declarations stay visible on the declarer's public record, so vouching for proofs you don't understand has a cost.
