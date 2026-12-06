---
title: A private knowledge assistant, designed around permissions
seoTitle: Private knowledge assistant reference design
description: A reference design showing how AI models become a usable knowledge assistant through permission-aware retrieval, private inference, evaluation, and handover.
pubDate: 2026-12-06
translationKey: private-knowledge
client: Internal teams (illustrative)
industry: Internal knowledge retrieval
illustrative: true
tags: [Private LLM deployment, Knowledge assistants]
---

This illustrative case explores a common starting point: colleagues spend time finding and comparing information across internal documents. It describes a proposed system and its acceptance checks. It does not report a customer deployment or measured outcomes.

The goal is a knowledge assistant the team can use in everyday work. Private inference and retrieval are supporting services; permissions, source references, evaluation, and operating responsibility make them part of a usable business system. The proposed delivery follows the same AI FDE approach: define the task with the team, build a pilot, evaluate it, and prepare for rollout and handover.

## The workflow to improve

A colleague asks a question about an internal process. Today, they search several repositories, check document versions, and ask another team to confirm the answer. The goal is to help that person find relevant evidence and prepare an answer they can verify.

The first pilot would use a limited, agreed set of sources. It would answer questions and show supporting passages. Changes to business records or outbound communications would remain outside its scope.

## A proposed system

The workflow has five steps:

1. Authenticate the user through the organization's existing identity system.
2. Retrieve candidate passages from approved sources, applying that user's access permissions before model context is assembled.
3. Generate an answer using a model hosted within the agreed private environment.
4. Return source references that the user can open and inspect, or explain why there is insufficient evidence.
5. Collect feedback and operational signals under a documented data retention policy.

Permission changes and deleted documents need to reach the retrieval index. A citation is useful only if it refers to an accessible, current source. The system should also treat instructions found inside documents as untrusted content, rather than permission to call a tool or disclose information.

## How the pilot would be evaluated

Prepare questions with reviewers who understand the source material. Include correct answers, conflicting versions, missing evidence, and documents the requesting user cannot access.

For each task, review whether the answer is supported by its cited passages, respects permissions, and correctly handles uncertainty. Record end-to-end latency and infrastructure usage alongside the reviewers' assessment. Agree on acceptance thresholds before the pilot begins.

An access test must inspect the retrieved passages and output, rather than relying on the model to hide restricted information after retrieval. The test set should run again after changes to indexing, access rules, prompts, or the model.

## Deployment and handover

A rollout plan would identify the system owner, approved users, escalation path, and rollback procedure. Documentation would cover source synchronization, model updates, access reviews, and the assistant's limits.

The decision to expand would depend on the evaluation evidence and feedback from actual users. This reference design intentionally leaves business impact and performance numbers open until a real pilot can measure them.

Read the [private deployment planning guide](/blog/before-private-llm-deployment/) for the underlying questions, or [talk to TokenDance](/contact/) about adapting this workflow to your environment.
