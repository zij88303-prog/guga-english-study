import json
from pathlib import Path

topics = [
    ("technology", "technology", "科技"), ("education", "education", "教育"),
    ("environment", "environmental protection", "环境保护"), ("employment", "employment policy", "就业政策"),
    ("health", "public health", "公共健康"), ("community", "community cooperation", "社区合作"),
    ("innovation", "innovation", "创新"), ("culture", "cultural exchange", "文化交流"),
    ("justice", "social justice", "社会公平"), ("research", "research", "科研"),
]

sentence_templates = [
    ("Although {subject} is often regarded as a technical achievement, its long-term influence depends on how people choose to apply it.", "让步状语从句 + 主句", "先承认常见观点，再指出真正影响取决于人的选择。"),
    ("What makes {subject} particularly important is that it affects not only individuals but also the institutions around them.", "What 引导主语从句；not only...but also...", "what 从句作主语，后面用并列结构说明影响范围。"),
    ("Only when {subject} is examined from multiple perspectives can we develop solutions that are both practical and sustainable.", "Only when 置句首引起部分倒装；that 定语从句", "先找 can we develop 主干，再还原倒装结构。"),
    ("The assumption that {subject} will automatically produce positive results overlooks the conditions under which change actually takes place.", "that 同位语从句；under which 定语从句", "that 解释 assumption，under which 修饰 conditions。"),
    ("Far from being a simple matter, {subject} requires citizens to balance immediate benefits against long-term responsibilities.", "Far from doing；require sb. to do", "Far from 表示“远非”，requires 后接宾语和不定式。"),
    ("As {subject} continues to evolve, it is essential that policymakers remain alert to risks that have yet to emerge.", "As 状语从句；虚拟语气 it is essential that", "essential that 后用动词原形，that 从句修饰 risks。"),
    ("The more carefully we understand {subject}, the more effectively we can respond to challenges that cross traditional boundaries.", "The more..., the more...；that 定语从句", "比较结构表示“越……越……”，that 修饰 challenges。"),
    ("Whether {subject} succeeds depends largely on whether its benefits are shared by those who need them most.", "两个 whether 名词性从句；who 定语从句", "第一个 whether 作主语，第二个作介词 on 的宾语。"),
    ("It is not until {subject} is viewed as a shared responsibility that meaningful progress becomes possible.", "It is not until...that...强调句", "强调时间条件，is viewed 为被动语态。"),
    ("The evidence suggests that {subject}, if carefully managed, can strengthen rather than weaken public trust.", "that 宾语从句；if 插入条件", "if carefully managed 是省略主语和 be 的条件结构。"),
    ("Despite the fact that {subject} involves unavoidable uncertainty, decision-makers should avoid confusing caution with inaction.", "Despite the fact that；动名词", "Despite 后接名词短语，that 从句解释 fact。"),
    ("There is growing recognition that {subject} cannot be separated from the broader social context in which it operates.", "There be；that 同位语；in which 定语", "recognition 后的 that 解释认识内容，in which 修饰 context。"),
    ("Rather than asking whether {subject} is good or bad, we should consider how it can be improved.", "Rather than doing；whether/how 从句", "rather than 引出替代选择，how 从句作 consider 宾语。"),
    ("The difficulty lies not in understanding {subject} but in translating knowledge into actions that produce lasting results.", "lie not in...but in...；that 定语从句", "not...but...平行连接两个介词短语。"),
    ("Were {subject} to be treated as a short-term project, its deeper value would be easily underestimated.", "Were...to...虚拟倒装；被动不定式", "省略 if 的虚拟条件句，主句用 would。"),
    ("By recognizing that {subject} is shaped by human choices, we can make its development more inclusive.", "By doing；that 宾语从句", "by 后接动名词表示方式，that 从句作 recognizing 宾语。"),
    ("No matter how rapidly {subject} changes, fundamental principles of fairness should not be abandoned.", "No matter how 让步；被动语态", "让步从句修饰主句，should not be abandoned 是被动。"),
    ("The reason why {subject} deserves attention is that it reveals how societies respond to competing priorities.", "why 定语从句；that 表语从句；how 宾语从句", "reason 后 why 修饰 reason，is that 构成表语。"),
    ("Having considered both the advantages and limitations of {subject}, researchers are better prepared to propose balanced recommendations.", "Having done 完成式分词；both...and...", "分词短语表示先完成的动作，逻辑主语为 researchers。"),
    ("It would be misleading to assume that {subject} can solve every problem without changing the habits that created them.", "It 形式主语；that 宾语从句；that 定语从句", "真正主语是不定式，两个 that 功能不同。"),
]

