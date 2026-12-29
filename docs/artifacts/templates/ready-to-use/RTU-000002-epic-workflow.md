# RTU-0002: Epic Workflow #

* **Created At:** 2026-12-22
* **Last Updated:** 2026-12-22
* **Author(s):** Senior Developer

----

## 1. Usage (For Human Developer) ##

### 1.1. General RTU Instructions ###

**Step 1.**

Read the following documents to understand how to use the templates in general, as well as their purposes.

[`artifacts-creation-workflow.md`](../artifacts-creation-workflow.md)

### 1.2. Specific RTU Instructions ###

N/A

## 2. Parameters (For AI Model) ##

* **Epic Name**: The name of the epic that we want to execute.

## 3. Task (For AI Model) ##

### 3.1. `Feed` artifacts and their correlation ###

As you can read in the provided documentation, the `Feed` artifacts are files used to provide context and attention to the AI model. They are used for different purposes, such as providing the description for a research (spike), development actions to generate code (spec), more flexible scratchpads to glue the other artifacts (story), and the artifact to link to one or more milestones (epic).

### 3.2. `Epic` artifacts planning ###

Your work is to get the corresponding epic artifact, then, write a set of detailed stories with their corresponding child specs, spers (after the spec execution), dynamic test matrices, test execution matrix records (after the test execution), spikes for research, etc.

### 3.3. Workflow for the AI model to execute the epic workflow ###

Once you have the epic artifact planning, you have to write first the `Feed` artifacts like the stories, then their specs and spikes.

Then, you take the `Feed` artifacts in the corresponding order to take the corresponding actions, make decisions, execute code, start the research, etc. After that, you have to write the `Flow` artifacts if they correspond to it, or update the artifacts like in the case of the spike.

The, common `Flow` artifacts are the TMER and SPER files, which record the results of the code generation, the test cases generation and execution, etc. Make sure, that you also record the decisions and the actions taken, not just the final result.

Finally, and with the approval of the user, you may update or create new `Anchor` artifacts, in order to delete the `Feed` and `Flow` artifacts.

### 3.4. The goal of the epic artifact workflow ###

The `Feed` and `Flow` artifacts grouped in epics, are meant to be used locally for each developer, so after their work is done, they may delete them, but the `Anchor` artifacts are meant to be used as a reference for the whole team, so they should be kept in the repository.
