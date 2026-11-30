export const sentencingProposals = {
  liu: { id: "liu-ren", name: "刘忍" },
  major: { id: "major", name: "代号“少校”" },
  zhao: { id: "zhao-bing", name: "赵冰及其他获刑人员" },
  rumor: { id: "rumor", name: "转账截图传播者" },
} as const;

export const proposalList = Object.values(sentencingProposals);
export const defaultSupportCount = 10;
export const maxSupportCount = 2_147_483_647;