sentences = []
for topic, subject, chinese in topics:
    for template, structure, lesson in sentence_templates:
        n = len(sentences) + 1
        sentences.append({
            "id": f"sentence-{n:04d}", "day": (n - 1) // 5 + 1, "topic": topic,
            "sentence": template.format(subject=subject),
            "translation": f"本句围绕“{chinese}”展开，强调它与个人选择和社会发展之间的关系。",
            "mainStructure": structure, "grammarPoints": [structure.split("；")[0]],
            "keyWords": [topic, "responsibility", "sustainable"],
            "translationMethod": lesson,
            "explanation": f"本句是{chinese}主题的考研长难句训练：先找主句谓语，再处理从句和插入结构。",
        })

writing_patterns = [
    ("It is high time that we took concerted action to make {topic} a lasting priority.", "It is high time that + 过去式", "建议类主题"),
    ("Only through sustained effort can we transform concern about {topic} into meaningful progress.", "Only + 状语置句首引起倒装", "行动与建议"),
    ("There is no denying that {topic} has become a defining issue of our time.", "There is no denying that...", "现象描述"),
    ("What matters most is not whether we face difficulties, but how we respond to them in the pursuit of {topic}.", "What matters most is...", "价值判断"),
    ("A society that values {topic} is more likely to build trust, resilience, and shared prosperity.", "that 定语从句", "社会价值"),
    ("It is through the balanced pursuit of {topic} that individuals and communities can grow together.", "It is...that...强调句", "方式论证"),
    ("The importance of {topic} lies in its power to connect individual choices with the common good.", "lie in + doing", "原因分析"),
    ("If we are to make genuine progress in {topic}, we must be willing to rethink familiar habits.", "If...are to...", "条件建议"),
    ("The more attention we devote to {topic}, the better prepared we become for the future.", "The more..., the better...", "比较论证"),
    ("Far from being an abstract ideal, {topic} is reflected in the choices we make every day.", "Far from doing", "定义与解释"),
]
writing_topics = ["environmental protection", "equal access to education", "responsible use of technology", "public health", "cultural confidence", "community service", "scientific innovation", "career development", "social fairness", "independent thinking", "reading habits", "green lifestyles", "digital literacy", "global cooperation", "young people’s growth", "family responsibility", "work-life balance", "public participation", "lifelong learning", "creative education"]
writing = []
for topic in writing_topics:
    for template, pattern, usage in writing_patterns:
        n = len(writing) + 1
        writing.append({
            "id": f"writing-{n:04d}", "day": n, "topic": topic,
            "sentence": template.format(topic=topic),
            "translation": f"只有重视{topic}，我们才能把良好愿望转化为实际改变。",
            "pattern": pattern, "usage": usage,
            "replacements": ["sustained effort", "meaningful progress", "shared prosperity"],
            "imitation": f"The same principle can be applied to {topic}.",
            "commonMistake": "注意保持句式平行，避免逐字翻译。",
        })

Path("data/sentences.json").write_text(json.dumps({"count": len(sentences), "days": len(sentences) // 5, "sentences": sentences}, ensure_ascii=False, indent=2), encoding="utf-8")
Path("data/writing.json").write_text(json.dumps({"count": len(writing), "days": len(writing), "writing": writing}, ensure_ascii=False, indent=2), encoding="utf-8")
print(f"rebuilt sentences={len(sentences)} writing={len(writing)}")
