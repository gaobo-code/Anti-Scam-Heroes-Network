import Image from "next/image";

export default function CommentHeading() {
  return (
    <header className="huijian-summary">
      <div className="huijian-summary-copy">
        <h1><span>徽剑</span>评论</h1>
        <p>谈谈你对徽剑的看法与感想，留下你的声音。</p>
      </div>
      <div className="huijian-summary-portrait">
        <Image
          src="/wukai-memorial.webp"
          alt="徽剑（吴恺）生前照片"
          width={440}
          height={520}
          sizes="(max-width: 767px) 84px, 116px"
        />
      </div>
    </header>
  );
}
