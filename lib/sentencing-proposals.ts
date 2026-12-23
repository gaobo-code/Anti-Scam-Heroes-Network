export const sentencingProposals = {
  liu: { id: "1", legacyId: "liu-ren", name: "刘忍", statements: ["刘忍应判处死刑"] },
  major: { id: "2", legacyId: "major", name: "代号“少校”", statements: ["“少校”应判处死刑"] },
  zhao: { id: "3", legacyId: "zhao-bing", name: "赵冰及其他获刑人员", statements: ["赵冰应判处死刑", "其他人员应按照原刑期加倍"] },
  rumor: { id: "4", legacyId: "rumor", name: "转账截图传播者", statements: ["涉事者应判处八年徒刑"] },
} as const;

export const proposalList = Object.values(sentencingProposals);

export function findSentencingProposal(id: unknown) {
  const key = typeof id === "number" ? String(id) : id;
  return proposalList.find((proposal) => proposal.id === key || proposal.legacyId === key);
}

// The admin comment topic ID remains distinct from the hero ID.
export const huijianCommentTopic = { id: "0", hero: 1, name: "徽剑", path: "/heroes/huijian/comments" } as const;

export function findCommentTopic(id: unknown) {
  if (id === huijianCommentTopic.id || id === 0) return huijianCommentTopic;
  const proposal = findSentencingProposal(id);
  return proposal && { id: proposal.id, name: proposal.name, path: proposalCommentsPath(proposal.id) };
}

export const proposalSupportEvent = "huijian:case-support";

export function proposalSupportStorageKey(id: string) {
  return `huijian-case-support:${findSentencingProposal(id)?.legacyId ?? id}`;
}

export const defaultSupportCount = 10;
export const maxSupportCount = 2_147_483_647;
export const minCommentLength = 8;
export const maxCommentLength = 150;
export const maxProposalCommentLength = 150;

export function getCommentLength(body: string) {
  return Array.from(body.replace(/\s/g, "")).length;
}

export function proposalAnchorId(proposalId: string) {
  return `proposal-${proposalId}`;
}

export function proposalCommentsPath(proposalId: string) {
  return `/criminals/comments/${proposalId}`;
}
