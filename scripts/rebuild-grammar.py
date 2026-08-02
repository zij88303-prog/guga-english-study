import json
from pathlib import Path

modules = [
    ("句子成分", "识别主语、谓语、宾语、表语、定语、状语和补语。", "先找限定谓语，再向两侧扩展成分。", "The evidence suggests that habits matter.", "suggests 是主句谓语，that 从句作宾语。"),
    ("五大基本句型", "掌握 SV、SVC、SVO、SVOO、SVOC，是长句拆解的起点。", "先删去修饰成分，只保留主干。", "The policy gives students more choices.", "SVOO：policy 是主语，gives 是谓语，students 和 choices 是双宾语。"),
    ("时态", "根据时间和完成关系判断动作发生的阶段。", "一般、进行、完成、完成进行四类时态。", "Researchers have collected enough evidence.", "have collected 表示从过去开始并与现在相关。"),
    ("被动语态", "强调动作承受者而非执行者。", "be + 过去分词；注意时态变化。", "The problem is widely discussed.", "problem 是承受者，is discussed 为一般现在时被动。"),
    ("非谓语动词", "用 to do、doing、done 压缩从句。", "主动进行用 doing，被动完成用 done，目的将来用 to do。", "Designed carefully, the plan can work.", "Designed carefully 是过去分词短语，逻辑主语是 plan。"),
    ("名词性从句", "从句整体充当主语、宾语、表语或同位语。", "先判断从句在主句中充当什么成分。", "What matters is how we act.", "What matters 是主语从句，how we act 是表语从句。"),
    ("定语从句", "定语从句修饰名词或代词，补充限定信息。", "先找先行词，再判断关系词在从句中的成分。", "The habits that shape us deserve attention.", "that 指代 habits，在从句中作主语。"),
    ("状语从句", "表达时间、原因、条件、让步、目的和结果。", "连接词决定逻辑关系，主句和从句不能混淆。", "Although it is difficult, progress is possible.", "Although 引导让步状语从句。"),
    ("倒装", "将助动词或系动词置于主语前，突出限制或否定信息。", "Only、Not until、Never 置句首时常发生部分倒装。", "Only then can we respond effectively.", "Only then 后 can 提到主语 we 前。"),
    ("强调句", "突出句子中的时间、地点、人物或原因。", "It is/was + 被强调部分 + that/who...", "It is evidence that makes the argument convincing.", "强调 evidence，去掉 It is...that 后句子仍完整。"),
    ("虚拟语气", "表达假设、愿望、建议或与事实相反。", "建议类 that 从句用动词原形；与事实相反时使用过去式或过去完成时。", "It is essential that every student be prepared.", "essential that 后 be 用原形。"),
    ("比较结构", "表达程度变化、对比和选择。", "the more..., the more...；rather than；more...than...", "The more we read, the more clearly we think.", "两个比较级分句形成递进关系。"),
    ("平行结构", "让并列成分保持词性和结构一致。", "and/or/but 前后尽量保持同构。", "The plan is practical, affordable, and sustainable.", "三个形容词并列作表语。"),
    ("省略结构", "避免重复，将可恢复成分省略。", "比较、状语从句和并列结构中最常见。", "When necessary, the rules can be revised.", "When necessary = When it is necessary。"),
    ("独立主格", "用名词或代词加非谓语形成独立结构。", "名词 + doing/done/to do，逻辑主语独立。", "The task completed, the team moved on.", "The task completed 表示任务完成后。"),
    ("插入语", "补充说话人的态度、评价或说明。", "阅读时先括起来，不影响主干。", "The plan, in fact, is highly practical.", "in fact 是插入语。"),
    ("同位语", "用名词、短语或从句解释前面的抽象名词。", "抽象名词 + that 从句常见于阅读。", "The belief that technology solves everything is risky.", "that 从句解释 belief 的具体内容。"),
    ("逻辑连接词", "识别转折、因果、递进、让步和对比。", "先判逻辑，再决定中文翻译顺序。", "However, the result was different.", "However 表示转折，不能和 however much 混淆。"),
    ("长难句拆解", "用找谓语、圈连接词、切修饰、还原主干处理复杂句。", "四步法：主干、从句、非谓语、逻辑。", "The issue that we discussed yesterday remains unresolved.", "主干是 The issue remains unresolved，定语从句修饰 issue。"),
    ("翻译方法", "先结构后词义，先主干后修饰，补足中文逻辑。", "不要逐词翻译；注意被动、名词化和长定语。", "The policy is designed to improve access.", "被动可译为“该政策旨在改善获取机会”。"),
    ("阅读定位", "利用主题句、转折句和指代关系定位作者态度。", "but、however、indeed 等词常改变信息重点。", "The proposal seems attractive; however, risks remain.", "however 后通常是作者真正关注的限制。"),
    ("写作句式", "用让步、倒装、强调和虚拟结构提升表达层次。", "每段保留一至两个准确的复杂结构。", "It is high time that we took action.", "high time 后使用过去式表达迫切建议。"),
    ("常见错误", "避免主谓不一致、时态混乱、介词误用和中式搭配。", "写完后检查谓语、代词、冠词和搭配。", "The number of students is increasing.", "the number of 作主语时谓语用单数。"),
    ("复习方法", "把语法规则放回长难句和作文中重复使用。", "每学一个结构，完成识别、翻译、仿写三步。", "Although difficult, the method is useful.", "同一结构在阅读和写作中迁移使用。"),
]

result = []
for i, (title, purpose, rule, example, analysis) in enumerate(modules, 1):
    result.append({
        "id": f"grammar-{i:02d}", "title": title, "purpose": purpose, "rule": rule,
        "examples": [{"sentence": example, "translation": "这是该语法结构的考研风格示例。", "analysis": analysis}],
        "commonMistakes": ["只看单词不看结构", "忽略连接词的逻辑功能"],
        "examTips": ["先找主句谓语", "再处理从句与非谓语"],
        "exercises": [{"question": f"请分析：{example}", "answer": "先找主干，再标出修饰成分。", "explanation": analysis}],
    })

Path("data/grammar.json").write_text(json.dumps({"count": len(result), "modules": result}, ensure_ascii=False, indent=2), encoding="utf-8")
print(f"rebuilt grammar modules: {len(result)}")
