<!-- Built from data/glossary.json. Edit it there, then run npm run build. -->

[العربية](ar.md)

# Glossary

Short definitions of the terms used across Bunyan. Where a term matters most in one pattern, the last column links to it.

| Term | Definition | Pattern |
| --- | --- | --- |
| **Access broker** | A service that sits in front of applications and lets each request through only after checking the user, the device, and the policy. | [P01](../patterns/en/P01-zero-trust-access.md) |
| **Admission control** | A check that a container platform runs before accepting a workload, used to reject unsigned images or unsafe settings. | [P16](../patterns/en/P16-container-platform-guardrails.md) |
| **Allow list** | A list of what is permitted, such as destinations, software, or senders, where everything else is refused. |  |
| **App attestation** | A signed statement from the mobile platform that a request comes from your genuine app on a genuine device. | [P27](../patterns/en/P27-mobile-app-protection.md) |
| **Architecture decision record** | A short document that records one design decision, the options considered, and the reasons for the choice. |  |
| **Assume breach** | A design stance that plans for an attacker already being inside, and limits what they could reach and how quickly they would be seen. |  |
| **Attack surface** | Every point where an attacker could try to enter or extract data, including interfaces, accounts, and suppliers. |  |
| **Attack tree** | A diagram that breaks an attacker's goal into the different ways of reaching it, so that defences can be placed where paths meet. |  |
| **Authentication** | Proving that a person, device, or service is who it claims to be. | [P02](../patterns/en/P02-identity-control-plane.md) |
| **Authorisation** | Deciding whether an authenticated identity may perform a specific action on a specific resource. | [P07](../patterns/en/P07-api-security.md) |
| **Blast radius** | How much an attacker could reach or damage from a single compromised account, system, or key. |  |
| **Break-glass account** | An emergency account kept sealed for when normal administration fails, whose every use raises an alert. | [P03](../patterns/en/P03-tiered-privileged-access.md) |
| **Build provenance** | Signed evidence of how, where, and from what source an artefact was built. | [P11](../patterns/en/P11-software-supply-chain.md) |
| **Business email compromise** | Fraud in which an attacker uses a spoofed or compromised mailbox to trick staff into paying money or sending data. | [P18](../patterns/en/P18-email-and-collaboration.md) |
| **Certificate authority** | The service that issues and signs digital certificates, whose keys must be among the best protected in the organisation. | [P08](../patterns/en/P08-secrets-keys-workload-identity.md) |
| **Chain of custody** | The record of who collected, handled, and stored a piece of evidence, and when, which lets it be trusted later. | [P24](../patterns/en/P24-forensic-readiness.md) |
| **Cloud access security broker** | A service that discovers which SaaS services people use, and governs and protects that use. | [P20](../patterns/en/P20-security-service-edge.md) |
| **Compensating control** | A control put in place because the preferred control is not possible, which reduces the same risk another way. |  |
| **Conditional access** | Policies in the identity provider that decide sign-in based on the user, device, location, and risk. | [P02](../patterns/en/P02-identity-control-plane.md) |
| **Conduit** | In IEC 62443, a defined communication path between zones, with its own protocols and controls. | [P13](../patterns/en/P13-ot-zones-and-conduits.md) |
| **Confidential computing** | Processing data inside enclaves protected by hardware, so that it stays encrypted in memory, even from the cloud operator. | [P30](../patterns/en/P30-sovereign-cloud.md) |
| **Consent phishing** | An attack that tricks a user into granting a malicious app access to their mail or files, with no password stolen at all. | [P25](../patterns/en/P25-saas-guardrails.md) |
| **Content disarm and reconstruction** | A technique that rebuilds documents from their safe parts only, dropping macros, scripts, and other active content. | [P26](../patterns/en/P26-partner-data-exchange.md) |
| **Control plane** | The management layer of a platform, such as a cloud console or a cluster API, from which everything else is configured. |  |
| **Crypto agility** | The ability to change algorithms and keys without redesigning systems, needed for the move to post quantum cryptography. | [P08](../patterns/en/P08-secrets-keys-workload-identity.md) |
| **Cryptography bill of materials** | An inventory of the algorithms, keys, certificates, and protocols that a system uses, often shortened to CBOM. | [P23](../patterns/en/P23-crypto-agility.md) |
| **Data classification** | Sorting data into levels of sensitivity, each with its own handling rules. | [P09](../patterns/en/P09-data-centric-protection.md) |
| **Data loss prevention** | Tools and rules that detect sensitive data leaving through email, web, devices, or cloud services, and alert or block it. | [P09](../patterns/en/P09-data-centric-protection.md) |
| **Data owner** | The person accountable for a data set, who decides its classification and who may access it. | [P09](../patterns/en/P09-data-centric-protection.md) |
| **Data residency** | The requirement that data be stored and processed only in a particular country or region. | [P30](../patterns/en/P30-sovereign-cloud.md) |
| **DCSync** | An attack that pretends to be a domain controller and asks a real one to replicate password hashes to it. | [P31](../patterns/en/P31-identity-threat-detection.md) |
| **Default deny** | A rule set in which nothing is allowed unless a rule explicitly permits it. | [P04](../patterns/en/P04-segmentation.md) |
| **Defence in depth** | Layering independent controls so that the failure of one does not expose the asset. |  |
| **Demilitarized zone** | A network zone between an untrusted network and a trusted one, where connections from each side end. | [P13](../patterns/en/P13-ot-zones-and-conduits.md) |
| **DMARC** | A DNS record that tells receiving mail servers what to do with messages that fail the SPF and DKIM checks for your domain, and where to send reports. | [P18](../patterns/en/P18-email-and-collaboration.md) |
| **Dynamic application security testing** | Testing a running application from the outside, the way an attacker would, to find weaknesses that can be exploited. | [P28](../patterns/en/P28-secure-development.md) |
| **Egress filtering** | Controlling which destinations systems may connect to on the way out. | [P05](../patterns/en/P05-internet-edge-and-egress.md) |
| **Endpoint detection and response** | Software on each device that records activity, detects attacks, and lets responders investigate and isolate the device remotely. | [P19](../patterns/en/P19-managed-endpoints.md) |
| **Envelope encryption** | Encrypting data with a data key, then encrypting that key with a master key held in a key management service. | [P08](../patterns/en/P08-secrets-keys-workload-identity.md) |
| **EPSS** | The Exploit Prediction Scoring System, which estimates the probability that a vulnerability will be exploited in the next thirty days. | [P21](../patterns/en/P21-exposure-management.md) |
| **Excessive agency** | Giving an AI system more tools, permissions, or autonomy than its task needs, so that a manipulated model can do real harm. | [P29](../patterns/en/P29-ai-agents.md) |
| **Fail secure** | Designing a control so that when it breaks it denies access rather than allowing it. |  |
| **Failover** | Moving a service from a failed site or component to a standby that takes over. | [P22](../patterns/en/P22-resilient-availability.md) |
| **Hardware security module** | A tamper-resistant device that generates and holds keys and performs cryptographic operations without exposing them. | [P08](../patterns/en/P08-secrets-keys-workload-identity.md) |
| **Hold your own key** | A cloud encryption model in which the customer keeps the keys outside the provider, so that the provider cannot read the data alone. | [P30](../patterns/en/P30-sovereign-cloud.md) |
| **Identity provider** | The service that authenticates people and issues the tokens that applications trust. | [P02](../patterns/en/P02-identity-control-plane.md) |
| **Identity threat detection and response** | Detection and response that focus on the identity systems themselves, such as the directory and the identity provider. | [P31](../patterns/en/P31-identity-threat-detection.md) |
| **Immutable backup** | A backup copy that nobody, including administrators, can change or delete before its retention ends. | [P12](../patterns/en/P12-resilient-recovery.md) |
| **Infrastructure as code** | Defining infrastructure in version-controlled files that a pipeline applies, instead of configuring it by hand. | [P06](../patterns/en/P06-cloud-landing-zone.md) |
| **Just-in-time access** | Privileged access granted for a specific task and a limited time, then removed automatically. | [P03](../patterns/en/P03-tiered-privileged-access.md) |
| **Kerberoasting** | An attack that requests service tickets for service accounts and cracks them offline to recover their passwords. | [P31](../patterns/en/P31-identity-threat-detection.md) |
| **Known exploited vulnerabilities** | Vulnerabilities with evidence of exploitation in the wild, listed in catalogues such as the one CISA maintains. | [P21](../patterns/en/P21-exposure-management.md) |
| **Landing zone** | A prepared cloud foundation of accounts, identity, network, logging, and guardrails that new workloads are deployed into. | [P06](../patterns/en/P06-cloud-landing-zone.md) |
| **Lateral movement** | An attacker moving from the first compromised system to others inside the network. | [P04](../patterns/en/P04-segmentation.md) |
| **Least privilege** | Giving each identity only the access it needs, for only as long as it needs it. |  |
| **Man in the browser** | Malware inside the browser that changes what the user sends or sees, while the connection itself stays secure. | [P32](../patterns/en/P32-transaction-signing.md) |
| **Managed file transfer** | A platform that runs file exchanges with partners centrally, with authentication, encryption, scanning, and a record of every transfer. | [P26](../patterns/en/P26-partner-data-exchange.md) |
| **Micro-segmentation** | Segmentation applied to individual workloads, so that each one can reach only its named dependencies. | [P04](../patterns/en/P04-segmentation.md) |
| **Model Context Protocol** | An open protocol that connects AI applications to tools and data sources through servers that expose them. | [P29](../patterns/en/P29-ai-agents.md) |
| **Multi-factor authentication** | Authentication that requires two or more different kinds of evidence, such as something you have and something you know. | [P02](../patterns/en/P02-identity-control-plane.md) |
| **Mutual TLS** | A TLS connection in which both sides present certificates, so each authenticates the other. | [P07](../patterns/en/P07-api-security.md) |
| **Object-level authorisation** | Checking, for every request, that the caller may access the specific record it names. | [P07](../patterns/en/P07-api-security.md) |
| **Passkey** | A FIDO2 credential bound to a device and a website, which cannot be phished or reused on another site. | [P02](../patterns/en/P02-identity-control-plane.md) |
| **Phishing-resistant MFA** | MFA that an attacker cannot relay through a fake site, such as passkeys, security keys, or smart cards. | [P02](../patterns/en/P02-identity-control-plane.md) |
| **Policy decision point** | The component that evaluates a request against policy and signals and returns allow or deny. | [P01](../patterns/en/P01-zero-trust-access.md) |
| **Policy enforcement point** | The component that sits in the path of a request and carries out the decision of the policy decision point. | [P01](../patterns/en/P01-zero-trust-access.md) |
| **Post quantum cryptography** | Public key algorithms designed to resist attack by quantum computers, such as ML-KEM and ML-DSA. | [P23](../patterns/en/P23-crypto-agility.md) |
| **Preventive guardrail** | A policy set above workloads that makes certain actions impossible, such as disabling logs or creating public storage. | [P06](../patterns/en/P06-cloud-landing-zone.md) |
| **Privileged access management** | Tools and processes that broker, time-limit, approve, and record privileged access. | [P03](../patterns/en/P03-tiered-privileged-access.md) |
| **Privileged access workstation** | A hardened device used only for administration, with no email or general web browsing. | [P03](../patterns/en/P03-tiered-privileged-access.md) |
| **Prompt injection** | Instructions hidden in input or retrieved content that make a language model ignore its intended behaviour. | [P14](../patterns/en/P14-llm-application-guardrails.md) |
| **Recovery point objective** | The maximum amount of data, measured in time, that the business accepts to lose. | [P12](../patterns/en/P12-resilient-recovery.md) |
| **Recovery time objective** | The maximum time the business accepts for a service to be restored after a disruption. | [P12](../patterns/en/P12-resilient-recovery.md) |
| **Residual risk** | The risk that remains after controls are applied, which someone with authority must accept. |  |
| **Risk appetite** | The amount and kind of risk an organisation is willing to accept in pursuit of its goals. |  |
| **Runtime application self-protection** | Protection built into an application that detects tampering, hooking, or attacks while it runs, and reacts. | [P27](../patterns/en/P27-mobile-app-protection.md) |
| **SaaS security posture management** | Tools that check the configuration of SaaS tenants against a baseline, and report drift and risky settings. | [P25](../patterns/en/P25-saas-guardrails.md) |
| **Security architecture** | The structure of controls, trust boundaries, and decisions that makes a system secure by design and keeps it that way. |  |
| **Security champion** | A developer who acts as the security contact for their team, with time and training for the role. | [P28](../patterns/en/P28-secure-development.md) |
| **Security service edge** | A cloud service that applies web filtering, SaaS controls, data loss prevention, and private application access to users wherever they are. | [P20](../patterns/en/P20-security-service-edge.md) |
| **Security zone** | A group of systems that share a trust level and security requirements, separated from others by enforced boundaries. | [P04](../patterns/en/P04-segmentation.md) |
| **Segmentation** | Dividing a network into zones and controlling the traffic between them. | [P04](../patterns/en/P04-segmentation.md) |
| **Separation of duties** | Splitting sensitive tasks so that no single person can complete them alone. |  |
| **SIEM** | A platform that collects security events from many sources, correlates them, and raises alerts. | [P10](../patterns/en/P10-detection-telemetry.md) |
| **Single sign-on** | Signing in once through the identity provider to reach many applications. | [P02](../patterns/en/P02-identity-control-plane.md) |
| **Software bill of materials** | A list of the components and versions inside a piece of software, used to find affected systems when a flaw is announced. | [P11](../patterns/en/P11-software-supply-chain.md) |
| **Software composition analysis** | Analysis of the third-party components in an application for known vulnerabilities and licence issues. | [P28](../patterns/en/P28-secure-development.md) |
| **Software supply chain** | Everything that goes into building and delivering software, including code, dependencies, tools, and pipelines. | [P11](../patterns/en/P11-software-supply-chain.md) |
| **Static application security testing** | Analysis of source code for security weaknesses without running it, usually on every pull request. | [P28](../patterns/en/P28-secure-development.md) |
| **STRIDE** | A threat modelling mnemonic for spoofing, tampering, repudiation, information disclosure, denial of service, and elevation of privilege. |  |
| **Threat intelligence** | Information about attackers, their methods, and their targets, used to set priorities for defence. |  |
| **Threat model** | A structured description of what can go wrong with a system and what is being done about it. |  |
| **Tiered administration** | Separating administrative accounts and devices by the value of what they manage, so that credentials never flow downward. | [P03](../patterns/en/P03-tiered-privileged-access.md) |
| **Tokenisation** | Replacing a sensitive value, such as a card number, with a token that is useless to an attacker. | [P15](../patterns/en/P15-regulated-enclave.md) |
| **Transaction signing** | Approving a transaction with a key that signs its exact details, such as the amount and the payee, so that the approval cannot be reused for anything else. | [P32](../patterns/en/P32-transaction-signing.md) |
| **Trust boundary** | A point where data or control passes between parts of a system that trust each other differently. |  |
| **Unidirectional gateway** | A device that physically allows data to flow in one direction only. | [P13](../patterns/en/P13-ot-zones-and-conduits.md) |
| **Workload identity** | An identity issued by a platform to a service, used to obtain short-lived credentials instead of stored secrets. | [P08](../patterns/en/P08-secrets-keys-workload-identity.md) |
| **Zero trust** | An approach in which no user, device, or network location is trusted by default, and every request is verified. | [P01](../patterns/en/P01-zero-trust-access.md) |
