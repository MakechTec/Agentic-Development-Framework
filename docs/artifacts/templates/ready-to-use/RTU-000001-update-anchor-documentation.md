# RTU-000001: Update anchor documentation #

* **Created At:** 2026-09-14
* **Last Updated:** 2026-12-22
* **Author(s):** Senior Developer

----

## 1. Usage (For Human Developer) ##

### 1.1. General RTU Instructions ###

**Step 1.** 

Read the following documents to understand how to use the templates in general, as well as their purposes.

[`artifacts-creation-workflow.md`](../artifacts-creation-workflow.md)

### 1.2. Specific RTU Instructions ###

Specifically the following sections in the [`artifacts-creation-workflow.md`](../artifacts-creation-workflow.md) document:

* 2. Anchor Artifacts
* 3. Flow Artifacts
* 4. Feed Artifacts
* 5. Public Artifacts
* 9. Preferences
* 10. Ready-to-Use Prompts

----

* **Step 1**: Pass this document to an AI model to generate the anchor and public documentation artifacts.
* **Step 2**: Verify the generated artifacts before deleting the Feed and Flow artifacts.
* **Step 3**: Delete the Feed and Flow artifacts, as they are no longer needed.

## 2. Parameters (For AI Model) ##

N/A

## 3. Task (For AI Model) ##

### 3.1 Feed & Flow Artifacts Analysis ###

As discussed in another artifacts, the Feed artifacts are meant to be used as input for AI models or another developer, so that the output can be different, depending on the task the artifact describes. For example, a dynamic test matrix can be used to write unit tests, an integration test matrix in the other hand, can be used to execute manual tests cases that don't involve code, instead a description of the system behavior.

The Flow artifacts are meant to record the execution of the task requested by the Feed artifacts. To record decisions, describe the steps in the workflow when the code has been generated, etc.

Therefore, the Feed and Flow artifacts are transitive artifacts that are not meant to be stored in the repository, because they are used in the Agenting Development Workflow. In the other hand, the Anchor artifacts reflects the current state of the system, and the past decisions made to reach that state like the ADRs. The Public artifacts are meant to be used by the end users of the system, so they are also stored in the repository.

Your work is to analyze the current Feed and Flow artifacts to understand the latest changes in the system, also and very important, you have to scan the current repository source code to verify any discrepancy between the Feed and Flow artifacts. 

This is an important step, because there could be Feed artifacts that were not executed, so the Flow artifacts were not generated. The source code is the final authority to verify the current state of the system. And as mentioned before, in this step, we may not update the flow artifacts (unless explicitly requested), instead we can record the discrepancies in an intermediate scratchpad, so that, we can continue with the next step of updating the anchor artifacts.

You can find specific workspace information in the Preference artifacts, the fact artifacts are precise data that can be used as-is,  the understanding artifacts in opposite, are semantic information about the developer preferences.

### 3.2. ADRs, Components and Analysis ###

As mentioned before, the ADR's are records to store past analysis and failures that helps to any new partner to repeat previous errors. Also, in addition to component descriptors and analysis documents, here you can save the latest Software Architecture diagrams, decisions, Infrastructure (physical or virtual) components, networks, runtime workflows, etc. Everything talking about the affected components given the Feed and Flow artifacts.

### 3.3. Static Test Matrices ###

Acceptance besides Regression test matrices are meant to save all the crucial test cases that are mandatory to be executed in the future after the dynamic test matrices, deletion. The dynamic test matrices are meant to be used in the current development cycle, but they are not meant to be stored in the repository, because they likely change in the next development cycle.

### 3.4. Versioning ###

After the anchor artifacts have been updated, you have to update or create a new section of release notes, with a summary of the changes made given the Feed and Flow artifacts. The Anchor documentation need to be mentioned. For this step you may need to request to the user to provide the new version number.

### 3.5. Public Artifacts Update ###

The Anchor artifacts then, are used to update the public artifacts like the developer and user guides, also, the contracts with the external systems.

### 3.6. Feed and Flow Artifacts Deletion ###

After the Anchor and Public artifacts have been updated, you have to request to the user for the deletion of the Feed and Flow artifacts, because they are no longer needed. So, leave empty the Feed and Flow artifacts folders.